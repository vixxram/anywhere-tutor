import Link from "next/link";
import { cookies } from "next/headers";
import { dropTransfer, transferSent } from "@/app/plan-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { CopyButton } from "@/components/copy-button";
import { FIELD } from "@/components/field";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { monthly, OWNER_PLANS, PLAN_TEXT as T, TERMS, type PlanId } from "@/content/plans";
import type { User } from "@/lib/auth";
import { formatMoney } from "@/lib/billing";
import { paymentsConfigured } from "@/lib/payments";
import { coverage, planAccount, planChildren, planDay, planPayments, planState, planStudents, transferDetails, transferOn, type PlanPayment } from "@/lib/plans";
import { ChoosePlan } from "./choose";

function Line({ label, value, copy }: { label: string; value: string; copy?: string }) {
  return <div className="flex min-h-14 items-center gap-3 py-2"><dt className="w-32 shrink-0 text-sm text-ink-600 sm:w-48">{label}</dt><dd className="min-w-0 flex-1 break-words font-semibold">{value}</dd>{copy && <CopyButton text={copy} label={T.copy} done={T.copied} />}</div>;
}

/** What to send, where, and the button to say it is done. */
function Transfer({ p }: { p: PlanPayment }) {
  const t = transferDetails();
  return (
    <Card className="border-2 border-brand-700">
      <h2 className="text-lg font-bold">{T.pay}</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-ink-700">{T.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      <dl className="mt-4 divide-y divide-ink-100 border-y border-ink-100">
        <Line label={T.amount} value={formatMoney(p.amount_cents)} copy={String(p.amount_cents / 100)} />
        <Line label={T.reference} value={p.ref} copy={p.ref} />
        {t.juice && <><Line label={OWNER_PLANS.juice} value={t.juice} copy={t.juice.replace(/\s/g, "")} />{t.juiceName && <Line label={OWNER_PLANS.juiceName} value={t.juiceName} />}</>}
        {t.account && <>{t.bank && <Line label={OWNER_PLANS.bank} value={t.bank} />}<Line label={OWNER_PLANS.account} value={t.account} copy={t.account.replace(/\s/g, "")} />{t.accountName && <Line label={OWNER_PLANS.accountName} value={t.accountName} />}</>}
      </dl>
      <ActionForm action={transferSent} className="mt-5 space-y-4">
        <input type="hidden" name="id" value={p.id} />
        <label className="block max-w-md text-sm font-semibold">{T.note}<input name="note" maxLength={80} defaultValue={p.payer_note} className={`${FIELD} min-h-12 text-base`} /></label>
        <ActionButton pending="Sending..." className="min-h-12 px-6 text-base">{T.iPaid}</ActionButton>
      </ActionForm>
      <form action={dropTransfer} className="mt-3"><input type="hidden" name="id" value={p.id} /><button className="min-h-10 text-sm font-medium text-ink-600 underline">{T.cancel}</button></form>
    </Card>
  );
}

export async function PlanPage({ user, query }: { user: User; query: Record<string, string | string[] | undefined> }) {
  const account = planAccount(user), family = user.role === "parent";
  const payments = await planPayments(account);
  const state = planState(account);
  const units: Record<PlanId, number> = { family: family ? planChildren(account) : 1, tutor: family ? 0 : planStudents(account), centre: Math.max(5, payments.find((p) => p.plan === "centre")?.units ?? 0) };
  const methods = [...(transferOn() ? ["transfer" as const] : []), ...(paymentsConfigured() ? ["card" as const] : [])];
  const inPlayApp = (await cookies()).get("nl_app")?.value === "play";
  const open = payments.find((p) => p.id === Number(query.pay) && p.method === "transfer" && ["started", "failed"].includes(p.status)) ?? null;
  const checking = payments.some((p) => p.status === "sent");
  const result = T.result[String(query.payment ?? "")];
  const over = state.days !== null && state.days < 0;
  const covers = Object.fromEntries(TERMS.map((t) => { const c = coverage(account, t.months); return [t.months, T.covers(planDay(c.from), planDay(c.until))]; }));
  return (
    <div className="max-w-4xl space-y-8">
      <PageTitle title={T.title} />
      {result && <p role="status" className={`rounded-xl px-4 py-3 ${result.cls}`}>{result.text}</p>}
      {state.locked && <p role="alert" className="rounded-xl bg-amber-50 px-4 py-3 text-amber-900">{T.locked}</p>}
      <Card>
        <p className="text-sm font-semibold text-ink-600">{T.name[state.plan]}</p>
        <p className="mt-1 text-2xl font-bold">{state.until ? (over ? T.ended(planDay(state.until)) : T.until(planDay(state.until))) : T.none}</p>
        <p className="mt-2 text-ink-600">{state.source === "free" && !over ? T.free : state.source === "paid" && !over ? T.paid : ""} {state.days !== null && state.days >= 0 && state.days <= 30 ? T.soon(state.days) : ""}</p>
        <p className="mt-2 text-ink-600">{family ? T.familyCount(units.family) : `${T.tutorCount(units.tutor)} ${T.tutorNote}`} {T.perMonth(monthly(state.plan, units[state.plan]))}.</p>
      </Card>
      {checking && <p role="status" className="rounded-xl bg-blue-50 px-4 py-3 text-blue-950">{T.waiting}</p>}
      {inPlayApp ? <Card><p className="text-ink-700">{T.onSite}</p></Card> : open ? <Transfer p={open} /> : methods.length === 0 ? <Card><p className="text-ink-700">{T.notYet}</p></Card> : (
        <Card>
          <h2 className="mb-1 text-lg font-bold">{T.renew}</h2>
          {state.days !== null && state.days >= 0 && <p className="mb-4 text-ink-600">{T.early}</p>}
          <ChoosePlan plans={family ? ["family"] : ["tutor", "centre"]} first={state.plan} units={units} methods={methods} covers={covers} />
        </Card>
      )}
      {payments.length > 0 && (
        <section>
          <SectionTitle title={T.history} />
          <Card className="divide-y divide-ink-100 p-0">
            {payments.map((p) => (
              <div key={p.id} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-sm">
                <span className="min-w-48 flex-1"><span className="block font-semibold">{T.months(p.months)}{p.amount_cents > 0 && `, ${formatMoney(p.amount_cents)}`}</span><span className="text-ink-600">{T.method[p.method]}, {planDay((p.paid_at ?? p.created_at).slice(0, 10))}{p.covers_from && p.covers_until && <><br />{T.covers(planDay(p.covers_from), planDay(p.covers_until))}</>}</span></span>
                <span className={`rounded-full px-3 py-1 font-medium ${p.status === "paid" ? "bg-emerald-100 text-emerald-800" : p.status === "failed" ? "bg-red-50 text-red-800" : "bg-ink-100 text-ink-700"}`}>{T.status[p.status]}</span>
                {p.receipt_no && <Link href={`/receipts/plan/${p.id}`} className="font-semibold text-brand-700 underline">{T.receipt}</Link>}
                {p.method === "transfer" && ["started", "failed"].includes(p.status) && p.id !== open?.id && <Link href={`?pay=${p.id}`} className="font-semibold text-brand-700 underline">{T.go}</Link>}
              </div>
            ))}
          </Card>
        </section>
      )}
      <p className="text-sm text-ink-500">{family ? T.graceNote : ""} <Link href="/pricing" className="underline">Prices</Link></p>
    </div>
  );
}
