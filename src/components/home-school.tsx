"use client";
import { useActionState, useState } from "react";
import { addHomeChild, setChildPassword, type HsState } from "@/app/homeschool-actions";
import { SubmitButton } from "./submit-button";
import { HOME_SCHOOL_RULES, HOME_SCHOOL_TEXT } from "@/content/homeschool";

const input = "mt-1 block w-full rounded-lg border border-ink-200 bg-white p-2 text-sm";

export type StageOption = { grades: number[]; name: string; ages: string; subjects: { id: string; name: string; lessons: Record<number, number> }[] };

function ageOn(birth: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
  if (!m) return null;
  const now = new Date();
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  return now.getFullYear() - y - (now.getMonth() + 1 < mo || (now.getMonth() + 1 === mo && now.getDate() < d) ? 1 : 0);
}

/** Subject tick boxes for a grade's stage. */
export function SubjectPicker({ stage, grade, taken = [] }: { stage: StageOption | undefined; grade: number; taken?: string[] }) {
  if (!stage) return <p className="text-sm text-ink-500">Pick a grade first.</p>;
  return (
    <fieldset>
      <legend className="text-sm font-medium">Subjects <span className="font-normal text-ink-500">({stage.name}, ages {stage.ages})</span></legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {stage.subjects.map((s) => {
          const has = taken.includes(s.id);
          return (
            <label key={s.id} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${has ? "border-ink-100 bg-ink-50 text-ink-400" : "border-ink-200 bg-white"}`}>
              <input type="checkbox" name="subjects" value={s.id} defaultChecked={!has} disabled={has} />
              <span className="flex-1 font-medium">{s.name}</span>
              <span className="text-xs text-ink-400">{has ? "started" : `${s.lessons[grade] ?? 0} lessons this year`}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** A parent adds a child: name, date of birth, grade, sign-in, and starting subjects. */
export function AddHomeChildForm({ stages }: { stages: StageOption[] }) {
  const [state, action] = useActionState<HsState, FormData>(addHomeChild, {});
  // A fresh form (and fresh field state) after each child is added.
  return <ChildFields key={state.done ?? "form"} stages={stages} state={state} action={action} />;
}

function ChildFields({ stages, state, action }: { stages: StageOption[]; state: HsState; action: (fd: FormData) => void }) {
  const [grade, setGrade] = useState(7);
  const [birth, setBirth] = useState("");
  const age = ageOn(birth);
  const alone = age === null || age >= HOME_SCHOOL_RULES.aloneFromAge;
  const stage = stages.find((s) => s.grades.includes(grade));
  return (
    <form action={action} className="space-y-4">
      {state.error && <p className="rounded bg-red-50 p-2 text-sm text-red-800" role="alert">{state.error}</p>}
      {state.done && <p className="rounded bg-brand-50 p-2 text-sm text-brand-800" role="status">{state.done} is ready to start learning.</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium">Child&apos;s first name<input name="name" required maxLength={100} className={input} /></label>
        <label className="text-sm font-medium">Date of birth<input name="birth_date" type="date" required value={birth} onChange={(e) => setBirth(e.target.value)} className={input} /></label>
        <label className="text-sm font-medium">
          Grade
          <select name="grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))} className={input}>
            {stages.flatMap((s) => s.grades).map((g) => (
              <option key={g} value={g}>Grade {g}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Username
          <input name="username" required pattern="[a-zA-Z0-9][a-zA-Z0-9._\-]{2,39}" autoCapitalize="none" autoComplete="off" className={input} />
          <span className="text-xs font-normal text-ink-500">{HOME_SCHOOL_TEXT.usernameHelp}</span>
        </label>
        {alone ? (
          <label className="text-sm font-medium">
            Password for your child <span className="font-normal text-ink-500">(optional)</span>
            <input name="password" type="password" minLength={8} autoComplete="new-password" className={input} />
            <span className="text-xs font-normal text-ink-500">Leave empty if your child should only learn with you.</span>
          </label>
        ) : (
          <p className="self-end rounded-lg bg-sun-50 p-3 text-sm text-sun-900">{HOME_SCHOOL_TEXT.underAloneAge(HOME_SCHOOL_RULES.aloneFromAge)}</p>
        )}
      </div>
      <SubjectPicker stage={stage} grade={grade} />
      <SubmitButton pending="Setting up lessons...">{HOME_SCHOOL_TEXT.addChild}</SubmitButton>
    </form>
  );
}

export function ChildPasswordForm({ childId }: { childId: number }) {
  const [state, action] = useActionState<HsState, FormData>(setChildPassword, {});
  return (
    <form action={action} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name="child_id" value={childId} />
      <label className="text-xs font-medium text-ink-600">New password for your child<input name="password" type="password" required minLength={8} autoComplete="new-password" className="mt-1 block w-48 rounded-lg border border-ink-200 p-2 text-sm" /></label>
      <SubmitButton pending="Saving..." variant="secondary">Set password</SubmitButton>
      {state.error && <span className="text-xs text-red-700">{state.error}</span>}
      {state.done && <span className="text-xs text-brand-700">Saved. Your child can sign in with it now.</span>}
    </form>
  );
}
