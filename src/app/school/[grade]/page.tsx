import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OtherGrades, SchoolBar } from "@/components/school/bits";
import { chaptersOf } from "@/content/school";
import { isGrade, stageOf, subjectsOf } from "@/content/school/info";
import { SCHOOL as T, SUBJECT_PAGE as P } from "@/content/school/text";

const gradeFrom = (g: string) => (/^\d{1,2}$/.test(g) && isGrade(Number(g)) ? Number(g) : notFound());

export async function generateMetadata({ params }: PageProps<"/school/[grade]">): Promise<Metadata> {
  const grade = gradeFrom((await params).grade), stage = stageOf(grade);
  return { title: `${T.grade(grade)} ${stage.code} lessons and exam practice`, description: `Free ${stage.code} lessons, practice questions, printable papers and games for ${T.grade(grade)} in Mauritius: ${subjectsOf(grade).map((s) => s.name).join(", ")}.`, alternates: { canonical: `/school/${grade}` } };
}

export default async function GradePage({ params }: PageProps<"/school/[grade]">) {
  const grade = gradeFrom((await params).grade), stage = stageOf(grade);
  return (
    <div>
      <SchoolBar />
      <header className="mb-8">
        <p className="font-semibold text-brand-800">{stage.code} · {stage.name}</p>
        <h1 className="mt-1 text-4xl font-bold tracking-tight">{T.grade(grade)}</h1>
        <p className="mt-2 max-w-2xl text-ink-600">{T.syllabus}: {stage.syllabus}. {stage.exam}</p>
        <div className="mt-5"><OtherGrades grade={grade} /></div>
      </header>
      <h2 className="sr-only">{P.subjects}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjectsOf(grade).map((s) => (
          <Link key={s.id} href={`/school/${grade}/${s.id}`} className={`group relative flex min-h-36 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${s.gradient} p-5 text-white transition hover:brightness-110`}>
            <span className="absolute -right-2 -top-3 text-8xl opacity-30 transition group-hover:scale-110" aria-hidden="true">{s.emoji}</span>
            <span className="relative text-xl font-bold leading-tight">{s.name}</span>
            <span className="relative mt-1 text-sm font-medium text-white/90">{P.count(chaptersOf(grade, s.id).length)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
