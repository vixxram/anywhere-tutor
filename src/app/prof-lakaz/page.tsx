import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { StepsDemo } from "@/components/steps/demo";
import { HourPages } from "@/components/steps/hour-pages";
import { HoursTable, SyllabusView } from "@/components/steps/parent";
import { CHECKS, DEMOS } from "@/components/steps/samples";
import { isLevel, isStepsSubject } from "@/content/steps/levels";
import { STEPS_LOOK } from "@/content/steps/look";
import { termsOf, OFFICIAL_YEAR } from "@/content/steps/calendar";
import { MATCH_TEXT, STEPS_PUBLIC as T } from "@/content/steps/parent-text";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Prof Lakaz", description: T.meta, alternates: { canonical: "/prof-lakaz" } };

const A = T.abacus;
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "long" });

const MATCH_LOOK: Record<string, string> = { ahead: "bg-sky-100 text-sky-900", at: "bg-emerald-100 text-emerald-900", near: "bg-emerald-50 text-emerald-900", below: "bg-sun-100 text-sun-900", far: "bg-sun-100 text-sun-900" };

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

      <section id="check" className="scroll-mt-20 py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center">
          <div>
            <p className="inline-block rounded-full bg-sun-300 px-3 py-1 text-sm font-bold text-ink-950">{T.match.tag}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">{T.match.title}</h2>
            <p className="mt-3 text-lg text-ink-700">{T.match.lead}</p>
            <ul className="mt-6 space-y-3">{T.match.points.map((x) => <li key={x.t}><p className="font-semibold">{x.t}</p><p className="text-ink-600">{x.d}</p></li>)}</ul>
            <div className="mt-6 flex flex-wrap items-center gap-4">{cta}<Link href="/prof-lakaz/plan" className="font-semibold text-brand-700 underline">{T.planLink}</Link></div>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-ink-100">
            <p className="font-bold">{T.match.sampleTitle}</p>
            <p className="mb-3 text-sm text-ink-500">{T.match.sampleNote}</p>
            <ul className="divide-y divide-ink-100">
              {T.match.sample.map((r) => (
                <li key={r.s} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span><span className="block font-semibold">{r.s}</span><span className="text-sm text-ink-600">{r.now}</span></span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${MATCH_LOOK[r.k]}`}>{MATCH_TEXT.badge[r.k]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-100 py-14">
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

      <section id="activity-hour" className="scroll-mt-20 border-t border-ink-100 py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-block rounded-full bg-sun-300 px-3 py-1 text-sm font-bold text-ink-950">{T.hour.tag}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">{T.hour.title}</h2>
            <p className="mt-3 text-lg text-ink-700">{T.hour.lead}</p>
            <ul className="mt-6 space-y-3">{T.hour.points.map((x) => <li key={x} className="flex items-start gap-3"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-700" />{x}</li>)}</ul>
            <div className="mt-6">{cta}</div>
          </div>
          <HourPages className="gap-3" />
        </div>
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
        <p className="mb-5 mt-1 text-ink-600">{T.syllabusIntro} <Link href="/prof-lakaz/plan" className="font-semibold text-brand-700 underline">{T.planLink}</Link></p>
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
