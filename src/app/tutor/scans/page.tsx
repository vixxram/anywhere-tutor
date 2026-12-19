import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { ScanList } from "@/components/scans";
import { listCourses, listScansForTutor } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { SCANNER_TEXT } from "@/content/scanner";

export default async function TutorScans({ searchParams }: PageProps<"/tutor/scans">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const scans = await listScansForTutor(user.id, [course.id]);
  const waiting = scans.filter((s) => s.feedback_status === "requested" || s.feedback_status === "drafted");
  const shared = scans.filter((s) => s.created_by !== user.id && !waiting.includes(s));
  const sent = scans.filter((s) => s.created_by === user.id && !waiting.includes(s));

  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow={`${ct.name} · ${course.title}`}
        title={SCANNER_TEXT.title}
        actions={<Link href={`/tutor/scans/new?course=${course.id}`} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">New scan</Link>}
      />
      <CoursePicker courses={courses} current={course} path="/tutor/scans" />
      <Card>
        <p className="text-sm text-ink-600">
          Scan a {ct.terms.learner}&apos;s handwritten work to mark it, or scan handouts and notes for the whole course. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} can
          scan their own work and notes, share them with you and ask for feedback. Nothing you write reaches them until you send it.
        </p>
      </Card>
      <Section title={`Feedback to give (${waiting.length})`} empty="No feedback asked right now." scans={waiting} />
      <Section title={`Shared by ${ct.terms.learners}`} empty={`Nothing shared by ${ct.terms.learners} yet.`} scans={shared} />
      <Section title="Scanned by you" empty="You haven't scanned anything for a learner yet. Course handouts you scan are in Materials." scans={sent} />
    </div>
  );
}

function Section({ title, empty, scans }: { title: string; empty: string; scans: Awaited<ReturnType<typeof listScansForTutor>> }) {
  return (
    <section className="space-y-2">
      <h2 className="text-lg font-semibold">{title}</h2>
      {scans.length === 0 ? <p className="text-sm text-ink-500">{empty}</p> : <Card className="p-0"><ScanList scans={scans} hrefBase="/tutor/scans" showLearner /></Card>}
    </section>
  );
}
