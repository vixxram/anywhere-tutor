import { Card, PageTitle } from "@/components/ui";
import { listCourses, listTopics, masteryRows, tutorStudentOverview } from "@/lib/data";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { MasteryLegend } from "@/components/streak";
import { Icon } from "@/components/icons";
import { MASTERY, masteryHelp } from "@/content/learning";
import { courseType } from "@/content/course-types";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { ResetLinkButton } from "@/components/auth-forms";

export default async function TutorStudents({ searchParams }: PageProps<"/tutor/students">) {
  const user = await requireUser("tutor");
  const courseIds = courseIdsFor(user);
  const [rows, courses] = await Promise.all([tutorStudentOverview(courseIds), listCourses(courseIds)]);
  const course = pickCourse(courses, (await searchParams).course);
  const [topics, mastery] = course
    ? await Promise.all([listTopics({ forTutor: false, courseIds: [course.id] }), masteryRows([course.id])])
    : [[], []];
  const cell = new Map(mastery.map((m) => [`${m.user_id}:${m.topic_id}`, m]));
  const learners = rows.filter((r) => mastery.some((m) => m.user_id === r.id));
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Tutor" title="Learners" />
      {rows.some((r) => r.reset_requested) && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
          {rows.filter((r) => r.reset_requested).map((r) => r.name).join(", ")} asked to reset their password. Make a link below and send it to them directly.
        </p>
      )}
      {rows.length === 0 ? (
        <p className="text-sm text-slate-500">No one has joined your courses yet.</p>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-2">Student</th>
                <th className="px-3 py-2">Answers</th>
                <th className="px-3 py-2">Released</th>
                <th className="px-3 py-2">Average mark</th>
                <th className="px-3 py-2">Mocks sat</th>
                <th className="px-3 py-2">Last active</th>
                <th className="px-3 py-2">Account</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-2">
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                    {r.courses && <p className="text-xs text-slate-500">{r.courses}</p>}
                  </td>
                  <td className="px-3 py-2">{r.answered}</td>
                  <td className="px-3 py-2">{r.released}</td>
                  <td className={`px-3 py-2 ${r.avg_mark != null && r.avg_mark < 50 ? "font-medium text-amber-800" : ""}`}>{r.avg_mark == null ? "–" : Math.round(r.avg_mark)}</td>
                  <td className="px-3 py-2">{r.mocks_done}</td>
                  <td className="px-3 py-2 text-slate-500">{r.last_answer ? r.last_answer.slice(0, 10) : "–"}</td>
                  <td className="px-3 py-2"><ResetLinkButton userId={r.id} requested={Boolean(r.reset_requested)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {course && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Mastery by {courseType(course.course_type).terms.topic}</h2>
              <p className="max-w-2xl text-xs text-ink-500">{masteryHelp(courseType(course.course_type).terms.topic)}</p>
            </div>
            <a href={`/api/export/marks?course=${course.id}`} className="inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">
              <Icon name="download" className="h-4 w-4" /> Download marks (spreadsheet)
            </a>
          </div>
          <CoursePicker courses={courses} current={course} path="/tutor/students" />
          <MasteryLegend />
          {learners.length === 0 || topics.length === 0 ? (
            <p className="text-sm text-ink-500">Nothing to show yet: this course needs published {courseType(course.course_type).terms.topics} and learners.</p>
          ) : (
            <Card className="overflow-x-auto p-0">
              <table className="text-sm">
                <thead className="bg-ink-50 text-left text-xs text-ink-500">
                  <tr>
                    <th className="sticky left-0 bg-ink-50 px-4 py-2">Learner</th>
                    {topics.map((t) => <th key={t.id} className="max-w-28 px-2 py-2 font-medium" title={t.title}><span className="line-clamp-2">{t.title}</span></th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {learners.map((r) => (
                    <tr key={r.id}>
                      <td className="sticky left-0 whitespace-nowrap bg-white px-4 py-2 font-medium">{r.name}</td>
                      {topics.map((t) => {
                        const m = cell.get(`${r.id}:${t.id}`);
                        const lv = MASTERY.find((x) => x.id === (m?.level ?? "not_started"))!;
                        return (
                          <td key={t.id} className="px-2 py-2 text-center">
                            <span className={`inline-block h-5 w-8 rounded ${lv.dot}`} title={`${r.name} · ${t.title}: ${lv.label}${m?.score != null ? ` (${Math.round(m.score)})` : ""}`} />
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </section>
      )}
    </div>
  );
}
