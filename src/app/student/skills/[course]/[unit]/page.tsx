import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitNotes } from "@/components/acca/notes";
import { WatchLesson } from "@/components/videos/lesson-player";
import { Card, PageTitle } from "@/components/ui";
import { unitOf, unitsOf } from "@/content/acca";
import { sectionsOf } from "@/content/slides";
import { isSkill, skillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { startCourse } from "@/lib/skills";

export async function generateMetadata({ params }: PageProps<"/student/skills/[course]/[unit]">) {
  const { course, unit } = await params;
  return { title: (isSkill(course) && unitOf(course, unit)?.title) || T.homeTitle };
}

export default async function LessonPage({ params }: PageProps<"/student/skills/[course]/[unit]">) {
  const user = await requireUser("student");
  const { course, unit } = await params;
  const u = isSkill(course) ? unitOf(course, unit) : undefined;
  if (!isSkill(course) || !u) notFound();
  // Opening a lesson is enough to follow the course.
  startCourse(user.id, course);
  const info = skillInfo(course);
  const units = unitsOf(course);
  const at = units.indexOf(u);
  const next = units[at + 1];
  const practise = `/student/skills/practice?course=${course}&mode=unit&unit=${u.id}`;
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle eyebrow={`${T.lessons} ${at + 1} / ${units.length}`} title={u.title} back={{ href: `/student/skills/${course}`, label: info.name }} />
      <p className="-mt-5 text-lg text-ink-600">{u.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={practise} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-6 font-bold text-white hover:bg-blue-800">{T.practise}</Link>
      </div>
      <div className="mt-5"><WatchLesson title={u.title} summary={u.summary} sections={sectionsOf(u.notes, u.title)} /></div>
      <Card className="mt-6 sm:p-8"><UnitNotes>{u.notes}</UnitNotes></Card>
      {info.law && <p className="mt-4 text-sm text-ink-600">{T.lawWarn}</p>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Link href={practise} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-6 font-bold text-white hover:bg-blue-800">{T.practise}</Link>
        {next && <Link href={`/student/skills/${course}/${next.id}`} className="text-right font-semibold text-blue-700 underline">{T.next}: {next.title}</Link>}
      </div>
    </div>
  );
}
