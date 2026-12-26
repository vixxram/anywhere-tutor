import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { HoursTable } from "@/components/steps/parent";
import { unitInfo } from "@/content/steps";
import { OFFICIAL_YEAR, schoolWeeks, termsOf, YEAR_PLAN, YEAR_WEEKS } from "@/content/steps/calendar";
import { ABACUS_LEVELS, isLevel, LEVELS, PACES, SCHOOL_SUBJECTS, sheetMinutes } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { PLAN_PUBLIC as T, STEPS_PUBLIC, SYLLABUS_STEPS } from "@/content/steps/parent-text";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Prof Lakaz: the plan for parents", description: T.meta, alternates: { canonical: "/prof-lakaz/plan" } };

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });

/** Everything a parent needs before starting: steps, time, the year and the syllabus of one level. */
export default async function StepsPlanPage({ searchParams }: PageProps<"/prof-lakaz/plan">) {
  const p = await searchParams;
  const user = await currentUser();
  const level = p.level !== undefined && isLevel(Number(p.level)) ? Number(p.level) : 4;
  const name = LEVELS[level].name;
  const start = user?.role === "parent" ? "/parent/prof-lakaz" : "/signup?as=home";
  const weeks = schoolWeeks(termsOf(OFFICIAL_YEAR)[0].from, YEAR_WEEKS);
  const days = PACES.standard.days;
  const label = (w: (typeof YEAR_PLAN)[number]) => (w.kind === "unit" ? T.unit(w.unit + 1, w.half) : w.kind === "review" ? T.review(w.n * 2 + 1, w.n * 2 + 2) : w.kind === "check" ? T.check(w.n + 1) : T.catchup);
  const h2 = "text-2xl font-bold";
  return (
    <div className="space-y-14">
      <header>
        <p className="text-sm font-semibold text-brand-700"><Link href="/prof-lakaz" className="underline">{T.back}</Link> · {T.tag}</p>
        <div className="mt-2 flex flex-wrap items-start gap-4">
          <h1 className="min-w-0 flex-1 basis-80 text-4xl font-bold tracking-tight">{T.title}</h1>
          <div className="print:hidden"><PrintButton /></div>
        </div>
        <p className="mt-4 max-w-3xl text-lg text-ink-700">{T.lead}</p>
      </header>

      <section>
        <h2 className={h2}>{T.startTitle}</h2>
        <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-2">
          {T.start.map((s, i) => (
            <li key={s.t} className="rounded-2xl bg-white p-5 ring-1 ring-ink-100">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 font-bold text-white">{i + 1}</span>
              <h3 className="mt-3 font-bold">{s.t}</h3>
              <p className="mt-1 text-sm text-ink-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="check" className="scroll-mt-20 break-inside-avoid">
        <h2 className={h2}>{STEPS_PUBLIC.match.title}</h2>
        <p className="mt-2 max-w-3xl text-ink-700">{STEPS_PUBLIC.match.lead}</p>
        <ul className="mt-5 grid gap-5 md:grid-cols-3 print:grid-cols-3">
          {STEPS_PUBLIC.match.points.map((x) => <li key={x.t}><p className="font-semibold">{x.t}</p><p className="text-sm text-ink-600">{x.d}</p></li>)}
        </ul>
      </section>

      <section id="time" className="scroll-mt-20">
        <h2 className={h2}>{T.timeTitle}</h2>
        <p className="mb-4 mt-2 max-w-3xl text-ink-700">{T.timeIntro}</p>
        <div className="grid gap-8 lg:grid-cols-2 print:grid-cols-1">
          <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-100"><HoursTable /></div>
          <div className="rounded-2xl bg-white p-5 ring-1 ring-ink-100">
            <h3 className="font-bold">{T.dayTitle(name)}</h3>
            <p className="mb-3 text-sm text-ink-600">{T.dayIntro}</p>
            <table className="w-full text-left text-sm">
              <tbody>
                {T.dayNames.map((d, i) => {
                  const todo = SCHOOL_SUBJECTS.filter((s) => days[s][i]);
                  return (
                    <tr key={d} className="border-b border-ink-100">
                      <th scope="row" className="py-2 pr-4 font-medium">{d}</th>
                      <td className="py-2 pr-4">{todo.map((s) => `${STEPS_LOOK[s].emoji} ${STEPS_NAMES[s]}`).join("  ·  ")}</td>
                      <td className="whitespace-nowrap py-2 text-right tabular-nums">{T.minutes(todo.length * sheetMinutes(level))}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-ink-600">{T.rules.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="year" className="scroll-mt-20">
        <h2 className={h2}>{T.yearTitle(OFFICIAL_YEAR)}</h2>
        <p className="mb-5 mt-2 max-w-3xl text-ink-700">{T.yearIntro}</p>
        <div className="grid gap-5 lg:grid-cols-3 print:grid-cols-3">
          {termsOf(OFFICIAL_YEAR).map((t) => (
            <div key={t.n} className="break-inside-avoid rounded-2xl bg-white p-5 ring-1 ring-ink-100">
              <h3 className="font-bold">{T.term(t.n)} <span className="text-sm font-medium text-ink-500">· {day(t.from)} to {day(t.to)}</span></h3>
              <table className="mt-2 w-full text-left text-sm">
                <thead><tr className="text-xs text-ink-500"><th scope="col" className="py-1 pr-2 font-medium">{T.week}</th><th scope="col" className="py-1 pr-2 font-medium">{T.starts}</th><th scope="col" className="py-1 font-medium">{T.work}</th></tr></thead>
                <tbody>
                  {weeks.filter((w) => w.term === t.n).map((w) => {
                    const plan = YEAR_PLAN[w.week - 1];
                    return (
                      <tr key={w.week} className={`border-t border-ink-100 ${plan.kind === "unit" ? "" : "font-semibold text-brand-800"}`}>
                        <td className="py-1.5 pr-2 tabular-nums">{w.week}</td><td className="whitespace-nowrap py-1.5 pr-2">{day(w.monday)}</td><td className="py-1.5">{label(plan)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section id="syllabus" className="scroll-mt-20">
        <h2 className={h2}>{T.syllabusTitle(name)}</h2>
        <p className="mb-4 mt-2 max-w-3xl text-ink-700">{T.syllabusIntro}</p>
        <nav aria-label={SYLLABUS_STEPS.level} className="mb-5 flex flex-wrap gap-1.5 print:hidden">
          {LEVELS.map((l) => (
            <Link key={l.i} href={`/prof-lakaz/plan?level=${l.i}#syllabus`} scroll={false} aria-label={l.name} aria-current={l.i === level ? "true" : undefined} className={`flex h-10 min-w-10 items-center justify-center rounded-lg px-2.5 text-sm font-semibold ${l.i === level ? "bg-ink-900 text-white" : "bg-white text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50"}`}>
              {l.i < 2 ? `Pre ${l.i + 1}` : l.i - 1}
            </Link>
          ))}
        </nav>
        <div className="overflow-x-auto rounded-2xl bg-white ring-1 ring-ink-100">
          <table className="w-full min-w-xl text-left text-sm">
            <thead>
              <tr className="border-b border-ink-200">
                <th scope="col" className="p-3 font-semibold">{T.unitCol}</th>
                {SCHOOL_SUBJECTS.map((s) => <th scope="col" key={s} className={`p-3 font-bold ${STEPS_LOOK[s].text}`}>{STEPS_LOOK[s].emoji} {STEPS_NAMES[s]}</th>)}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 12 }, (_, u) => (
                <tr key={u} className="border-b border-ink-100 align-top">
                  <th scope="row" className="p-3 font-medium tabular-nums">{u + 1}</th>
                  {SCHOOL_SUBJECTS.map((s) => <td key={s} lang={s === "french" ? "fr" : undefined} className="p-3">{unitInfo(level, s, u).title}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 print:hidden"><Link href={`/prof-lakaz?subject=maths&level=${level}#syllabus`} className="font-semibold text-brand-700 underline">{T.detail}</Link></p>

        <div className="mt-8 break-inside-avoid rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
          <h3 className="font-bold">{STEPS_LOOK.abacus.emoji} {T.abacusTitle}</h3>
          <p className="mt-1 text-sm text-ink-700">{T.abacusIntro}</p>
          <ol className="mt-3 grid gap-3 sm:grid-cols-2">
            {ABACUS_LEVELS.map((l) => <li key={l.i} className="text-sm"><b>{l.name}</b> <span className="text-ink-500">· age {l.ages}</span><span className="block text-ink-700">{SYLLABUS_STEPS.abacus[l.i]}</span></li>)}
          </ol>
        </div>
      </section>

      <p className="print:hidden"><Link href={start} className="inline-flex min-h-12 items-center rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{T.cta}</Link></p>
    </div>
  );
}
