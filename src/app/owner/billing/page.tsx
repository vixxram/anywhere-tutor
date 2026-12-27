import Link from "next/link";
import { checkPayment, giveFreeMonths, saveBillingSettings } from "@/app/plan-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { CheckButtons } from "@/components/plans/check-buttons";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { OWNER_PLANS as T, PLAN_TEXT } from "@/content/plans";
import { requireUser } from "@/lib/auth";
import { formatMoney } from "@/lib/billing";
import { paymentsConfigured } from "@/lib/payments";
import { lockOn, ownerPlans, planDay, TRANSFER_KEYS, transferDetails, tutorPlansOn } from "@/lib/plans";

export const metadata = { title: T.title };

export default async function OwnerBilling() {
  await requireUser("owner");
  const o = await ownerPlans(), details = transferDetails();
  return (
    <div className="max-w-5xl space-y-8">
      <div><PageTitle title={T.title} /><p className="-mt-4 text-ink-600">{T.lead}</p></div>
      <div className="grid gap-3 sm:grid-cols-3">
        {[[T.month, formatMoney(o.month)], [T.year, formatMoney(o.year)], [T.active, String(o.active)]].map(([k, v]) => <Card key={k}><p className="text-sm text-ink-600">{k}</p><p className="mt-1 text-2xl font-bold tabular-nums">{v}</p></Card>)}
      </div>
      <section>
        <SectionTitle title={T.check} />
        {o.waiting.length === 0 ? <p className="text-ink-600">{T.checkNone}</p> : (
          <>
            <p className="mb-3 text-sm text-ink-600">{T.checkHelp}</p>
            <Card className="divide-y divide-ink-100 p-0">
              {o.waiting.map((p) => (
                <form key={p.id} action={checkPayment} className="flex flex-wrap items-center gap-4 px-4 py-4">
                  <input type="hidden" name="id" value={p.id} />
                  <span className="min-w-52 flex-1"><span className="block text-lg font-bold tabular-nums">{formatMoney(p.amount_cents)}</span><span className="block font-mono text-sm">{p.ref}</span><span className="text-sm text-ink-600">{p.name}, {PLAN_TEXT.name[p.plan].toLowerCase()}, {PLAN_TEXT.months(p.months)}{p.payer_note && <><br />{T.paidWith(p.payer_note)}</>}</span></span>
                  <CheckButtons yes={T.confirm} yesAsk={T.confirmAsk} no={T.notFound} noAsk={T.notFoundAsk} />
                </form>
              ))}
            </Card>
          </>
        )}
      </section>
      <Card>
        <h2 className="text-lg font-bold">{T.settings}</h2>
        <p className="mt-1 text-sm text-ink-600">{T.settingsHelp}</p>
        <ActionForm action={saveBillingSettings} className="mt-4 grid gap-4 sm:grid-cols-2">
          {TRANSFER_KEYS.map((k) => <label key={k} className="text-sm font-semibold">{T[k]}<input name={k} maxLength={100} defaultValue={details[k]} className={`${FIELD} min-h-11 text-base`} /></label>)}
          <p className="self-end pb-3 text-sm text-ink-600">{paymentsConfigured() ? T.peachOn : T.peachOff}</p>
          <label className="flex items-start gap-3 sm:col-span-2"><input type="checkbox" name="tutors" defaultChecked={tutorPlansOn()} className="mt-0.5 h-5 w-5 accent-brand-700" /><span><span className="block font-semibold">{T.tutors}</span><span className="text-sm text-ink-600">{T.tutorsHelp}</span></span></label>
          <label className="flex items-start gap-3 sm:col-span-2"><input type="checkbox" name="lock" defaultChecked={lockOn()} className="mt-0.5 h-5 w-5 accent-brand-700" /><span><span className="block font-semibold">{T.lock}</span><span className="text-sm text-ink-600">{T.lockHelp}</span></span></label>
          <div><ActionButton className="min-h-11 px-6">{T.save}</ActionButton></div>
        </ActionForm>
      </Card>
      <section>
        <SectionTitle title={T.accounts} />
        {o.accounts.length === 0 ? <p className="text-ink-600">{T.accountsNone}</p> : (
          <Card className="divide-y divide-ink-100 p-0">
            {o.accounts.map((a) => (
              <details key={a.id} className="group px-4 py-3">
                <summary className="flex min-h-11 cursor-pointer flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="min-w-40 flex-1"><span className="block font-medium">{a.name}</span><span className="text-sm text-ink-600">{PLAN_TEXT.name[a.state.plan]}, {a.state.plan === "centre" ? a.email : PLAN_TEXT.units[a.state.plan](a.units)}</span></span>
                  <span className={`rounded-full px-3 py-1 text-sm font-medium ${a.state.days !== null && a.state.days >= 0 ? (a.state.source === "paid" ? "bg-emerald-100 text-emerald-800" : "bg-sun-50 text-sun-700") : "bg-ink-100 text-ink-700"}`}>{a.state.until ? (a.state.days! >= 0 ? `${a.state.source === "free" ? PLAN_TEXT.freeUntil : PLAN_TEXT.paidUntil} ${planDay(a.state.until)}` : PLAN_TEXT.ended(planDay(a.state.until))) : PLAN_TEXT.noPlan}</span>
                </summary>
                <ActionForm action={giveFreeMonths} className="mt-3 flex flex-wrap items-end gap-3">
                  <input type="hidden" name="user_id" value={a.id} />
                  <label className="w-28 text-sm font-semibold">{T.give}<input type="number" name="months" min={1} max={24} defaultValue={1} required className={`${FIELD} text-base`} /></label>
                  <ActionButton variant="secondary">{T.give}</ActionButton>
                  <p className="w-full text-sm text-ink-600">{T.giveHelp}</p>
                </ActionForm>
              </details>
            ))}
          </Card>
        )}
      </section>
      {o.recent.length > 0 && (
        <section>
          <SectionTitle title={T.recent} />
          <Card className="divide-y divide-ink-100 p-0">
            {o.recent.map((p) => <Link key={p.id} href={`/receipts/plan/${p.id}`} className="flex min-h-14 items-center gap-4 px-4 py-2 text-sm hover:bg-ink-50"><span className="flex-1"><span className="block font-medium">{p.name}</span><span className="text-ink-600">{planDay(p.paid_at!.slice(0, 10))}, {PLAN_TEXT.method[p.method]}, {p.receipt_no}</span></span><span className="font-bold tabular-nums">{formatMoney(p.amount_cents)}</span></Link>)}
          </Card>
          <a href="/api/plans" className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">{T.csv}</a>
        </section>
      )}
    </div>
  );
}
