import Link from "next/link";
import { Card, PageTitle, ProgressBar, SectionTitle, StatusBadge } from "@/components/ui";
import { Icon } from "@/components/icons";
import { JoinCourseForm } from "@/components/join-course";
import { MasteryBadge, StreakCard } from "@/components/streak";
import { HomeworkItem } from "@/components/homework";
import { cardsDueCount, masteryRows, studentHomework, studyStreak, listCourses, listMaterialsForStudent, listMockPapers, listQuizzes, listSubmissions, listTopics, studentClassrooms, studentFees, studentProgress, studentSessions, studyPlanData } from "@/lib/data";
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
  const [streak, homework, cardsDue, mastery] = await Promise.all([
    studyStreak(user.id), studentHomework(user.id), cardsDueCount(user.id), masteryRows(courseIds, user.id),
  ]);
  const todo = homework.filter((h) => !h.done);
  const levelOf = new Map(mastery.map((m) => [m.topic_id, m.level]));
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

  // "Continue learning": the topic answered most recently, else the first one not started.
  const recent = [...progress].filter((p) => p.last_answer).sort((a, b) => (b.last_answer ?? "").localeCompare(a.last_answer ?? ""))[0];
  const resume = topics.find((t) => t.id === recent?.topic_id) ?? topics.find((t) => !answeredByTopic.get(t.id)?.answered) ?? topics[0];
  const resumeCourse = courses.find((c) => c.id === resume?.course_id);

  return (
    <div>
      <PageTitle eyebrow={`Welcome back, ${user.name}`} title="Your learning" />
      <InstallApp appName={BRAND.name} />

      <div className="mt-2 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-10">
          {resume && resumeCourse && (
            <Card className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{recent ? "Continue learning" : "Start here"}</p>
              <div className="mt-2 flex flex-wrap items-center gap-6">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-ink-500">{resumeCourse.title}</p>
                  <h2 className="mt-0.5 text-xl font-semibold">{resume.title}</h2>
                  {resume.summary && <p className="mt-1 line-clamp-2 text-sm text-ink-500">{resume.summary}</p>}
                  <p className="mt-3 text-xs text-ink-500">
                    {answeredByTopic.get(resume.id)?.answered ? `${answeredByTopic.get(resume.id)!.answered} answered` : "Not started"}
                    {answeredByTopic.get(resume.id)?.avg_mark != null ? ` · average ${Math.round(answeredByTopic.get(resume.id)!.avg_mark!)}/100` : ""}
                  </p>
                </div>
                <Link href={`/student/topics/${resume.id}`} className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800">
                  {recent ? "Resume" : "Start"} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          )}

          {courses.length === 0 && (
            <Card>
              <p className="text-sm">You aren&apos;t in a course yet. Enter the code your tutor gave you.</p>
              <div className="mt-3"><JoinCourseForm /></div>
            </Card>
          )}

          {courses.map((c) => {
            const ct = courseType(c.course_type);
            const courseTopics = topics.filter((t) => t.course_id === c.id);
            const started = courseTopics.filter((t) => answeredByTopic.get(t.id)?.answered).length;
            const courseMaterials = materials.filter((m) => m.course_id === c.id).length;
            return (
              <section key={c.id}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{ct.name}</p>
                    <h2 className="mt-0.5 text-lg font-semibold">{c.title}</h2>
                  </div>
                  {courseTopics.length > 0 && (
                    <div className="w-44 text-right text-xs text-ink-500">
                      {started} of {courseTopics.length} {ct.terms.topics} started
                      <ProgressBar value={(started / courseTopics.length) * 100} className="mt-1.5" />
                    </div>
                  )}
                </div>
                {rooms.filter((r) => r.course_id === c.id).map((r) => (
                  <div key={r.id} className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-brand-100 bg-brand-50 px-4 py-3">
                    <Icon name="video" className="h-5 w-5 text-brand-700" />
                    <div className="flex-1 text-sm">
                      <p className="font-semibold">Your class: {r.name}</p>
                      {r.schedule && <p className="text-ink-500">{r.schedule}</p>}
                    </div>
                    {r.meeting_url && (
                      <a href={liveFor(r.id) ? `/student/classes/join/${liveFor(r.id)}` : r.meeting_url} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">Join live class</a>
                    )}
                  </div>
                ))}
                {courseTopics.length === 0 ? (
                  <p className="text-sm text-ink-500">Your {ct.terms.tutor} hasn&apos;t published any {ct.terms.topics} yet.</p>
                ) : (
                  <Card className="divide-y divide-ink-100 p-0">
                    {courseTopics.map((t, n) => {
                      const p = answeredByTopic.get(t.id);
                      const done = Boolean(p?.answered);
                      return (
                        <Link key={t.id} href={`/student/topics/${t.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50">
                          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? "bg-brand-100 text-brand-800" : "border border-ink-200 text-ink-500"}`}>
                            {done ? <Icon name="check" className="h-4 w-4" /> : n + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium">{t.title}</p>
                            {t.summary && <p className="line-clamp-1 text-sm text-ink-500">{t.summary}</p>}
                          </div>
                          <MasteryBadge level={levelOf.get(t.id) ?? "not_started"} />
                          <span className="hidden shrink-0 text-right text-xs text-ink-500 sm:block">
                            {p?.answered ? `${p.answered} answered` : "Not started"}
                            {p?.avg_mark != null ? <><br />average {Math.round(p.avg_mark)}/100</> : null}
                          </span>
                          <span className="text-ink-300">›</span>
                        </Link>
                      );
                    })}
                  </Card>
                )}
                {courseMaterials > 0 && (
                  <p className="mt-3 text-sm text-ink-500">
                    <Link href="/student/materials" className="font-semibold text-brand-700 hover:underline">{courseMaterials} materials</Link> shared by your {ct.terms.tutor}.
                  </p>
                )}
              </section>
            );
          })}

          <section>
            <SectionTitle title="Your answers" href={subs.length ? "/student/progress" : undefined} linkLabel="Progress" />
            {subs.length === 0 ? (
              <p className="text-sm text-ink-500">No answers yet. Open a {courses[0] ? courseType(courses[0].course_type).terms.topic : "topic"} and try a practice question.</p>
            ) : (
              <Card className="divide-y divide-ink-100 p-0">
                {subs.slice(0, 10).map((s) => (
                  <Link key={s.id} href={`/student/submissions/${s.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-ink-50">
                    <span className="line-clamp-1 flex-1 text-sm">{s.prompt}</span>
                    {s.status === "released" && s.final_mark != null && <span className="text-sm font-semibold">{s.final_mark}/100</span>}
                    <StatusBadge status={s.status} studentView />
                  </Link>
                ))}
              </Card>
            )}
          </section>
        </div>

        {/* Right column: what is coming up, at a glance. */}
        <aside className="space-y-4">
          <StreakCard s={streak} />

          {todo.length > 0 && (
            <Card className="p-0">
              <div className="flex items-center justify-between px-5 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Homework to do</p>
                <Link href="/student/homework" className="text-xs font-semibold text-brand-700 hover:underline">All</Link>
              </div>
              <div className="divide-y divide-ink-100">{todo.slice(0, 3).map((a) => <HomeworkItem key={a.id} a={a} compact />)}</div>
            </Card>
          )}

          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Next class</p>
            {nextClass ? (
              <>
                <p className="mt-1 font-semibold">{nextClass.classroom_name}</p>
                <p className="text-sm text-ink-500">{formatWhen(nextClass.starts_at)}</p>
              </>
            ) : (
              <p className="mt-1 text-sm text-ink-500">No class scheduled.</p>
            )}
            <Link href="/student/classes" className="mt-3 block text-sm font-semibold text-brand-700 hover:underline">All classes →</Link>
          </Card>

          <Link href="/student/plan" className="block">
            <Card className="hover:border-brand-200">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Exam day</p>
              {exams[0] ? (
                <p className="mt-1 text-3xl font-bold">{daysUntil(exams[0])} <span className="text-sm font-medium text-ink-500">days to go</span></p>
              ) : (
                <p className="mt-1 text-sm text-ink-500">Set your exam date to get a study plan.</p>
              )}
              {exams[0] && <p className="text-xs text-ink-500">{exams[0]}</p>}
            </Card>
          </Link>

          <Card className="p-0">
            <ul className="divide-y divide-ink-100 text-sm">
              <Row href={released[0] ? `/student/submissions/${released[0].id}` : undefined} icon="check" label="Feedback ready" value={released.length} />
              <Row icon="inbox" label="With your tutor" value={withTutor.length} />
              <Row href={cardsDue ? "/student/cards/study?deck=all" : "/student/cards"} icon="cards" label={cardsDue ? "Flashcards due" : "Flashcards"} value={cardsDue} />
              <Row href="/student/quizzes" icon="bolt" label={newQuizzes ? "Quizzes to try" : "Quizzes"} value={newQuizzes || quizzes.length} />
              <Row href="/student/mocks" icon="clock" label="Mock exams" value={mocks.length} />
            </ul>
          </Card>

          <Link href="/student/fees" className="block">
            <Card className={nextDue?.overdue ? "border-red-200 bg-red-50" : "hover:border-brand-200"}>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Fees</p>
              {nextDue ? (
                <>
                  <p className={`mt-1 text-xl font-bold ${nextDue.overdue ? "text-red-700" : ""}`}>{formatMoney(nextDue.amount_cents, nextDue.currency)}</p>
                  <p className="text-xs text-ink-500">{nextDue.overdue ? "Overdue since" : "Next instalment due"} {nextDue.due_on}</p>
                </>
              ) : (
                <p className="mt-1 text-sm text-ink-500">Nothing due.</p>
              )}
            </Card>
          </Link>

          {courses.length > 0 && (
            <Card>
              <p className="mb-2 text-sm font-semibold">Join another course</p>
              <JoinCourseForm />
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}

function Row({ icon, label, value, href }: { icon: string; label: string; value: number; href?: string }) {
  const inner = (
    <>
      <Icon name={icon} className="h-4 w-4 text-ink-400" />
      <span className="flex-1 text-ink-600">{label}</span>
      <span className="font-semibold">{value}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <Link href={href} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50">{inner}</Link>
      ) : (
        <div className="flex items-center gap-3 px-5 py-3">{inner}</div>
      )}
    </li>
  );
}
