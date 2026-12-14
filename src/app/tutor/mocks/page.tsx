import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { createMockPaper } from "@/app/actions";
import { listCourses, listMockPapers } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

const field = "mt-1 w-full rounded-lg border border-stone-300 p-2 text-sm font-normal";

export default async function TutorMocks({ searchParams }: PageProps<"/tutor/mocks">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const papers = await listMockPapers({ forTutor: true, courseIds: [course.id] });
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Mock exams" />
      <CoursePicker courses={courses} current={course} path="/tutor/mocks" />
      <p className="-mt-4 max-w-3xl text-sm text-stone-600">
        Timed papers in the exam format. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} choose which questions to answer; each answer goes to your marking queue with an AI first marking, like any other answer.
      </p>

      {papers.length > 0 && (
        <Card className="divide-y divide-stone-100 p-0">
          {papers.map((p) => (
            <Link key={p.id} href={`/tutor/mocks/${p.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
              <span className="flex-1 text-sm font-medium">{p.title}</span>
              <span className="text-xs text-stone-500">
                Answer {p.answers_required} of {p.question_count} · {p.duration_minutes} min
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${p.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                {p.status === "published" ? "Published" : "Draft"}
              </span>
            </Link>
          ))}
        </Card>
      )}

      <Card>
        <h2 className="mb-3 font-semibold">New mock paper</h2>
        <form action={createMockPaper} className="grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium sm:col-span-2">Title<input name="title" required placeholder="Mock 1" className={field} /></label>
          <label className="block text-sm font-medium">Time allowed (minutes)<input name="duration_minutes" type="number" min={5} max={600} defaultValue={ct.mockDefaults.durationMinutes} required className={field} /></label>
          <label className="block text-sm font-medium">Questions to answer<input name="answers_required" type="number" min={1} max={20} defaultValue={ct.mockDefaults.answersRequired} required className={field} /></label>
          <label className="block text-sm font-medium sm:col-span-2">Instructions to candidates<textarea name="instructions" rows={3} defaultValue={ct.mockDefaults.instructions} className={field} /></label>
          <div><SubmitButton pending="Creating...">Create paper</SubmitButton></div>
        </form>
      </Card>
    </div>
  );
}
