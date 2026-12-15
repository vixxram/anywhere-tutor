import Link from "next/link";
import { Card, PageTitle, StatusBadge } from "@/components/ui";
import { JoinCourseForm } from "@/components/join-course";
import { listCourses, listMaterialsForStudent, listMockPapers, listQuizzes, listSubmissions, listTopics, studentClassrooms, studentFees, studentProgress, studentSessions, studyPlanData } from "@/lib/data";
import { InstallApp } from "@/components/install-app";
import { BRAND } from "@/content/brand";
import { daysUntil, formatWhen, nowMs } from "@/lib/time";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";

export default async function StudentHome() {
  const user = await requireUser("student");
  const courseIds = courseIdsFor(user);
  const [courses, topics, subs, mocks, progress, fees, rooms, materials, sessions, quizzes, plan] = await Promise.all([
    listCourses(courseIds),
    listTopics({ forTutor: false, courseIds }),
    listSubmissions({ userId: user.id }),
    listMockPapers({ forTutor: false, courseIds }),
    studentProgress(user.id, courseIds),
    studentFees(user.id),
    studentClassrooms(user.id),
    listMaterialsForStudent(user.id),
    studentSessions(user.id),
    listQuizzes({ courseIds, forTutor: false, userId: user.id }),
    studyPlanData(user.id, courseIds),
  ]);
  const now = nowMs();
  const nextClass = sessions.find((s) => !s.cancelled && Date.parse(s.starts_at) + s.duration_minutes * 60_000 >= now);
  const exams = courses
    .map((c) => plan.plans.get(c.id)?.exam_on ?? c.exam_on)
    .filter((d): d is string => Boolean(d) && daysUntil(d!) >= 0)
    .sort();
  // During a scheduled class, "Join live class" goes through the app so attendance is recorded.
  const liveFor = (roomId: number) =>
    sessions.find((s) => s.classroom_id === roomId && !s.cancelled
      && now >= Date.parse(s.starts_at) - 15 * 60_000 && now <= Date.parse(s.starts_at) + s.duration_minutes * 60_000)?.id;
  const newQuizzes = quizzes.filter((q) => q.best_score == null).length;
  const released = subs.filter((s) => s.status === "released");
  const withTutor = subs.filter((s) => s.status !== "released");
  const nextDue = fees
    .flatMap((f) => f.instalments.map((i) => ({ ...i, currency: f.currency })))
    .filter((i) => i.status === "due")
    .sort((a, b) => a.due_on.localeCompare(b.due_on))[0];
  const answeredByTopic = new Map(progress.map((p) => [p.topic_id, p]));

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Welcome, ${user.name}`} title="Your learning" />
      <InstallApp appName={BRAND.name} />

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        <Tile href="/student/plan" label={exams[0] ? `days to your exam (${exams[0]})` : "Set your exam date for a study plan"} value={exams[0] ? String(daysUntil(exams[0])) : "Plan"} />
        <Tile href="/student/classes" label={nextClass ? `Next class · ${nextClass.classroom_name}` : "No class scheduled"} value={nextClass ? formatWhen(nextClass.starts_at) : "–"} />
        <Tile href="/student/quizzes" label={newQuizzes ? "quizzes to try" : "Quick quizzes"} value={newQuizzes ? String(newQuizzes) : String(quizzes.length)} />
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        <Tile href={released[0] ? `/student/submissions/${released[0].id}` : undefined} label="Feedback ready" value={String(released.length)} />
        <Tile label="Answers with your tutor" value={String(withTutor.length)} />
        <Tile href="/student/mocks" label="Mock exams available" value={String(mocks.length)} />
        <Tile
          href="/student/fees"
          label={nextDue ? `Next instalment, due ${nextDue.due_on}` : "Fees"}
          value={nextDue ? formatMoney(nextDue.amount_cents, nextDue.currency) : "–"}
          warn={Boolean(nextDue?.overdue)}
        />
      </div>

      {courses.length === 0 && (
        <Card>
          <p className="text-sm">You aren&apos;t in a course yet. Enter the code your tutor gave you.</p>
        </Card>
      )}

      {courses.map((c) => {
        const ct = courseType(c.course_type);
        const courseTopics = topics.filter((t) => t.course_id === c.id);
        return (
          <section key={c.id} className="space-y-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{ct.name}</p>
              <h2 className="text-xl font-semibold">{c.title}</h2>
            </div>
            {rooms.filter((r) => r.course_id === c.id).map((r) => (
              <Card key={r.id} className="flex flex-wrap items-center gap-3 border-indigo-200 bg-indigo-50/40">
                <div className="flex-1 text-sm">
                  <p className="font-semibold">Your class: {r.name}</p>
                  {r.schedule && <p className="text-slate-600">{r.schedule}</p>}
                </div>
                {r.meeting_url && (
                  <a href={liveFor(r.id) ? `/student/classes/join/${liveFor(r.id)}` : r.meeting_url} target="_blank" rel="noreferrer" className="rounded-lg bg-indigo-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-800">Join live class</a>
                )}
              </Card>
            ))}
            {materials.some((m) => m.course_id === c.id) && (
              <p className="text-sm">
                <Link href="/student/materials" className="text-indigo-700 underline">{materials.filter((m) => m.course_id === c.id).length} materials</Link> shared by your {ct.terms.tutor}.
              </p>
            )}
            {courseTopics.length === 0 ? (
              <p className="text-sm text-slate-500">Your {ct.terms.tutor} hasn&apos;t published any {ct.terms.topics} yet.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {courseTopics.map((t) => {
                  const p = answeredByTopic.get(t.id);
                  return (
                    <Link key={t.id} href={`/student/topics/${t.id}`} className="block">
                      <Card className="h-full hover:border-indigo-300">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.course}</p>
                        <h3 className="mt-1 font-semibold">{t.title}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-slate-600">{t.summary}</p>
                        <p className="mt-2 text-xs text-slate-500">
                          {p?.answered ? `${p.answered} answered` : "Not started"}
                          {p?.avg_mark != null ? ` · average ${Math.round(p.avg_mark)}/100` : ""}
                        </p>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      <Card>
        <h2 className="mb-2 font-semibold">Join another course</h2>
        <JoinCourseForm />
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-semibold">Your answers</h2>
        {subs.length === 0 ? (
          <p className="text-sm text-slate-500">No answers yet. Open a {courses[0] ? courseType(courses[0].course_type).terms.topic : "topic"} and try a practice question.</p>
        ) : (
          <Card className="divide-y divide-slate-100 p-0">
            {subs.slice(0, 15).map((s) => (
              <Link key={s.id} href={`/student/submissions/${s.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-50">
                <span className="line-clamp-1 flex-1 text-sm">{s.prompt}</span>
                {s.status === "released" && s.final_mark != null && <span className="text-sm font-medium">{s.final_mark}/100</span>}
                <StatusBadge status={s.status} studentView />
              </Link>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}

function Tile({ label, value, href, warn = false }: { label: string; value: string; href?: string; warn?: boolean }) {
  const body = (
    <Card className={`h-full ${warn ? "border-red-300 bg-red-50" : ""} ${href ? "hover:border-indigo-300" : ""}`}>
      <p className={`text-2xl font-semibold ${warn ? "text-red-700" : ""}`}>{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
  return href ? <Link href={href} className="block">{body}</Link> : body;
}
