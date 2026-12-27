import "server-only";
import { randomBytes } from "node:crypto";
import { getDb } from "./db";
import { formatMoney } from "./billing";
import { notify, staffOf } from "./notify";
import { MESSAGES } from "@/content/messages";

// Online payment of instalments through Peach Payments Hosted Checkout (card, and
// local wallets such as MCB Juice where Peach enables them for the merchant).
// Nothing here runs until the owner's Peach credentials are set as environment
// variables: PEACH_CLIENT_ID, PEACH_CLIENT_SECRET, PEACH_MERCHANT_ID, PEACH_ENTITY_ID,
// and PEACH_MODE=live once testing in the sandbox is done.
// We never see card details: the learner pays on Peach's own page.

export const paymentsConfigured = () =>
  Boolean(process.env.PEACH_CLIENT_ID && process.env.PEACH_CLIENT_SECRET && process.env.PEACH_MERCHANT_ID && process.env.PEACH_ENTITY_ID);

const live = () => process.env.PEACH_MODE === "live";
const authBase = () => (live() ? "https://dashboard.peachpayments.com" : "https://sandbox-dashboard.peachpayments.com");
const checkoutBase = () => (live() ? "https://secure.peachpayments.com" : "https://testsecure.peachpayments.com");

let token: { value: string; expires: number } | null = null;
async function accessToken(): Promise<string> {
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const res = await fetch(`${authBase()}/api/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientId: process.env.PEACH_CLIENT_ID, clientSecret: process.env.PEACH_CLIENT_SECRET, merchantId: process.env.PEACH_MERCHANT_ID }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Payment provider sign-in failed (${res.status})`);
  const j = (await res.json()) as { access_token?: string; token?: string; expires_in?: number };
  const value = j.access_token ?? j.token;
  if (!value) throw new Error("Payment provider sign-in returned no token");
  token = { value, expires: Date.now() + (j.expires_in ?? 600) * 1000 };
  return value;
}

/** Peach / OPPWA result codes for a completed payment. */
const SUCCESS = /^(000\.000\.|000\.100\.1|000\.[36]|000\.400\.[1][12]0)/;
const PENDING = /^(000\.200)/;

/**
 * Start paying one instalment: creates a payment row and a Peach checkout,
 * and returns the page to send the learner to.
 */
export async function startCheckout(instalmentId: number, userId: number, appUrl: string): Promise<string> {
  const d = getDb();
  const i = d
    .prepare(
      `SELECT i.id, i.amount_cents, i.status, c.currency FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id
       JOIN courses c ON c.id = e.course_id WHERE i.id = ? AND e.user_id = ?`,
    )
    .get(instalmentId, userId) as { id: number; amount_cents: number; status: string; currency: string } | undefined;
  if (!i) throw new Error("Instalment not found");
  if (i.status !== "due") throw new Error("This instalment is already settled");
  const ref = `NL${i.id}${randomBytes(4).toString("hex").toUpperCase()}`.slice(0, 16);
  d.prepare("INSERT INTO payments (instalment_id, user_id, provider, merchant_ref, amount_cents, currency) VALUES (?, ?, 'peach', ?, ?, ?)").run(
    i.id, userId, ref, i.amount_cents, i.currency,
  );
  try {
    const { redirect, checkoutId } = await openCheckout(ref, i.amount_cents, i.currency, appUrl);
    d.prepare("UPDATE payments SET checkout_id = ? WHERE merchant_ref = ?").run(checkoutId, ref);
    return redirect;
  } catch (e) {
    d.prepare("UPDATE payments SET status = 'failed', result_code = ? WHERE merchant_ref = ?").run(e instanceof CheckoutError ? e.code : "error", ref);
    throw e;
  }
}

class CheckoutError extends Error {
  constructor(public code: string) { super("The payment page could not be opened. Please try again later."); }
}

/** Create a checkout with Peach for any payment of ours; `ref` finds it again. Also used by plans.ts. */
export async function openCheckout(ref: string, amountCents: number, currency: string, appUrl: string): Promise<{ redirect: string; checkoutId: string | null }> {
  const res = await fetch(`${checkoutBase()}/v2/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${await accessToken()}`, Referer: appUrl },
    body: JSON.stringify({
      authentication: { entityId: process.env.PEACH_ENTITY_ID },
      merchantTransactionId: ref,
      amount: Number((amountCents / 100).toFixed(2)),
      currency,
      nonce: randomBytes(16).toString("hex"),
      shopperResultUrl: `${appUrl}/api/payments/return`,
      notificationUrl: `${appUrl}/api/payments/notify`,
    }),
    signal: AbortSignal.timeout(20000),
  });
  const j = (await res.json().catch(() => ({}))) as { checkoutId?: string; redirectUrl?: string; redirect_url?: string };
  const redirect = j.redirectUrl ?? j.redirect_url;
  if (!res.ok || !redirect) throw new CheckoutError(`http-${res.status}`);
  return { redirect, checkoutId: j.checkoutId ?? null };
}

