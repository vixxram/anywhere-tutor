import "server-only";
import { randomInt } from "node:crypto";
import { connection } from "next/server";
import { addMonths, formatMoney } from "./billing";
import type { User } from "./auth";
import { getDb } from "./db";
import { familyOwner, familyParents } from "./household";
import { addDays } from "./learning";
import { notify } from "./notify";
import { checkoutOutcome, openCheckout, paymentsConfigured } from "./payments";
import { getSetting, setSetting } from "./settings";
import { localToday } from "./time";
import { TIME_ZONE } from "@/content/brand";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import { formatOfferDay, freeYearEnd } from "@/content/offer";
import { amountFor, GRACE_DAYS, PLAN_TEXT, REMIND_DAYS, TERMS, type PlanId } from "@/content/plans";

// What families, tutors and centres pay NuLekol. A plan is paid ahead for some months and never
// renews by itself. Card payments go through Peach (payments.ts); a Juice or bank transfer counts
// only after the owner has confirmed it. Course fees between students and tutors are in billing.ts.

export type PlanPayment = {
  id: number; user_id: number; plan: PlanId; units: number; months: number; amount_cents: number; method: "card" | "transfer" | "gift"; ref: string; checkout_id: string | null;
  status: "started" | "sent" | "paid" | "failed" | "cancelled"; payer_note: string; receipt_no: string | null; covers_from: string | null; covers_until: string | null; created_at: string; paid_at: string | null;
};
export type PlanState = { plan: PlanId; until: string | null; source: "free" | "paid" | "none"; days: number | null; locked: boolean };

const day = (iso: string) => formatOfferDay(new Date(`${iso}T12:00:00Z`));
export const planDay = day;
const between = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

// ---------- Settings ----------

export const TRANSFER_KEYS = ["juice", "juiceName", "bank", "account", "accountName"] as const;
export type TransferDetails = Record<(typeof TRANSFER_KEYS)[number], string>;
export function transferDetails(): TransferDetails {
  return Object.fromEntries(TRANSFER_KEYS.map((k) => [k, getSetting(`pay_${k}`) ?? ""])) as TransferDetails;
}
export const transferOn = (t = transferDetails()) => Boolean(t.juice || t.account);
export const canPay = () => paymentsConfigured() || transferOn();
export const tutorPlansOn = () => getSetting("plans_tutors") === "1";
export const lockOn = () => Boolean(getSetting("plans_lock"));

export function savePlanSettings(details: TransferDetails, tutors: boolean, lock: boolean) {
  for (const k of TRANSFER_KEYS) setSetting(`pay_${k}`, details[k]);
  setSetting("plans_tutors", tutors ? "1" : "");
  // The day it was switched on, so that nobody loses access without the days of grace.
  if (lock !== lockOn()) setSetting("plans_lock", lock ? localToday() : "");
}

// ---------- One account ----------

/** The account that a plan belongs to: a partner shares the family's plan. */
export const planAccount = (user: Pick<User, "id" | "role">) => (user.role === "parent" ? familyOwner(user.id) : user.id);

/** Children who use Prof Lakaz or the home school. A child who only has a tutor is free. */
export function planChildren(ownerId: number): number {
  const { n } = getDb().prepare(`SELECT COUNT(*) AS n FROM users u WHERE u.role = 'student' AND (u.managed_by = :o
    OR (u.id IN (SELECT student_id FROM family_links WHERE parent_id = :o) AND u.id IN (SELECT child_id FROM steps_plans)))`).get({ o: ownerId }) as { n: number };
  return Math.max(1, n);
}
export function planStudents(tutorId: number): number {
  return (getDb().prepare("SELECT COUNT(DISTINCT e.user_id) AS n FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE c.tutor_id = ? AND e.status = 'active'").get(tutorId) as { n: number }).n;
}

export function planState(userId: number): PlanState {
  const d = getDb();
  const u = d.prepare("SELECT role, created_at FROM users WHERE id = ?").get(userId) as { role: string; created_at: string };
  const paid = d.prepare("SELECT plan, paid_until FROM subscriptions WHERE user_id = ? ORDER BY paid_until DESC LIMIT 1").get(userId) as { plan: PlanId; paid_until: string } | undefined;
  const end = u.role === "parent" ? freeYearEnd(u.created_at) : null;
  const free = end && end.toLocaleDateString("en-CA", { timeZone: TIME_ZONE });
  const usePaid = paid && (!free || paid.paid_until > free);
  const until = usePaid ? paid.paid_until : free;
  const today = localToday(), since = getSetting("plans_lock");
  // Days of grace count from the latest of: the end, the day they joined, the day the owner switched this on.
  const from = [until ?? "", u.created_at.slice(0, 10), since ?? ""].sort().at(-1)!;
  return {
    plan: paid?.plan ?? (u.role === "parent" ? "family" : "tutor"), until, source: usePaid ? "paid" : free ? "free" : "none",
    days: until ? between(today, until) : null,
    locked: u.role === "parent" && Boolean(since) && canPay() && addDays(from, GRACE_DAYS) < today,
  };
}

