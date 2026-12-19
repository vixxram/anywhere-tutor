import Link from "next/link";
import { PageTitle } from "@/components/ui";
import { Scanner } from "@/components/scanner";
import { LearnerScanFields } from "@/components/scan-fields";
import { listCourses, listTopics, scanQuestionChoices } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { MAX_SCAN_PAGES } from "@/lib/scan-files";

export default async function NewStudentScan({ searchParams }: PageProps<"/student/scans/new">) {
  const user = await requireUser("student");
  const sp = await searchParams;
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, sp.course);
  if (!course) return <PageTitle title="Join a course first" back={{ href: "/student/scans", label: "Scanner" }} />;
  const ct = courseType(course.course_type);
  const [topics, questions] = await Promise.all([
    listTopics({ forTutor: false, courseIds: [course.id] }),
    scanQuestionChoices([course.id], { forTutor: false }),
  ]);
  const topicParam = Number(sp.topic);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={course.title} title="New scan" back={{ href: "/student/scans", label: "Scanner" }} />
      {courses.length > 1 && (
        <nav className="-mt-2 flex flex-wrap gap-2" aria-label="Course">
          {courses.map((c) => (
            <Link key={c.id} href={`/student/scans/new?course=${c.id}`} aria-current={c.id === course.id ? "page" : undefined}
              className={`rounded-full border px-3 py-1 text-sm ${c.id === course.id ? "border-brand-700 bg-brand-700 text-white" : "border-ink-200 bg-white"}`}>
              {c.title}
            </Link>
          ))}
        </nav>
      )}
      <Scanner
        key={course.id}
        maxPages={MAX_SCAN_PAGES}
        submitLabel="Save scan"
        fields={
          <LearnerScanFields
            courseId={course.id}
            terms={ct.terms}
            topics={topics.map((t) => ({ id: t.id, title: t.title }))}
            questions={questions}
            defaultTopic={topics.some((t) => t.id === topicParam) ? topicParam : undefined}
            defaultQuestion={Number(sp.question) || undefined}
          />
        }
      />
    </div>
  );
}