/** What Peach says about a checkout. "open" also means: we could not find out yet. */
export async function checkoutOutcome(checkoutId: string, amountCents: number): Promise<{ status: "open" | "paid" | "failed"; code: string }> {
  const res = await fetch(`${checkoutBase()}/v2/checkout/${encodeURIComponent(checkoutId)}/status`, {
    headers: { Authorization: `Bearer ${await accessToken()}` },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return { status: "open", code: "" };
  const j = (await res.json()) as { result?: { code?: string }; amount?: string | number };
  const code = j.result?.code ?? "";
  if (PENDING.test(code) || !code) return { status: "open", code };
  const amountOk = j.amount == null || Math.round(Number(j.amount) * 100) === amountCents;
  return { status: SUCCESS.test(code) && amountOk ? "paid" : "failed", code };
}

/**
 * Ask Peach for the real outcome of a checkout (never trust what the browser or a
 * webhook says) and, if paid, mark the instalment paid and issue a receipt.
 * Returns the payment's status afterwards.
 */
export async function confirmCheckout(checkoutId: string): Promise<{ status: string; instalmentId?: number }> {
  const d = getDb();
  const p = d.prepare("SELECT * FROM payments WHERE checkout_id = ?").get(checkoutId) as
    | { id: number; instalment_id: number; user_id: number; amount_cents: number; currency: string; status: string }
    | undefined;
  if (!p) return { status: "unknown" };
  if (p.status !== "started") return { status: p.status, instalmentId: p.instalment_id };
  const { status, code } = await checkoutOutcome(checkoutId, p.amount_cents);
  if (status === "open") return { status: "started", instalmentId: p.instalment_id };
  if (status === "paid") markPaid(p.instalment_id, "peach", checkoutId);
  d.prepare("UPDATE payments SET status = ?, result_code = ?, completed_at = datetime('now') WHERE id = ?").run(status, code, p.id);
  return { status, instalmentId: p.instalment_id };
}

/** e.g. "NL-2026-000042". Stable for an instalment once given. */
function receiptNumber(instalmentId: number): string {
  return `NL-${new Date().getFullYear()}-${String(instalmentId).padStart(6, "0")}`;
}

/** Mark an instalment paid (online or by hand), give it a receipt number and tell the learner and tutor. */
export function markPaid(instalmentId: number, provider: string, ref: string | null) {
  const d = getDb();
  const changed = d
    .prepare(
      `UPDATE instalments SET status = 'paid', paid_at = datetime('now'), provider = ?, provider_ref = ?,
         receipt_no = COALESCE(receipt_no, ?) WHERE id = ? AND status != 'paid'`,
    )
    .run(provider, ref, receiptNumber(instalmentId), instalmentId);
  if (!changed.changes) return;
  const i = d
    .prepare(
      `SELECT i.amount_cents, i.receipt_no, e.user_id, e.course_id, c.currency FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id
       JOIN courses c ON c.id = e.course_id WHERE i.id = ?`,
    )
    .get(instalmentId) as { amount_cents: number; receipt_no: string; user_id: number; course_id: number; currency: string };
  const msg = MESSAGES.paymentReceived(formatMoney(i.amount_cents, i.currency), i.receipt_no);
  notify([i.user_id], { kind: "payment", ...msg, url: `/receipts/${instalmentId}`, key: `paid:${instalmentId}:${i.receipt_no}` });
  if (provider !== "manual") notify(staffOf(i.course_id), { kind: "payment", title: "Online payment received", body: msg.body, url: "/tutor/fees" });
}

/** Payments left open (the learner closed the page, or a webhook was lost): ask Peach again. */
export async function recheckOpenPayments() {
  if (!paymentsConfigured()) return;
  const open = getDb()
    .prepare(
      `SELECT checkout_id FROM payments WHERE status = 'started' AND checkout_id IS NOT NULL
       AND created_at <= datetime('now', '-5 minutes') AND created_at >= datetime('now', '-3 days')`,
    )
    .all() as { checkout_id: string }[];
  for (const p of open) await confirmCheckout(p.checkout_id).catch((e) => console.error("Payment recheck failed", e));
}
