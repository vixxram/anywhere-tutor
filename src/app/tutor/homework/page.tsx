import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { createHomework, deleteHomework } from "@/app/actions";
import { homeworkChoices, listClassrooms, listCourses, tutorHomework } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { CARRIED_TEXT, HOMEWORK_KINDS } from "@/content/learning";
import { localToday } from "@/lib/time";

export const metadata = { title: "Homework" };

const field = "mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal";

export default async function TutorHomework({ searchParams }: PageProps<"/tutor/homework">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [list, choices, rooms] = await Promise.all([tutorHomework(course.id), homeworkChoices(course.id), listClassrooms([course.id])]);
  const today = localToday();

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Homework" />
      <CoursePicker courses={courses} current={course} path="/tutor/homework" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">
        Set work with a due date. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} see it on their home page, get a reminder the day before, and you see who has done it.
        Quizzes and practice questions count as done when they do them. Work that is not done by its due date moves to the top of their Today list, and shows here as late.
      </p>

      <Card>
        <h2 className="font-semibold">Set homework</h2>
        <form action={createHomework} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium sm:col-span-2">What to do
            <select name="what" required className={field} defaultValue="">
              <option value="" disabled>Choose…</option>
              {choices.quizzes.length > 0 && (
                <optgroup label="Take a quiz">{choices.quizzes.map((q) => <option key={q.id} value={`quiz:${q.id}`}>{q.title}</option>)}</optgroup>
              )}
              {choices.topics.length > 0 && (
                <optgroup label={`Read the notes of a ${ct.terms.topic}`}>{choices.topics.map((t) => <option key={t.id} value={`topic:${t.id}`}>{t.title}</option>)}</optgroup>
              )}
              {choices.questions.length > 0 && (
                <optgroup label="Answer a practice question">
                  {choices.questions.map((q) => <option key={q.id} value={`question:${q.id}`}>{q.topic_title}: {q.prompt.slice(0, 90)}</option>)}
                </optgroup>
              )}
              <option value="task:0">Something else (describe it below)</option>
            </select>
          </label>
          <label className="block text-sm font-medium">Title <span className="font-normal text-ink-500">(optional for quizzes, notes and questions)</span>
            <input name="title" maxLength={200} placeholder="e.g. Read chapter 3 and answer Q1" className={field} />
          </label>
          <label className="block text-sm font-medium">Due date<input name="due_on" type="date" required min={today} className={field} /></label>
          <label className="block text-sm font-medium">For
            <select name="classroom_id" className={field}>
              <option value="">Everyone in the course</option>
              {rooms.filter((r) => r.status === "active").map((r) => <option key={r.id} value={r.id}>Classroom: {r.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium sm:col-span-2">Instructions (optional)<textarea name="instructions" rows={2} maxLength={5000} className={field} /></label>
          <div><SubmitButton pending="Setting...">Set homework</SubmitButton></div>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Set so far</h2>
        {list.length === 0 && <p className="text-sm text-ink-500">No homework set yet.</p>}
        {list.map((a) => {
          const missing = a.learners.filter((l) => !l.done);
          const overdue = a.due_on < today;
          return (
            <details key={a.id} className="rounded-xl border border-ink-100 bg-white">
              <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <span className="min-w-0 flex-1">
                  <span className="font-medium">{a.title}</span>
                  <span className="block text-xs text-ink-500">
                    {HOMEWORK_KINDS[a.kind].label} · {a.classroom_name ? `Classroom: ${a.classroom_name}` : "Whole course"} · due {a.due_on}
                  </span>
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${a.learners.length && a.doneCount === a.learners.length ? "bg-emerald-100 text-emerald-800" : overdue ? "bg-red-100 text-red-800" : "bg-ink-100 text-ink-700"}`}>
                  {a.doneCount} of {a.learners.length} done
                </span>
              </summary>
              <div className="space-y-3 border-t border-ink-100 px-5 py-4 text-sm">
                {a.instructions && <p className="whitespace-pre-wrap text-ink-700">{a.instructions}</p>}
                <p className="text-xs text-ink-500">{HOMEWORK_KINDS[a.kind].done}.</p>
                {missing.length > 0 && <p><span className="font-medium">{overdue ? CARRIED_TEXT.tutorLate : "Not done yet"}:</span> {missing.map((l) => l.name).join(", ")}</p>}
                {a.doneCount > 0 && <p><span className="font-medium">Done:</span> {a.learners.filter((l) => l.done).map((l) => l.name).join(", ")}</p>}
                <form action={deleteHomework}>
                  <input type="hidden" name="assignment_id" value={a.id} />
                  <button className="text-xs text-red-700 underline">Delete this homework</button>
                </form>
              </div>
            </details>
          );
        })}
      </section>
    </div>
  );
}