/** Whether this person's family has to renew before Prof Lakaz and the home school open again. */
export function familyLocked(user: Pick<User, "id" | "role">): boolean {
  if (!lockOn()) return false;
  if (user.role === "parent") return planState(planAccount(user)).locked;
  if (user.role !== "student") return false;
  const d = getDb();
  const managed = d.prepare("SELECT managed_by AS id FROM users WHERE id = ? AND managed_by IS NOT NULL").get(user.id) as { id: number } | undefined;
  const parents = managed ? [managed.id] : (d.prepare("SELECT parent_id AS id FROM family_links WHERE student_id = ?").all(user.id) as { id: number }[]).map((p) => familyOwner(p.id));
  return parents.length > 0 && parents.every((id) => planState(id).locked);
}

export async function planPayments(userId: number): Promise<PlanPayment[]> {
  await connection();
  return (getDb().prepare("SELECT * FROM plan_payments WHERE user_id = ? AND status <> 'cancelled' ORDER BY id DESC LIMIT 60").all(userId) as PlanPayment[]).map((p) => ({ ...p }));
}

export async function planPayment(user: Pick<User, "id" | "role">, id: number): Promise<(PlanPayment & { name: string; email: string }) | null> {
  await connection();
  const p = getDb().prepare("SELECT p.*, u.name, u.email FROM plan_payments p JOIN users u ON u.id = p.user_id WHERE p.id = ?").get(id) as (PlanPayment & { name: string; email: string }) | undefined;
  return p && (user.role === "owner" || p.user_id === planAccount(user)) ? { ...p } : null;
}

/** The first and last day that `months` more months would cover. */
export function coverage(userId: number, months: number): { from: string; until: string } {
  const { until } = planState(userId), today = localToday();
  const from = until && until >= today ? addDays(until, 1) : today;
  return { from, until: addDays(addMonths(from, months), -1) };
}

// ---------- Paying ----------

const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newRef = () => `NLP${Array.from({ length: 6 }, () => LETTERS[randomInt(LETTERS.length)]).join("")}`;

/** Start a payment. Returns where to go: Peach's page, or the page with the transfer details. */
export async function startPlanPayment(user: User, input: { plan: PlanId; units: number; months: number; method: "card" | "transfer" }, home: string, appUrl: string): Promise<string> {
  const account = planAccount(user), d = getDb();
  if ((user.role === "parent") !== (input.plan === "family") || !["parent", "tutor"].includes(user.role)) throw new Error("Choose a plan");
  if (!TERMS.some((t) => t.months === input.months)) throw new Error("Choose the number of months");
  if (input.method === "card" ? !paymentsConfigured() : !transferOn()) throw new Error("This way to pay is not open");
  // The price comes from what we know, never from the browser. Only a centre says how many tutors it has.
  const units = input.plan === "family" ? planChildren(account) : input.plan === "tutor" ? planStudents(account) : Math.min(200, Math.max(1, input.units));
  const cents = amountFor(input.plan, units, input.months) * 100;
  // One open payment at a time: an older one that was never sent is dropped.
  d.prepare("UPDATE plan_payments SET status = 'cancelled' WHERE user_id = ? AND status = 'started' AND method = 'transfer'").run(account);
  const ref = newRef();
  const id = Number(d.prepare("INSERT INTO plan_payments (user_id, plan, units, months, amount_cents, method, ref) VALUES (?, ?, ?, ?, ?, ?, ?)").run(account, input.plan, units, input.months, cents, input.method, ref).lastInsertRowid);
  if (input.method === "transfer") return `${home}?pay=${id}`;
  try {
    const { redirect, checkoutId } = await openCheckout(ref, cents, "MUR", appUrl);
    d.prepare("UPDATE plan_payments SET checkout_id = ? WHERE id = ?").run(checkoutId, id);
    return redirect;
  } catch (e) {
    d.prepare("UPDATE plan_payments SET status = 'failed' WHERE id = ?").run(id);
    throw e;
  }
}

