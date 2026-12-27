import Link from "next/link";
import { hours, levelsOf, PACES, perWeek, sheetMinutes, STEPS_SUBJECTS, weekMinutes, type PaceId } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { GUIDE, PARENT_STEPS as T, SYLLABUS_STEPS as S } from "@/content/steps/parent-text";
import { termOfWeek, YEAR_PLAN } from "@/content/steps/calendar";
import { firstStepOf } from "@/content/steps/engine";
import { unitInfo } from "@/content/steps/index";
import type { StepsSubject } from "@/content/steps/types";

const pill = (on: boolean) => `inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${on ? "bg-brand-700 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`;

/** Children along the top, then the Prof Lakaz pages. */
export function StepsTabs({ kids, child, at }: { kids: { id: number; name: string }[]; child: number | null; at: keyof typeof T.tabs }) {
  const path = { today: "/parent/prof-lakaz", calendar: "/parent/prof-lakaz/calendar", syllabus: "/parent/prof-lakaz/syllabus", print: "/parent/prof-lakaz/print", hour: "/parent/prof-lakaz/activity-hour", guide: "/parent/prof-lakaz/guide" };
  const q = child ? `?child=${child}` : "";
  return (
    <div className="mb-6 space-y-3 print:hidden">
      <nav aria-label={T.title} className="-mx-4 flex gap-1 overflow-x-auto border-b border-ink-200 px-4 sm:mx-0 sm:px-0">
        {(Object.keys(T.tabs) as (keyof typeof T.tabs)[]).map((k) => (
          <Link key={k} href={`${path[k]}${q}`} aria-current={k === at ? "page" : undefined} className={`whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold ${k === at ? "border-brand-700 text-brand-800" : "border-transparent text-ink-600 hover:text-ink-900"}`}>{T.tabs[k]}</Link>
        ))}
      </nav>
      {kids.length > 1 && at !== "guide" && (
        <nav aria-label="Children" className="flex flex-wrap gap-2">
          {kids.map((k) => <Link key={k.id} href={`${path[at]}?child=${k.id}`} aria-current={k.id === child ? "true" : undefined} className={pill(k.id === child)}>{k.name}</Link>)}
        </nav>
      )}
    </div>
  );
}

/** Usual weekly hours for each group of levels and pace. */
export function HoursTable() {
  const rows: [string, number][] = [["Pre-primary", 1], ["Grades 1 and 2", 2], ["Grade 3", 4], ["Grades 4 to 6", 6], ["Grades 7 to 9", 9], ["Grades 10 to 13", 12]];
  const all = (level: number) => STEPS_SUBJECTS.filter((s) => s !== "abacus").map((subject) => ({ subject, level }));
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-md text-left text-sm">
        <thead>
          <tr className="border-b border-ink-200">
            <th scope="col" className="py-2 pr-4 font-semibold">{GUIDE.hours.level}</th>
            {(Object.keys(PACES) as PaceId[]).map((p) => <th scope="col" key={p} className="py-2 pr-4 font-semibold">{PACES[p].name}<span className="block text-xs font-normal text-ink-500">{PACES[p].days.maths.filter(Boolean).length} days</span></th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, level]) => (
            <tr key={name} className="border-b border-ink-100">
              <th scope="row" className="py-2.5 pr-4 font-medium">{name}</th>
              {(Object.keys(PACES) as PaceId[]).map((p) => <td key={p} className="whitespace-nowrap py-2.5 pr-4 tabular-nums">{hours(weekMinutes(p, all(level)))}</td>)}
            </tr>
          ))}
          <tr>
            <th scope="row" className="py-2.5 pr-4 font-medium">{GUIDE.hours.abacus}</th>
            {(Object.keys(PACES) as PaceId[]).map((p) => <td key={p} className="whitespace-nowrap py-2.5 pr-4 tabular-nums">+ {hours(perWeek(p, "abacus") * sheetMinutes(0, "abacus"))}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** One level of one subject, unit by unit. `base` builds links to other levels and subjects. */
export function SyllabusView({ level, subject, base, here, sample }: {
  level: number; subject: StepsSubject; base: (level: number, subject: StepsSubject) => string; /** The child's unit, if it is in this level. */ here?: number; sample?: (step: number) => string;
}) {
  const look = STEPS_LOOK[subject];
  return (
    <div className="space-y-5">
      <nav aria-label="Subject" className="flex flex-wrap gap-2">
        {STEPS_SUBJECTS.map((s) => <Link key={s} href={base((s === "abacus") === (subject === "abacus") ? level : -1, s)} scroll={false} aria-current={s === subject ? "true" : undefined} className={pill(s === subject)}>{STEPS_LOOK[s].emoji}&nbsp;{STEPS_NAMES[s]}</Link>)}
      </nav>
      <nav aria-label={S.level} className="flex flex-wrap gap-1.5">
        {levelsOf(subject).map((l) => (
          <Link key={l.i} href={base(l.i, subject)} scroll={false} aria-label={l.name} aria-current={l.i === level ? "true" : undefined} className={`flex h-10 min-w-10 items-center justify-center rounded-lg px-2.5 text-sm font-semibold ${l.i === level ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700 ring-1 ring-ink-200 hover:bg-ink-100"}`}>
            {subject === "abacus" ? l.name : l.i < 2 ? `Pre ${l.i + 1}` : l.i - 1}
          </Link>
        ))}
      </nav>
      <p className="text-lg font-bold">{STEPS_NAMES[subject]} {levelsOf(subject)[level].name} <span className="text-sm font-medium text-ink-500">· age {levelsOf(subject)[level].ages}</span></p>
      {subject === "abacus" && <p className="max-w-3xl text-sm text-ink-600">{S.abacus[level]}</p>}
      <ol className="space-y-3">
        {Array.from({ length: 12 }, (_, u) => {
          const info = unitInfo(level, subject, u);
          const w = YEAR_PLAN.findIndex((x) => x.kind === "unit" && x.unit === u);
          return (
            <li key={u} className={`rounded-xl border bg-white p-4 sm:flex sm:gap-5 ${here === u ? "border-brand-600 ring-1 ring-brand-600" : "border-ink-100"}`}>
              <div className="shrink-0 sm:w-32">
                <p className={`text-sm font-bold ${look.text}`}>{S.unit(u + 1)}</p>
                <p className="text-xs text-ink-500">{S.term(termOfWeek(w))} · {S.weeks(w + 1, w + 2)}</p>
                {here === u && <p className="mt-1 text-xs font-bold text-brand-700">{S.here}</p>}
              </div>
              <div className="mt-2 min-w-0 flex-1 sm:mt-0">
                <p lang={subject === "french" ? "fr" : undefined} className="font-semibold">{info.title}</p>
                <ul className="mt-1 space-y-0.5 text-sm text-ink-600">{info.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <p className="mt-2 text-sm"><span className="font-semibold">{S.tip}:</span> {info.tip}</p>
                {sample && <Link href={sample(firstStepOf(subject, u))} className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:underline">{S.sample} →</Link>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
