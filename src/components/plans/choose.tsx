"use client";
import { useState } from "react";
import { payPlan } from "@/app/plan-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { rupees } from "@/content/pricing";
import { amountFor, CENTRE_TUTORS, monthly, PLAN_TEXT as T, TERMS, type PlanId } from "@/content/plans";

const PICK = "flex min-h-16 cursor-pointer items-start gap-3 rounded-xl border-2 border-ink-100 bg-white p-4 has-checked:border-brand-700 has-checked:bg-brand-50 has-focus-visible:outline-2 has-focus-visible:outline-brand-700";

/** Pick the plan, the months and the way to pay, with the total always in view. */
export function ChoosePlan({ plans, units, first, methods, covers }: { plans: PlanId[]; units: Record<PlanId, number>; first: PlanId; methods: ("card" | "transfer")[]; covers: Record<number, string> }) {
  const [plan, setPlan] = useState<PlanId>(first);
  const [tutors, setTutors] = useState(units.centre);
  const [months, setMonths] = useState(12);
  const n = plan === "centre" ? tutors : units[plan];
  return (
    <ActionForm action={payPlan} className="space-y-6">
      {plans.length > 1 ? (
        <fieldset><legend className="mb-2 font-semibold">{T.which}</legend>
          <div className="grid gap-3 sm:grid-cols-2">{plans.map((p) => (
            <label key={p} className={PICK}><input type="radio" name="plan" value={p} checked={plan === p} onChange={() => setPlan(p)} className="mt-1 h-5 w-5 accent-brand-700" /><span><span className="block font-semibold">{T.name[p]}</span><span className="text-sm text-ink-600">{T.units[p](p === "centre" ? tutors : units[p])}, {T.perMonth(monthly(p, p === "centre" ? tutors : units[p]))}</span></span></label>
          ))}</div>
        </fieldset>
      ) : <input type="hidden" name="plan" value={plan} />}
      {plan === "centre" && <label className="block max-w-48 font-semibold">{T.howMany.centre}<input type="number" name="units" min={1} max={200} required value={tutors || ""} onChange={(e) => setTutors(Math.min(200, Math.max(0, Math.round(Number(e.target.value)))))} className={`${FIELD} min-h-12 text-base`} /><span className="mt-1 block text-sm font-normal text-ink-600">{T.units.centre(CENTRE_TUTORS)} are included.</span></label>}
      <fieldset><legend className="mb-2 font-semibold">{T.howLong}</legend>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{TERMS.map((t) => (
          <label key={t.months} className={`${PICK} flex-col gap-1`}>
            <span className="flex items-center gap-2 font-semibold"><input type="radio" name="months" value={t.months} checked={months === t.months} onChange={() => setMonths(t.months)} className="h-5 w-5 accent-brand-700" />{T.months(t.months)}</span>
            <span className="text-lg font-bold tabular-nums">{rupees(amountFor(plan, n, t.months))}</span>
            {t.charged < t.months && <span className="text-sm text-emerald-800">{T.yearNote}</span>}
          </label>
        ))}</div>
        <p className="mt-2 text-sm text-ink-600">{covers[months]}</p>
      </fieldset>
      <fieldset><legend className="mb-2 font-semibold">{T.how}</legend>
        <div className="grid gap-3 sm:grid-cols-2">{methods.map((m, i) => (
          <label key={m} className={PICK}><input type="radio" name="method" value={m} defaultChecked={i === 0} className="mt-1 h-5 w-5 accent-brand-700" /><span><span className="block font-semibold">{T[m]}</span><span className="text-sm text-ink-600">{m === "card" ? T.cardText : T.transferText}</span></span></label>
        ))}</div>
      </fieldset>
      <div><ActionButton pending={T.opening} className="min-h-12 w-full px-8 text-base sm:w-auto">{T.go}: {rupees(amountFor(plan, n, months))}</ActionButton><p className="mt-2 text-sm text-ink-600">{T.noAuto}</p></div>
    </ActionForm>
  );
}
