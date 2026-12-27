import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { backToSubject, placeFrom, placeName, SchoolBar, schoolStudent, SubjectHead } from "@/components/school/bits";
import { Lesson } from "@/components/school/lesson";
import { SaveOffline } from "@/components/offline/save-button";
import { boardOf, chapterOf, chaptersOf } from "@/content/school";

export async function generateMetadata({ params }: PageProps<"/school/[grade]/[subject]/[chapter]">): Promise<Metadata> {
  const { grade, subject, chapter } = await params;
  const p = placeFrom(grade, subject), c = chapterOf(p.grade, p.subject, chapter);
  return c ? { title: `${c.title}: ${placeName(p)} lesson`, description: c.summary, alternates: { canonical: `/school/${p.grade}/${p.subject}/${c.id}` } } : {};
}

export default async function LessonPage({ params }: PageProps<"/school/[grade]/[subject]/[chapter]">) {
  const { grade, subject, chapter } = await params;
  const p = placeFrom(grade, subject), c = chapterOf(p.grade, p.subject, chapter);
  if (!c) notFound();
  const all = chaptersOf(p.grade, p.subject), next = all[all.indexOf(c) + 1];
  const student = await schoolStudent();
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={c.title} back={backToSubject(p)} />
      <Lesson key={c.id} place={p} chapter={c.id} title={c.title} steps={boardOf(c)} signedIn={Boolean(student)} next={next ? { href: `/school/${p.grade}/${p.subject}/${next.id}`, title: next.title } : null} />
      {student && <div className="mt-6"><SaveOffline user={student.id} learner={student.name.split(" ")[0]} keys={[`school.${p.grade}.${p.subject}.${c.id}`]} /></div>}
    </div>
  );
}
