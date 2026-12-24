import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { StepsDemo, type DemoItem } from "@/components/steps/demo";
import { HoursTable, SyllabusView } from "@/components/steps/parent";
import { buildSheet, pathOf } from "@/content/steps/engine";
import { isLevel, isStepsSubject, levelName, LEVELS } from "@/content/steps/levels";
import { skillUnits } from "@/content/steps";
import { STEPS_LOOK } from "@/content/steps/look";
import { rng } from "@/content/steps/types";
import { termsOf, OFFICIAL_YEAR } from "@/content/steps/calendar";
import { STEPS_PUBLIC as T } from "@/content/steps/parent-text";
import type { StepsSubject } from "@/content/steps/types";
import type { SheetKind } from "@/content/steps/engine";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Prof Lakaz", description: T.meta, alternates: { canonical: "/prof-lakaz" } };

const item = (level: number, subject: StepsSubject, kind: SheetKind, unit: number, seed: number): DemoItem => ({
  subject, level, levelName: LEVELS[level].name,
  q: buildSheet(level, subject, pathOf(subject).findIndex((s) => s.kind === kind && s.units[0] === unit), seed).questions[0],
});
const DEMOS: DemoItem[][] = [
  [item(0, "maths", "practise", 1, 3), item(3, "french", "words", 2, 5), item(4, "maths", "practise", 5, 8), item(2, "english", "build", 1, 4)],
  [item(1, "english", "words", 0, 6), item(6, "maths", "practise", 3, 2), item(5, "french", "grammar", 1, 9), item(9, "maths", "practise", 2, 7)],
];
/** A question of the abacus starting check: level, unit and skill as in the syllabus. */
const bead = (level: number, unit: number, skill: 0 | 1, seed: number): DemoItem => ({
  subject: "abacus", level, levelName: levelName("abacus", level), q: skillUnits("abacus")![level][unit].s[skill].g(rng(seed)),
});
const CHECKS: DemoItem[][] = [
  [bead(0, 1, 0, 11), bead(0, 3, 0, 4), bead(0, 7, 1, 9), bead(1, 10, 0, 5)],
  [bead(0, 2, 1, 21), bead(0, 9, 0, 14), bead(1, 1, 0, 3), bead(1, 11, 0, 8)],
];
const A = T.abacus;
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long" });

export default async function StepsLanding({ searchParams }: PageProps<"/prof-lakaz">) {
  const p = await searchParams;
  const user = await currentUser();
  const subject = isStepsSubject(p.subject) ? p.subject : "maths";
  const level = p.level !== undefined && isLevel(Number(p.level), subject) ? Number(p.level) : subject === "abacus" ? 0 : 4;
  const start = user?.role === "parent" ? "/parent/prof-lakaz" : "/signup?as=home";
  const cta = <Link href={start} className="inline-flex min-h-12 items-center rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{T.cta}</Link>;
  return (
    <div className="-my-10">
      <section className="bleed bg-brand-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:py-20">
          <div>
            <p className="text-sm font-semibold text-sun-300">{T.tag}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{T.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-100">{T.lead}</p>
            <div className="mt-7">{cta}</div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {T.facts.map((f) => <div key={f.l}><dt className="text-3xl font-bold tabular-nums">{f.n}</dt><dd className="text-sm text-brand-100">{f.l}</dd></div>)}
            </dl>
          </div>
          <div>
            <p className="mb-3 text-center font-semibold">{T.tryTitle} <span className="font-normal text-brand-100">{T.tryIntro}</span></p>
            <StepsDemo sets={DEMOS} />
          </div>
        </div>
      </section>

      <section className="py-14">
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {T.steps.map((s) => (
            <li key={s.t}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-800"><Icon name={s.icon} className="h-5 w-5" /></span>
              <h2 className="mt-3 text-lg font-bold">{s.t}</h2>
              <p className="mt-1 text-ink-600">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="abacus" className="bleed scroll-mt-20 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-sm font-bold text-emerald-800">{STEPS_LOOK.abacus.emoji} {A.tag}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{A.title}</h2>
          <p className="mt-3 max-w-3xl text-lg text-ink-700">{A.lead}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {A.levels.map((l) => (
              <li key={l.t} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-emerald-100">
                <p className="text-sm font-bold text-emerald-800">{l.t} <span className="font-medium text-ink-500">· {l.age}</span></p>
                <p className="mt-1 text-ink-700">{l.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center">
            <div>
              <p className="inline-block rounded-full bg-sun-300 px-3 py-1 text-sm font-bold text-ink-950">{A.checkTag}</p>
              <h3 className="mt-3 text-2xl font-bold">{A.checkTitle}</h3>
              <p className="mt-2 text-ink-700">{A.checkLead}</p>
              <ul className="mt-6 space-y-3">
                {A.points.map((x) => <li key={x.t}><p className="font-semibold">{x.t}</p><p className="text-ink-600">{x.d}</p></li>)}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-4">{cta}<Link href="/prof-lakaz?subject=abacus#syllabus" className="font-semibold text-brand-700 underline">{A.syllabus}</Link></div>
            </div>
            <StepsDemo sets={CHECKS} check />
          </div>
        </div>
      </section>

      <section className="grid gap-10 border-t border-ink-100 py-14 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{T.hoursTitle}</h2>
          <p className="mb-4 mt-1 text-ink-600">{T.hoursIntro}</p>
          <HoursTable />
        </div>
        <div>
          <h2 className="text-2xl font-bold">School year {OFFICIAL_YEAR}</h2>
          <p className="mb-4 mt-1 text-ink-600">Official term dates in Mauritius. Start any week: the plan fits itself around your child.</p>
          <ul className="divide-y divide-ink-100 border-y border-ink-100">
            {termsOf(OFFICIAL_YEAR).map((t) => <li key={t.n} className="flex flex-wrap justify-between gap-2 py-3.5"><span className="font-semibold">Term {t.n}</span><span>{day(t.from)} to {day(t.to)}</span><span className="text-ink-500">{t.weeks} weeks</span></li>)}
          </ul>
          <a href="https://education.govmu.org/Pages/schoolcal.aspx" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-brand-700 underline">Ministry of Education school calendar</a>
        </div>
      </section>

      <section id="syllabus" className="scroll-mt-20 border-t border-ink-100 py-14">
        <h2 className="text-2xl font-bold">{T.syllabusTitle}</h2>
        <p className="mb-5 mt-1 text-ink-600">{T.syllabusIntro}</p>
        <SyllabusView level={level} subject={subject} base={(l, s) => `/prof-lakaz?subject=${s}&level=${l}`} />
      </section>

      <section className="border-t border-ink-100 py-14">
        <h2 className="mb-5 text-2xl font-bold">{T.faqTitle}</h2>
        <div className="max-w-3xl divide-y divide-ink-100 border-y border-ink-100">
          {T.faq.map((f) => <details key={f.q}><summary className="cursor-pointer py-4 font-semibold">{f.q}</summary><p className="pb-4 text-ink-600">{f.a}</p></details>)}
        </div>
        <div className="mt-8">{cta}</div>
      </section>
    </div>
  );
}
