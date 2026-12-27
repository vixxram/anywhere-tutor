import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/audience";
import { Icon } from "@/components/icons";
import { SchoolBar } from "@/components/school/bits";
import { Teacher } from "@/components/school/teacher";
import { schoolTotals } from "@/content/school";
import { GAMES } from "@/content/school/games";
import { STAGES } from "@/content/school/info";
import { QUESTIONS_CLAIM, SCHOOL as T } from "@/content/school/text";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: T.metaTitle, description: T.meta, alternates: { canonical: "/school" } };

export default async function School() {
  const user = await currentUser();
  const n = schoolTotals();
  const facts = [[n.chapters.toLocaleString("en-GB"), T.facts.chapters], [QUESTIONS_CLAIM, T.facts.questions], [String(n.papers), T.facts.papers], [String(GAMES.length), T.facts.games]];
  return (
    <div>
      <SchoolBar />
      <section className="overflow-hidden rounded-3xl bg-[#1d4438] text-white">
        <div className="grid items-end gap-6 px-6 pt-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:pt-14">
          <div className="pb-10 lg:pb-14">
            <p className="font-semibold text-sun-300">{T.tag}</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{T.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50">{T.lead}</p>
            <p className="mt-5 inline-flex items-center gap-2 font-semibold"><Icon name="check" className="h-5 w-5 text-sun-300" /> {T.free}</p>
            <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
              {facts.map(([v, k]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm text-emerald-50">{k}</dt><dd className="text-3xl font-bold tabular-nums">{v}</dd></div>)}
            </dl>
          </div>
          <Teacher speaking={false} className="mx-auto hidden h-80 lg:block" />
        </div>
      </section>

      <section id="grades" className="scroll-mt-20 py-12">
        <h2 className="text-3xl font-bold tracking-tight">{T.choose}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {STAGES.map((s) => (
            <div key={s.id} className={`rounded-2xl bg-gradient-to-br ${s.gradient} p-1.5`}>
              <div className="flex h-full flex-col rounded-xl bg-white p-5">
                <div className="flex items-start gap-4">
                  <span className="text-4xl" aria-hidden="true">{s.emoji}</span>
                  <div><h3 className="text-xl font-bold">{s.code} <span className="font-medium text-ink-600">· {T.grades(s.grades[0], s.grades[s.grades.length - 1])}</span></h3><p className="text-sm text-ink-600">{s.name}. {T.ages(s.ages)}.</p></div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-3 lg:grid-cols-6">
                  {s.grades.map((g) => <Link key={g} href={`/school/${g}`} aria-label={T.grade(g)} className={`flex min-h-14 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} text-2xl font-bold text-white hover:brightness-110`}><span className="rounded bg-black/25 px-2.5">{g}</span></Link>)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-600">{s.exam}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink-100 py-12">
        <h2 className="text-3xl font-bold tracking-tight">{T.waysTitle}</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {T.ways.map((w) => (
            <li key={w.t}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-800"><Icon name={w.icon} className="h-5 w-5" /></span>
              <h3 className="mt-3 text-lg font-bold">{w.t}</h3>
              <p className="mt-1 text-ink-600">{w.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5 py-6 md:grid-cols-2">
        {[
          { t: T.parentsTitle, d: T.parentsText, href: user?.role === "parent" ? "/parent/exams" : "/school/progress", l: T.parentsLink, icon: "chart" },
          { t: T.pastTitle, d: T.pastText, href: "/school/past-papers", l: T.pastLink, icon: "file" },
        ].map((x) => (
          <Link key={x.t} href={x.href} className="group flex flex-col rounded-2xl bg-ink-50 p-6 ring-1 ring-ink-100 hover:ring-brand-300 sm:p-8">
            <Icon name={x.icon} className="h-7 w-7 text-brand-700" />
            <h2 className="mt-4 text-2xl font-bold">{x.t}</h2>
            <p className="mt-2 flex-1 leading-relaxed text-ink-600">{x.d}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-800 group-hover:underline">{x.l} <Icon name="arrow" className="h-4 w-4" /></span>
          </Link>
        ))}
      </section>

      <section className="py-12">
        <h2 className="mb-5 text-2xl font-bold">{T.faqTitle}</h2>
        <div className="max-w-3xl"><Faq items={T.faq} /></div>
        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink-500">{T.disclaimer}</p>
      </section>
    </div>
  );
}