const owners = () => (getDb().prepare("SELECT id FROM users WHERE role = 'owner'").all() as { id: number }[]).map((r) => r.id);

/** The payer says the transfer is on its way. */
export function sentTransfer(user: User, id: number, note: string): boolean {
  const done = getDb().prepare("UPDATE plan_payments SET status = 'sent', payer_note = ? WHERE id = ? AND user_id = ? AND method = 'transfer' AND status IN ('started','failed')").run(note, id, planAccount(user));
  if (!done.changes) return false;
  const p = getDb().prepare("SELECT amount_cents FROM plan_payments WHERE id = ?").get(id) as { amount_cents: number };
  notify(owners(), { kind: "payment", ...FEATURE_MESSAGES.planTransfer(user.name, formatMoney(p.amount_cents)), url: "/owner/billing", key: `plansent:${id}:${note}` });
  return true;
}

export function cancelTransfer(user: User, id: number) {
  getDb().prepare("UPDATE plan_payments SET status = 'cancelled' WHERE id = ? AND user_id = ? AND method = 'transfer' AND status IN ('started','failed')").run(id, planAccount(user));
}

const homeOf = (plan: PlanId) => (plan === "family" ? "/parent/billing" : "/tutor/billing");
const people = (p: PlanPayment) => (p.plan === "family" ? familyParents(p.user_id) : [p.user_id]);

