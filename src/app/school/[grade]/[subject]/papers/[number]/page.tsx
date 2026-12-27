import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { placeFrom, placeName, SchoolBar, schoolStudent, SubjectHead } from "@/components/school/bits";
import { Exam } from "@/components/school/exam";
import { AnswerKey, QuestionPaper } from "@/components/school/paper";
import { paperOf } from "@/content/school";
import { paperMinutes } from "@/content/school/info";
import { PAPER as T } from "@/content/school/text";

type Props = PageProps<"/school/[grade]/[subject]/papers/[number]">;

/** The title is also the name a browser gives the PDF. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { grade, subject, number } = await params;
  const p = placeFrom(grade, subject);
  return { title: `${placeName(p)} ${T.paper(Number(number))}${(await searchParams).view === "key" ? ` ${T.key}` : ""}`, robots: { index: false } };
}

export default async function PaperPage({ params, searchParams }: Props) {
  const { grade, subject, number } = await params;
  const { view } = await searchParams;
  const p = placeFrom(grade, subject), n = /^\d{1,2}$/.test(number) ? Number(number) : 0;
  const asks = paperOf(p.grade, p.subject, n);
  if (!asks.length) notFound();
  const papers = `/school/${p.grade}/${p.subject}/papers`;
  const tab = (href: string, label: string, on: boolean) => <Link href={href} aria-current={on ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold ${on ? "bg-ink-900 text-white" : "bg-white ring-1 ring-ink-200 hover:bg-ink-50"}`}>{label}</Link>;
  return (
    <div>
      <div className="print:hidden"><SchoolBar /></div>
      <SubjectHead place={p} title={T.paper(n)} text={placeName(p)} back={{ href: papers, label: T.title }} />
      {view === "screen" ? (
        // Answers and reasons are left out: they come from the server when the paper is handed in.
        <Exam place={p} number={n} minutes={paperMinutes(p.grade)} signedIn={Boolean(await schoolStudent())} papers={papers}
          sheets={asks.map(({ key, chapter, lang, q, show, pic, passage, options }) => ({ key, chapter, lang, q, show, pic, passage, options }))} />
      ) : (
        <>
          <div className="mx-auto mb-5 flex max-w-4xl flex-wrap items-center gap-2 print:hidden">
            {tab(`${papers}/${n}`, T.questions, view !== "key")}{tab(`${papers}/${n}?view=key`, T.key, view === "key")}{tab(`${papers}/${n}?view=screen`, T.screen, false)}
            <span className="flex-1" /><PrintButton />
            <p className="w-full text-sm text-ink-600">{T.hint}</p>
          </div>
          {view === "key" ? <AnswerKey place={p} number={n} asks={asks} /> : <QuestionPaper place={p} number={n} asks={asks} />}
        </>
      )}
    </div>
  );
}
