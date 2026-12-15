import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { saveClassroom } from "@/app/actions";
import { listClassrooms, listCourses } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { calendarToken } from "@/lib/calendar";
import { appUrl } from "@/lib/url";
import { CalendarCard } from "@/components/calendar-card";

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorClassrooms({ searchParams }: PageProps<"/tutor/classrooms">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const rooms = await listClassrooms([course.id]);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Classrooms" />
      <CoursePicker courses={courses} current={course} path="/tutor/classrooms" />
      <CalendarCard feedUrl={`${await appUrl()}/api/calendar/${calendarToken(user.id)}.ics`} />
      <p className="-mt-4 max-w-2xl text-sm text-slate-600">
        Split the course into groups, for example a weekday and a weekend class. Each classroom has its own schedule, live class link and join code, and you can share
        materials with one classroom only. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} who sign up with a classroom&apos;s code go straight into it.
      </p>

      {rooms.length === 0 ? (
        <Card><p className="text-sm text-slate-600">No classrooms yet. Everyone in the course learns together until you add one.</p></Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {rooms.map((r) => (
            <Link key={r.id} href={`/tutor/classrooms/${r.id}`} className="block">
              <Card className={`h-full hover:border-indigo-300 ${r.status === "archived" ? "opacity-60" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-semibold">{r.name}</h2>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs">{r.signup_code}</span>
                </div>
                {r.schedule && <p className="mt-1 text-sm text-slate-600">{r.schedule}</p>}
                <p className="mt-3 text-sm text-slate-500">
                  {r.members} {r.members === 1 ? ct.terms.learner : ct.terms.learners} · {r.answers_30d} answers in 30 days
                  {r.avg_mark != null ? ` · average ${Math.round(r.avg_mark)}/100` : ""}
                  {r.waiting ? ` · ${r.waiting} to mark` : ""}
                  {r.status === "archived" ? " · archived" : ""}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <Card>
        <h2 className="font-semibold">New classroom</h2>
        <form action={saveClassroom} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium">Name<input name="name" required placeholder="e.g. Saturday group" className={field} /></label>
          <label className="block text-sm font-medium">When it meets<input name="schedule" placeholder="e.g. Saturdays 9:00-12:30" className={field} /></label>
          <label className="block text-sm font-medium sm:col-span-2">Live class link (Zoom, Meet, Teams)<input name="meeting_url" type="url" placeholder="https://" className={field} /></label>
          <div><SubmitButton pending="Creating...">Create classroom</SubmitButton></div>
        </form>
      </Card>
    </div>
  );
}
