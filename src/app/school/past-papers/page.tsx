import type { Metadata } from "next";
import Link from "next/link";
import { SchoolBar } from "@/components/school/bits";
import { CAMBRIDGE_SYLLABUSES, PAST_EXAMS } from "@/content/school/past";
import { PAST as T } from "@/content/school/text";

export const metadata: Metadata = { title: "PSAC and NCE past papers: where to find them", description: "Direct links to the PSAC and NCE past papers published by the Mauritius Examinations Syndicate.", alternates: { canonical: "/school/past-papers" } };

const out = { target: "_blank", rel: "noreferrer" } as const;
export default function PastPapers() {
  return (
    <div>
      <SchoolBar here="past" />
      <h1 className="text-3xl font-bold tracking-tight">{T.title}</h1>
      <p className="mt-3 max-w-3xl text-ink-600">{T.intro}</p>
      {PAST_EXAMS.map((e) => (
        <section key={e.id} className="mt-10">
          <h2 className="text-2xl font-bold">{e.name}</h2>
          <div className="mt-4 divide-y divide-ink-100 rounded-xl bg-white ring-1 ring-ink-200">
            {e.sets.map((s) => (
              <div key={s.year} className="grid gap-2 p-4 sm:grid-cols-[9rem_1fr]">
                <h3 className="font-bold sm:pt-2.5">{s.year}</h3>
                <ul className="flex flex-wrap gap-2">{s.papers.map((p) => <li key={p.href}><a href={p.href} {...out} className="inline-flex min-h-11 items-center rounded-lg px-3.5 text-sm font-semibold text-brand-800 ring-1 ring-ink-200 hover:bg-brand-50">{p.name}</a></li>)}</ul>
              </div>
            ))}
          </div>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-semibold text-brand-800"><a href={e.page} {...out} className="inline-flex min-h-11 items-center underline">{T.all}</a><Link href={`/school/${e.grade}`} className="inline-flex min-h-11 items-center underline">{T.practice}</Link></p>
        </section>
      ))}
      <section className="mt-10 max-w-3xl">
        <h2 className="text-2xl font-bold">{T.cambridgeTitle}</h2>
        <p className="mt-2 text-ink-600">{T.cambridge}</p>
        <a href={CAMBRIDGE_SYLLABUSES} {...out} className="mt-2 inline-flex min-h-11 items-center font-semibold text-brand-800 underline">{T.cambridgeLink}</a>
      </section>
      <p className="mt-8 text-sm text-ink-500">{T.checked}</p>
    </div>
  );
}
