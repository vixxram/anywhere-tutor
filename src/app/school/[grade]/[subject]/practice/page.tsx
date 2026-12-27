import type { Metadata } from "next";
import { backToSubject, placeFrom, placeName, SchoolBar, schoolStudent, SubjectHead } from "@/components/school/bits";
import { LocalMistakes, Practice } from "@/components/school/practice";
import { askFor, chapterOf, chaptersOf, drawAsks, shuffled } from "@/content/school";
import { SUBJECT_PAGE as T } from "@/content/school/text";
import { schoolState } from "@/lib/school";

export const metadata: Metadata = { title: "Practice", robots: { index: false } };

export default async function PracticePage({ params, searchParams }: PageProps<"/school/[grade]/[subject]/practice">) {
  const { grade, subject } = await params;
  const q = await searchParams;
  const p = placeFrom(grade, subject);
  const student = await schoolStudent();
  const chapter = typeof q.chapter === "string" ? chapterOf(p.grade, p.subject, q.chapter) : undefined;
  const mistakes = q.mistakes === "1";
  const wrong = mistakes && student ? (await schoolState(student.id)).wrong.filter((w) => w.key.startsWith(`${p.grade}.${p.subject}.`)) : [];
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={mistakes ? T.weak : chapter?.title ?? T.practiseAll} text={chapter || mistakes ? undefined : placeName(p)} back={backToSubject(p)} />
      {mistakes && !student ? <LocalMistakes place={p} />
        : <Practice place={p} signedIn={Boolean(student)} mistakes={mistakes} chapter={chapter ? { id: chapter.id, title: chapter.title } : null}
            first={mistakes ? shuffled(wrong).slice(0, 10).flatMap((w) => askFor(w.key, w.seed) ?? []) : drawAsks(chapter ? [chapter] : chaptersOf(p.grade, p.subject), 10)} />}
    </div>
  );
}