/** Money received (or free months given): extend the plan, number the receipt, tell them. Safe to call twice. */
export function settle(id: number, by: number | null): boolean {
  const d = getDb();
  d.exec("BEGIN IMMEDIATE");
  let p: PlanPayment;
  try {
    p = d.prepare("SELECT * FROM plan_payments WHERE id = ?").get(id) as PlanPayment;
    if (!p || p.status === "paid" || p.status === "cancelled") { d.exec("ROLLBACK"); return false; }
    const { from, until } = coverage(p.user_id, p.months);
    const receipt = p.method === "gift" ? null : `NLP-${localToday().slice(0, 4)}-${String(id).padStart(6, "0")}`;
    d.prepare("UPDATE plan_payments SET status = 'paid', paid_at = datetime('now'), covers_from = ?, covers_until = ?, receipt_no = ?, confirmed_by = ? WHERE id = ?").run(from, until, receipt, by, id);
    d.prepare("INSERT INTO subscriptions (user_id, plan, paid_until) VALUES (?, ?, ?) ON CONFLICT (user_id, plan) DO UPDATE SET paid_until = excluded.paid_until, updated_at = datetime('now')").run(p.user_id, p.plan, until);
    p = { ...p, covers_until: until };
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  const msg = p.method === "gift" ? FEATURE_MESSAGES.planGift(p.months, day(p.covers_until!)) : FEATURE_MESSAGES.planPaid(formatMoney(p.amount_cents), day(p.covers_until!));
  notify(people(p), { kind: "payment", ...msg, url: p.method === "gift" ? homeOf(p.plan) : `/receipts/plan/${id}`, key: `planpaid:${id}` });
  return true;
}

export function transferNotFound(id: number) {
  const d = getDb();
  if (!d.prepare("UPDATE plan_payments SET status = 'failed' WHERE id = ? AND status = 'sent'").run(id).changes) return;
  const p = d.prepare("SELECT * FROM plan_payments WHERE id = ?").get(id) as PlanPayment;
  notify(people(p), { kind: "payment", ...FEATURE_MESSAGES.planNotFound(formatMoney(p.amount_cents)), url: `${homeOf(p.plan)}?pay=${id}`, key: `planmissing:${id}:${p.payer_note}` });
}

export function giveMonths(userId: number, months: number, by: number) {
  const u = getDb().prepare("SELECT role FROM users WHERE id = ? AND role IN ('parent','tutor')").get(userId) as { role: string } | undefined;
  if (!u) throw new Error("Choose a family or a tutor");
  const account = u.role === "parent" ? familyOwner(userId) : userId, { plan } = planState(account);
  settle(Number(getDb().prepare("INSERT INTO plan_payments (user_id, plan, units, months, amount_cents, method, ref) VALUES (?, ?, 1, ?, 0, 'gift', ?)").run(account, plan, months, newRef()).lastInsertRowid), by);
}

/** Ask Peach about a plan's checkout. Null when the checkout is not for a plan. */
export async function confirmPlanCheckout(checkoutId: string): Promise<{ status: string; home: string } | null> {
  const p = getDb().prepare("SELECT * FROM plan_payments WHERE checkout_id = ?").get(checkoutId) as PlanPayment | undefined;
  if (!p) return null;
  const home = homeOf(p.plan);
  if (p.status !== "started") return { status: p.status, home };
  const { status } = await checkoutOutcome(checkoutId, p.amount_cents);
  if (status === "paid") {
    if (settle(p.id, null)) notify(owners(), { kind: "payment", ...FEATURE_MESSAGES.planOnline(PLAN_TEXT.name[p.plan], formatMoney(p.amount_cents)), url: "/owner/billing", key: `planonline:${p.id}` });
  } else if (status === "failed") getDb().prepare("UPDATE plan_payments SET status = 'failed' WHERE id = ? AND status = 'started'").run(p.id);
  return { status: status === "open" ? "started" : status, home };
}

/** Checkouts whose page was closed or whose webhook was lost. */
export async function recheckPlanPayments() {
  if (!paymentsConfigured()) return;
  const open = getDb().prepare("SELECT checkout_id FROM plan_payments WHERE status = 'started' AND method = 'card' AND checkout_id IS NOT NULL AND created_at BETWEEN datetime('now', '-3 days') AND datetime('now', '-5 minutes')").all() as { checkout_id: string }[];
  for (const p of open) await confirmPlanCheckout(p.checkout_id).catch((e) => console.error("Plan payment recheck failed", e));
}

/** A reminder before a plan or a free year ends, and one when it has ended. Only once people can pay. */
export function planReminders() {
  if (!canPay()) return;
  const roles = tutorPlansOn() ? "'parent','tutor'" : "'parent'";
  const rows = getDb().prepare(`SELECT id, role FROM users WHERE role IN (${roles}) AND id NOT IN (SELECT partner_id FROM family_partners)`).all() as { id: number; role: string }[];
  for (const u of rows) {
    const { until, days, plan } = planState(u.id);
    if (!until || days === null || days < -3) continue;
    const step = days < 0 ? "ended" : REMIND_DAYS.filter((n) => days <= n).at(-1);
    if (step === undefined) continue;
    const msg = days < 0 ? FEATURE_MESSAGES.planEnded(day(until)) : FEATURE_MESSAGES.planEnding(day(until));
    notify(plan === "family" ? familyParents(u.id) : [u.id], { kind: "payment", ...msg, url: homeOf(plan), key: `planend:${until}:${step}` });
  }
}

// ---------- For the owner ----------

export type PlanAccount = { id: number; name: string; email: string; role: string; units: number; state: PlanState };
export async function ownerPlans() {
  await connection();
  const d = getDb();
  type Named = PlanPayment & { name: string };
  const get = (where: string) => (d.prepare(`SELECT p.*, u.name FROM plan_payments p JOIN users u ON u.id = p.user_id WHERE ${where}`).all() as Named[]).map((p) => ({ ...p }));
  const total = (start: string) => (d.prepare("SELECT COALESCE(SUM(amount_cents), 0) AS n FROM plan_payments WHERE status = 'paid' AND paid_at >= ?").get(start) as { n: number }).n;
  const today = localToday();
  const accounts = (d.prepare("SELECT id, name, email, role FROM users WHERE role IN ('parent','tutor') AND id NOT IN (SELECT partner_id FROM family_partners) ORDER BY role, name").all() as { id: number; name: string; email: string; role: string }[])
    .map((u) => ({ ...u, units: u.role === "parent" ? planChildren(u.id) : planStudents(u.id), state: planState(u.id) }));
  return {
    waiting: get("p.status = 'sent' ORDER BY p.id"), recent: get("p.status = 'paid' AND p.method <> 'gift' ORDER BY p.paid_at DESC LIMIT 30"), accounts: accounts as PlanAccount[],
    month: total(`${today.slice(0, 7)}-01`), year: total(`${today.slice(0, 4)}-01-01`), active: accounts.filter((a) => a.state.source === "paid" && (a.state.days ?? -1) >= 0).length,
  };
}
export async function allPlanPayments() {
  await connection();
  return getDb().prepare("SELECT p.*, u.name FROM plan_payments p JOIN users u ON u.id = p.user_id WHERE p.status = 'paid' ORDER BY p.paid_at").all() as (PlanPayment & { name: string })[];
}
export const paymentsToCheck = () => (getDb().prepare("SELECT COUNT(*) AS n FROM plan_payments WHERE status = 'sent'").get() as { n: number }).n;
