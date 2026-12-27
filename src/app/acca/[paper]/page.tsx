import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaperLanding } from "@/components/acca/paper-landing";
import { isAccaPaper, paperInfo } from "@/content/acca/info";
import { ACCA, ACCA_PUBLIC as T } from "@/content/acca/text";

export async function generateMetadata({ params }: PageProps<"/acca/[paper]">): Promise<Metadata> {
  const { paper } = await params;
  if (!isAccaPaper(paper)) return {};
  const p = paperInfo(paper);
  return { title: `ACCA ${p.code} ${p.name}: practice questions and lessons`, description: `${p.line} Lessons, multiple-choice questions with instant feedback, mocks and podcast episodes for ACCA ${p.code} (${p.old}).`, alternates: { canonical: `/acca/${paper}` } };
}

export default async function AccaPaperPage({ params }: PageProps<"/acca/[paper]">) {
  const { paper } = await params;
  if (!isAccaPaper(paper)) notFound();
  return <PaperLanding info={paperInfo(paper)} words={{ back: { href: "/acca#papers", label: T.papersTitle }, as: "acca", cta: T.cta, open: T.open, samples: T.sample, syllabus: T.syllabus, podcast: T.podcastTitle, disclaimer: ACCA.disclaimer }} />;
}
