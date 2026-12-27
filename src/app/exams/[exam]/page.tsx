import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperLanding } from "@/components/acca/paper-landing";
import { paperInfo } from "@/content/acca/info";
import { isExam } from "@/content/exams/info";
import { EXAMS_PUBLIC as T } from "@/content/exams/text";

export async function generateMetadata({ params }: PageProps<"/exams/[exam]">): Promise<Metadata> {
  const { exam } = await params;
  if (!isExam(exam)) return {};
  const e = paperInfo(exam);
  return { title: `${e.name}: practice questions and lessons`, description: `${e.line} Lessons on the whole syllabus, practice questions with instant feedback, mock exams and podcast episodes.`, alternates: { canonical: `/exams/${exam}` } };
}

export default async function ExamPage({ params }: PageProps<"/exams/[exam]">) {
  const { exam } = await params;
  if (!isExam(exam)) notFound();
  const e = paperInfo(exam);
  return <PaperLanding info={e} words={{ back: { href: "/exams#exams", label: T.examsTitle }, as: "exams", cta: T.cta, open: T.open, samples: T.samples, syllabus: T.syllabus, podcast: T.podcast, disclaimer: `${e.notice} ${T.independent(e.body ?? "")}` }} />;
}
