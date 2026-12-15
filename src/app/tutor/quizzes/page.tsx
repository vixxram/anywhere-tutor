import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { createQuiz } from "@/app/actions";
import { listCourses, listQuizzes, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Quizzes" };

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorQuizzes({ searchParams }: PageProps<"/tutor/quizzes">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [quizzes, topics] = await Promise.all([listQuizzes({ courseIds: [course.id], forTutor: true }), listTopics({ forTutor: true, courseIds: [course.id] })]);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Quick quizzes" />
      <CoursePicker courses={courses} current={course} path="/tutor/quizzes" />
      <p className="-mt-4 max-w-3xl text-sm text-slate-600">
        Short multiple choice quizzes. You write the questions and tick the right answers; {ct.terms.learners} see their score and your explanations as soon as they finish, and can try again.
      </p>

      {quizzes.length > 0 && (
        <Card className="divide-y divide-slate-100 p-0">
          {quizzes.map((q) => (
            <Link key={q.id} href={`/tutor/quizzes/${q.id}`} className="flex flex-wrap items-center gap-4 px-5 py-3 hover:bg-slate-50">
              <span className="flex-1 text-sm">
                <span className="font-medium">{q.title}</span>
                {q.topic_title && <span className="text-slate-500"> · {q.topic_title}</span>}
              </span>
              <span className="text-xs text-slate-500">{q.question_count} questions · {q.attempts} attempts</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${q.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                {q.status === "published" ? "Published" : "Draft"}
              </span>
            </Link>
          ))}
        </Card>
      )}

      <Card>
        <h2 className="font-semibold">New quiz</h2>
        <form action={createQuiz} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium">Title<input name="title" required maxLength={200} placeholder="e.g. Bail: 10 quick questions" className={field} /></label>
          <label className="block text-sm font-medium capitalize">{ct.terms.topic} (optional)
            <select name="topic_id" className={field}>
              <option value="">Whole course</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium sm:col-span-2">Short description (optional)<input name="description" maxLength={1000} className={field} /></label>
          <div><SubmitButton pending="Creating...">Create and add questions</SubmitButton></div>
        </form>
      </Card>
    </div>
  );
}
