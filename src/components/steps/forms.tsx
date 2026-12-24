"use client";
import { startTransition, useActionState, useState } from "react";
import { addStepsChild, saveStepsPlan, type StepsState } from "@/app/steps-actions";
import { Button } from "@/components/ui";
import { hours, LEVELS, levelForAge, PACES, SCHOOL_SUBJECTS, STEPS_SUBJECTS, weekMinutes, type PaceId } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { PARENT_STEPS as T } from "@/content/steps/parent-text";
import { HOME_SCHOOL_RULES } from "@/content/homeschool";
import type { StepsSubject } from "@/content/steps/types";

const input = "mt-1 block w-full rounded-lg border border-ink-200 bg-white p-2.5 text-base";

function ageOn(birth: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
  if (!m) return null;
  const now = new Date();
  const month = now.getMonth() + 1;
  return now.getFullYear() - +m[1] - (month < +m[2] || (month === +m[2] && now.getDate() < +m[3]) ? 1 : 0);
}

/** Grade, days a week and subjects, with the hours it comes to. */
function PlanFields({ grade, setGrade, pace: p0 = "standard", subjects: s0 = SCHOOL_SUBJECTS }: { grade: number; setGrade: (g: number) => void; pace?: PaceId; subjects?: StepsSubject[] }) {
  const [pace, setPace] = useState<PaceId>(p0);
  const [subjects, setSubjects] = useState<StepsSubject[]>(s0);
  const min = weekMinutes(pace, subjects.map((subject) => ({ subject, level: grade })));
  return (
    <>
      <label className="block text-sm font-medium">{T.gradeLabel}
        <select name="grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={input}>
          {LEVELS.map((l) => <option key={l.i} value={l.i}>{l.name} (age {l.ages})</option>)}
        </select>
      </label>
      <fieldset>
        <legend className="text-sm font-medium">{T.subjectsLabel}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {STEPS_SUBJECTS.map((s) => (
            <label key={s} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-ink-200 bg-white px-4 text-sm font-semibold has-checked:border-brand-600 has-checked:bg-brand-50">
              <input type="checkbox" name="subjects" value={s} checked={subjects.includes(s)} onChange={(e) => setSubjects(e.target.checked ? [...subjects, s] : subjects.filter((x) => x !== s))} />
              {STEPS_LOOK[s].emoji} {STEPS_NAMES[s]}
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-ink-600">{T.abacusHelp}</p>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-medium">{T.paceLabel}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {(Object.keys(PACES) as PaceId[]).map((k) => (
            <label key={k} className="flex cursor-pointer gap-2 rounded-lg border border-ink-200 bg-white p-3 text-sm has-checked:border-brand-600 has-checked:bg-brand-50">
              <input type="radio" name="pace" value={k} checked={pace === k} onChange={() => setPace(k)} className="mt-1" />
              <span><span className="block font-semibold">{PACES[k].name}</span><span className="text-ink-600">{PACES[k].blurb}</span></span>
            </label>
          ))}
        </div>
        {min > 0 && <p className="mt-2 text-sm font-semibold text-brand-800" aria-live="polite">{T.weekly(hours(min))}</p>}
      </fieldset>
    </>
  );
}

const Err = ({ state }: { state: StepsState }) => (state.error ? <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{state.error}</p> : null);

/** Submit without the browser clearing the form, so a mistake in one field never changes the others. */
const keepForm = (action: (fd: FormData) => void) => (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  const fd = new FormData(e.currentTarget);
  startTransition(() => action(fd));
};

/** A new child of any grade, with their plan. */
export function AddStepsChildForm() {
  const [state, action, pending] = useActionState<StepsState, FormData>(addStepsChild, {});
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");
  const [username, setUsername] = useState("");
  const [grade, setGrade] = useState(2);
  const [touched, setTouched] = useState(false);
  const age = ageOn(birth);
  const alone = age !== null && age >= HOME_SCHOOL_RULES.aloneFromAge;
  return (
    <form onSubmit={keepForm(action)} className="space-y-5">
      <Err state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Child&apos;s first name<input name="name" required minLength={2} maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={input} /></label>
        <label className="text-sm font-medium">Date of birth
          <input name="birth_date" type="date" required value={birth} className={input}
            onChange={(e) => {
              setBirth(e.target.value);
              const a = ageOn(e.target.value);
              if (!touched && a !== null && a >= 2 && a < 22) setGrade(levelForAge(a));
            }} />
        </label>
      </div>
      <PlanFields grade={grade} setGrade={(g) => { setTouched(true); setGrade(g); }} />
      {alone ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">Username (optional)<input name="username" autoComplete="off" autoCapitalize="none" value={username} onChange={(e) => setUsername(e.target.value)} className={input} /><span className="mt-1 block text-xs font-normal text-ink-500">{T.usernameHelp}</span></label>
          <label className="text-sm font-medium">Password (optional)<input name="password" type="password" autoComplete="new-password" className={input} /><span className="mt-1 block text-xs font-normal text-ink-500">{T.passwordHelp}</span></label>
        </div>
      ) : (
        <p className="rounded-lg bg-sun-50 p-3 text-sm">{T.under8}</p>
      )}
      <Button type="submit" disabled={pending}>{pending ? "Creating the plan..." : "Create the plan"}</Button>
    </form>
  );
}

/** Start or change the plan of a child who already has an account. */
export function PlanForm({ childId, grade: g0, pace, subjects, label }: { childId: number; grade: number; pace?: PaceId; subjects?: StepsSubject[]; label: string }) {
  const [state, action, pending] = useActionState<StepsState, FormData>(saveStepsPlan, {});
  const [grade, setGrade] = useState(g0);
  return (
    <form onSubmit={keepForm(action)} className="space-y-5">
      <Err state={state} />
      <input type="hidden" name="child_id" value={childId} />
      <PlanFields grade={grade} setGrade={setGrade} pace={pace} subjects={subjects} />
      <Button type="submit" disabled={pending}>{pending ? "Saving..." : label}</Button>
    </form>
  );
}

/** Pick a unit by its title. Titles come from the server for the level shown. */
export function UnitPicker({ titles, levels, level: l0, unit: u0 }: { titles: string[][]; /** Names of the levels of this subject. */ levels: string[]; level: number; unit: number }) {
  const [level, setLevel] = useState(l0);
  return (
    <>
      <select name="level" aria-label="Level" value={level} onChange={(e) => setLevel(Number(e.target.value))} className="rounded-lg border border-ink-200 bg-white p-2 text-sm">
        {levels.map((name, i) => <option key={i} value={i}>{name}</option>)}
      </select>
      <select key={level} name="unit" aria-label="Unit" defaultValue={level === l0 ? u0 : 0} className="min-w-0 max-w-full flex-1 rounded-lg border border-ink-200 bg-white p-2 text-sm">
        {titles[level].map((t, i) => <option key={i} value={i}>{i + 1}. {t}</option>)}
      </select>
    </>
  );
}
