import { PageTitle } from "@/components/ui";
import { Scanner } from "@/components/scanner";
import { TutorScanFields } from "@/components/scan-fields";
import { courseLearners, listClassrooms, listCourses, listTopics, scanQuestionChoices } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { MAX_SCAN_PAGES } from "@/lib/scan-files";

export default async function NewTutorScan({ searchParams }: PageProps<"/tutor/scans/new">) {
  const user = await requireUser("tutor");
  const sp = await searchParams;
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, sp.course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [topics, questions, learners, rooms] = await Promise.all([
    listTopics({ forTutor: true, courseIds: [course.id] }),
    scanQuestionChoices([course.id], { forTutor: true }),
    courseLearners(course.id),
    listClassrooms([course.id]),
  ]);
  const learnerParam = Number(sp.learner);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="New scan" back={{ href: `/tutor/scans?course=${course.id}`, label: "Scanner" }} />
      <CoursePicker courses={courses} current={course} path="/tutor/scans/new" />
      <Scanner
        key={course.id}
        maxPages={MAX_SCAN_PAGES}
        submitLabel="Save scan"
        fields={
          <TutorScanFields
            courseId={course.id}
            terms={ct.terms}
            topics={topics.map((t) => ({ id: t.id, title: t.title }))}
            questions={questions}
            learners={learners.map((l) => ({ id: l.id, title: l.name }))}
            classrooms={rooms.filter((r) => r.status === "active").map((r) => ({ id: r.id, title: r.name }))}
            defaultLearner={learners.some((l) => l.id === learnerParam) ? learnerParam : undefined}
          />
        }
      />
    </div>
  );
}
