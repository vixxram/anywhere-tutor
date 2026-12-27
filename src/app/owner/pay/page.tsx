import Link from "next/link";
import { ActionButton, ActionForm } from "@/components/action-form";
import { hoursText, monthName, PayLines } from "@/components/booking/payslip";
import { FIELD } from "@/components/field";
import { Card, PageTitle } from "@/components/ui";
import { addPayAdjustment, markPaid, removePayAdjustment, savePayRate, setTrialPages, undoPaid } from "@/app/booking-actions";
import { PAY_TEXT as T } from "@/content/booking";
import { requireUser } from "@/lib/auth";
import { formatMoney } from "@/lib/billing";
import { trialsAllowed } from "@/lib/bookings";
import { isMonth, payAll, shiftMonth, thisMonth, type Basis } from "@/lib/pay";

export const metadata = { title: T.title };

export default async function OwnerPay({ searchParams }: PageProps<"/owner/pay">) {
  await requireUser("owner");
  const q = (await searchParams).month;
  const month = isMonth(q) ? q : thisMonth();
  const rows = await payAll(month);
  const over = month < thisMonth();
  const nav = "rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-semibold";
  return (
    <div className="space-y-6">
      <PageTitle title={T.title} actions={<><Link href={`/owner/pay?month=${shiftMonth(month, -1)}`} aria-label="Month before" className={nav}>←</Link><span className="px-2 py-2 text-sm font-semibold">{monthName(month)}</span>{over && <Link href={`/owner/pay?month=${shiftMonth(month, 1)}`} aria-label="Month after" className={nav}>→</Link>}<a href={`/api/pay?month=${month}`} className={nav}>{T.csv}</a></>} />
      <p className="-mt-4 text-sm text-ink-600">{T.intro} {T.rules}</p>
      {!over && <p className="rounded-lg bg-sun-50 px-4 py-3 text-sm">{T.open}</p>}
      {rows.length === 0 && <p className="text-sm text-ink-600">No tutors yet.</p>}
      {rows.map((p) => (
        <Card key={p.tutorId} className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="flex-1 text-lg font-semibold">{p.name}</h2>
            <span className="text-sm text-ink-600">{p.lines.length} {p.lines.length === 1 ? "lesson" : "lessons"} · {hoursText(p.minutes)}</span>
            <span className="text-xl font-bold tabular-nums">{formatMoney(p.total)}</span>
          </div>
          {p.paidAt ? (
            <div className="flex flex-wrap items-center gap-4 text-sm"><span className="rounded-full bg-emerald-100 px-3 py-1 font-medium text-emerald-800">{T.paid(p.paidAt.slice(0, 10))}</span><Link href={`/tutor/pay?month=${month}&tutor=${p.tutorId}`} className="font-semibold text-brand-700 underline">{T.payslip}</Link><form action={undoPaid}><input type="hidden" name="tutor_id" value={p.tutorId} /><input type="hidden" name="month" value={month} /><button className="text-red-700 underline">{T.undo}</button></form></div>
          ) : (
            <>
              <ActionForm key={`${p.basis}${p.rate}`} action={savePayRate} className="flex flex-wrap items-end gap-2 text-sm">
                <input type="hidden" name="tutor_id" value={p.tutorId} />
                <label className="w-32 font-medium">{T.rate} (Rs)<input name="amount" inputMode="decimal" required defaultValue={p.basis ? p.rate / 100 : ""} className={FIELD} /></label>
                <label className="font-medium"><span className="sr-only">Basis</span><select name="basis" defaultValue={p.basis ?? "hour"} className={FIELD}>{(Object.keys(T.basis) as Basis[]).map((b) => <option key={b} value={b}>{T.basis[b]}</option>)}</select></label>
                <ActionButton variant="secondary">Save rate</ActionButton>
                {!p.basis && <p className="w-full text-ink-600">{T.noRate}</p>}
              </ActionForm>
              {(p.lines.length > 0 || p.adjustments.length > 0) && <details><summary className="cursor-pointer text-sm font-semibold text-brand-700">See each lesson</summary><PayLines p={p} /></details>}
              {p.adjustments.length > 0 && <ul className="flex flex-wrap gap-2 text-sm">{p.adjustments.map((a) => <li key={a.id}><form action={removePayAdjustment} className="rounded-full bg-ink-50 px-3 py-1"><input type="hidden" name="id" value={a.id} /><input type="hidden" name="tutor_id" value={p.tutorId} /><input type="hidden" name="month" value={month} />{a.note} {formatMoney(a.cents)} <button aria-label={`Remove ${a.note}`} className="ml-1 text-red-700">×</button></form></li>)}</ul>}
              <ActionForm action={addPayAdjustment} clear className="flex flex-wrap items-end gap-2 text-sm">
                <input type="hidden" name="tutor_id" value={p.tutorId} /><input type="hidden" name="month" value={month} />
                <label className="w-32 font-medium">Amount (Rs)<input name="amount" required className={FIELD} /></label><label className="min-w-40 flex-1 font-medium">{T.adjust}<input name="note" required maxLength={200} placeholder="Travel" className={FIELD} /></label><ActionButton variant="secondary">Add</ActionButton>
                <p className="w-full text-xs text-ink-500">{T.adjustHelp}</p>
              </ActionForm>
              {over && p.basis && <ActionForm action={markPaid} confirm={T.markPaidAsk}><input type="hidden" name="tutor_id" value={p.tutorId} /><input type="hidden" name="month" value={month} /><ActionButton>{T.markPaid}</ActionButton></ActionForm>}
              <Link href={`/tutor/pay?month=${month}&tutor=${p.tutorId}`} className="block text-sm font-semibold text-brand-700 underline">{T.payslip}</Link>
            </>
          )}
        </Card>
      ))}
      <Card className="space-y-3 text-sm">
        <h2 className="font-semibold">{T.trials}</h2><p className="text-ink-600">{T.trialsHelp}</p>
        <form action={setTrialPages}><input type="hidden" name="on" value={trialsAllowed() ? "0" : "1"} /><button className="rounded-lg border border-ink-200 px-4 py-2 font-semibold">{trialsAllowed() ? "Close trial pages" : "Open trial pages"}</button></form>
      </Card>
    </div>
  );
}
