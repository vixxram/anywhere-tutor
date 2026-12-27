import type { Metadata } from "next";
import Link from "next/link";
import { backToSubject, placeFrom, placeName, SchoolBar, SubjectHead } from "@/components/school/bits";
import { Icon } from "@/components/icons";
import { papersOf } from "@/content/school";
import { covers, paperMinutes } from "@/content/school/info";
import { PAPER as T } from "@/content/school/text";

export async function generateMetadata({ params }: PageProps<"/school/[grade]/[subject]/papers">): Promise<Metadata> {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject);
  return { title: `${placeName(p)} practice exam papers with answers`, description: `Free ${placeName(p)} practice papers of 40 questions to print or do on screen, each with a separate answer key.`, alternates: { canonical: `/school/${p.grade}/${p.subject}/papers` } };
}

export default async function PapersPage({ params }: PageProps<"/school/[grade]/[subject]/papers">) {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject);
  const base = `/school/${p.grade}/${p.subject}/papers`;
  const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold";
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={T.title} text={placeName(p)} back={backToSubject(p)} />
      <p className="mb-6 max-w-2xl text-ink-600">{T.intro} {T.covers(covers(p.grade, p.subject))}, {T.time(paperMinutes(p.grade))}.</p>
      <ol className="divide-y divide-ink-100 rounded-xl bg-white ring-1 ring-ink-200">
        {Array.from({ length: papersOf(p.grade, p.subject) }, (_, i) => i + 1).map((n) => (
          <li key={n} className="flex flex-wrap items-center gap-3 p-4">
            <span className="min-w-28 flex-1 text-lg font-bold">{T.paper(n)}</span>
            <Link href={`${base}/${n}?view=screen`} className={`${button} bg-brand-700 text-white hover:bg-brand-800`}>{T.screen}</Link>
            <Link href={`${base}/${n}`} className={`${button} ring-1 ring-ink-200 hover:bg-ink-50`}><Icon name="printer" className="h-4 w-4" /> {T.questions}</Link>
            <Link href={`${base}/${n}?view=key`} className={`${button} ring-1 ring-ink-200 hover:bg-ink-50`}><Icon name="printer" className="h-4 w-4" /> {T.key}</Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
