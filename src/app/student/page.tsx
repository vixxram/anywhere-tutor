import Link from "next/link";
import { Card, PageTitle, ProgressBar, SectionTitle, StatusBadge } from "@/components/ui";
import { Icon } from "@/components/icons";
import { JoinCourseForm } from "@/components/join-course";
import { MasteryBadge, StreakCard } from "@/components/streak";
import { homeworkHref } from "@/components/homework";
import { cardsDueCount, conversationsFor, masteryRows, studentHomework, studyStreak, listCourses, listMaterialsForStudent, listMockPapers, listQuizzes, listSubmissions, listTopics, studentClassrooms, studentFees, studentProgress, studentSessions, studyPlanData } from "@/lib/data";
import { openGamesFor } from "@/lib/games";
import { bookingsOf, isComing } from "@/lib/bookings";
import { BOOK_TEXT } from "@/content/booking";
import { GAME_TEXT } from "@/content/games";
import { InstallApp } from "@/components/install-app";
import { BRAND, TIME_ZONE } from "@/content/brand";
import { daysUntil, formatWhen, localToday, nowMs } from "@/lib/time";
import { buildPlan } from "@/lib/plan";
import { CARRIED_TEXT, STREAK_TEXT } from "@/content/learning";
import { TODAY_TEXT } from "@/content/today";
import { requireUser } from "@/lib/auth";
import { isKidMode } from "@/lib/data";
import { redirect } from "next/navigation";
import { isAccaOnly } from "@/lib/acca";
import { onlySkills } from "@/lib/skills";
import { KidHome } from "./kid-home";
import { courseIdsFor } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";

export default async function StudentHome() {
  const user = await requireUser("student");
  if (await isKidMode(user.id)) return <KidHome userId={user.id} name={user.name} />;
  if (await isAccaOnly(user.id)) redirect((await onlySkills(user.id)) ? "/student/skills" : "/student/exams");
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
  const [streak, homework, cardsDue, mastery, convos] = await Promise.all([
    studyStreak(user.id), studentHomework(user.id), cardsDueCount(user.id), masteryRows(courseIds, user.id), conversationsFor(user),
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

  // ----- Today: one list of what to do now, most urgent first (home schooling research:
  // one clear next step beats a page of options). The first item is the Start button.
  const today = localToday();
  const items: TodayItem[] = [];
  for (const g of await openGamesFor(user)) items.push({ key: `game${g.id}`, icon: "play", title: g.title, detail: `${GAME_TEXT.title} · ${GAME_TEXT.open}`, href: `/student/games/${g.id}`, cta: "Join", tone: "live" });
  for (const r of rooms) {
    const live = liveFor(r.id);
    if (live) items.push({ key: `live${r.id}`, icon: "video", title: TODAY_TEXT.liveNow(r.name), detail: TODAY_TEXT.liveDetail, href: `/student/classes/join/${live}`, cta: "Join", tone: "live", external: true });
  }
  for (const b of (await bookingsOf({ studentId: user.id })).filter((x) => x.status === "confirmed" && isComing(x) && Date.parse(x.starts_at) < now + 864e5)) {
    const open = Date.parse(b.starts_at) - now < 15 * 60_000;
    items.push({ key: `book${b.id}`, icon: "video", title: BOOK_TEXT.lessonWith(b.tutor), detail: formatWhen(b.starts_at), href: open ? `/live/b${b.id}` : "/student/book", cta: open ? BOOK_TEXT.join : "Details", tone: open ? "live" : undefined });
  }
  if (nextClass && !liveFor(nextClass.classroom_id) && new Date(nextClass.starts_at).toLocaleDateString("en-CA", { timeZone: TIME_ZONE }) === today) {
    items.push({ key: "class", icon: "video", title: TODAY_TEXT.classToday(nextClass.classroom_name), detail: formatWhen(nextClass.starts_at), href: "/student/classes", cta: "Details" });
  }
  for (const h of todo.filter((h) => h.due_on <= addOneDay(today))) {
    const carried = h.due_on < today;
    items.push({
      key: `hw${h.id}`, icon: "clipboard", title: h.title,
      detail: carried ? CARRIED_TEXT.badge(h.due_on) : h.due_on === today ? TODAY_TEXT.dueToday : TODAY_TEXT.dueTomorrow,
      href: homeworkHref(h) ?? "/student/homework", cta: TODAY_TEXT.doIt, tone: carried ? "carried" : undefined,
    });
  }
  const unreadMessages = convos.reduce((n, c) => n + c.unread, 0);
  if (unreadMessages) items.push({ key: "msg", icon: "chat", title: TODAY_TEXT.messages(unreadMessages), detail: TODAY_TEXT.messagesDetail, href: "/student/messages", cta: TODAY_TEXT.read });
  const freshFeedback = released.filter((r) => r.released_at && Date.parse(`${r.released_at.replace(" ", "T")}Z`) > now - 7 * 864e5);
  if (freshFeedback[0]) items.push({ key: "fb", icon: "check", title: TODAY_TEXT.feedback(freshFeedback.length), detail: freshFeedback[0].prompt, href: `/student/submissions/${freshFeedback[0].id}`, cta: TODAY_TEXT.read });
  if (cardsDue) items.push({ key: "cards", icon: "cards", title: TODAY_TEXT.cards(cardsDue), detail: TODAY_TEXT.cardsDetail, href: "/student/cards/study?deck=all", cta: TODAY_TEXT.review });
  // This week's topic from the study plan, else carry on where they left off.
  const planned = courses
    .map((c) => {
      const p = plan.plans.get(c.id);
      return p && daysUntil(p.exam_on) >= 0 ? buildPlan(p.exam_on, p.revision_weeks, plan.topics.filter((t) => t.course_id === c.id)).weeks[0]?.topics[0] : undefined;
    })
    .find(Boolean);
  if (planned) items.push({ key: "plan", icon: "target", title: TODAY_TEXT.planned(planned.title), detail: TODAY_TEXT.plannedDetail, href: `/student/topics/${planned.id}`, cta: TODAY_TEXT.study });
  else if (resume && resumeCourse) items.push({ key: "resume", icon: "layers", title: resume.title, detail: `${recent ? TODAY_TEXT.resume : TODAY_TEXT.start} · ${resumeCourse.title}`, href: `/student/topics/${resume.id}`, cta: recent ? "Resume" : "Start" });
  if (newQuizzes) items.push({ key: "quiz", icon: "bolt", title: TODAY_TEXT.quizzes(newQuizzes), detail: TODAY_TEXT.quizzesDetail, href: "/student/quizzes", cta: TODAY_TEXT.try });
  const todayList = items.slice(0, 6);

  return (
    <div>
      <PageTitle eyebrow={`Welcome back, ${user.name}`} title="Today" />
      <InstallApp appName={BRAND.name} />

      <div className="mt-2 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-10">
          <TodayCard items={todayList} more={items.length - todayList.length} streakNote={streak.studiedToday ? STREAK_TEXT.done : streak.current > 0 ? STREAK_TEXT.keep : STREAK_TEXT.none} />

          {courses.length === 0 && (
            <Card>
              <p className="text-sm">You aren&apos;t in a course yet. Enter the code your tutor gave you.</p>
              <div className="mt-3"><JoinCourseForm /></div>
              <p className="mt-4 text-sm">Studying for ACCA or another professional exam? <Link href="/student/exams" className="font-semibold text-brand-700 hover:underline">Open the exam school</Link>. No code needed.</p>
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
                    {(liveFor(r.id) || r.meeting_url) && (
                      <a href={liveFor(r.id) ? `/student/classes/join/${liveFor(r.id)}`   : r.meeting_url!} target="_blank" rel="noreferrer" className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">Join live class</a>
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

type TodayItem = { key: string; icon: string; title: string; detail: string; href: string; cta: string; tone?: "live" | "carried"; external?: boolean };

const addOneDay = (isoDate: string) => new Date(Date.parse(`${isoDate}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);

/** The Today list: what to do now, with one big button for the first thing. */
function TodayCard({ items, more, streakNote }: { items: TodayItem[]; more: number; streakNote: string }) {
  const first = items[0];
  return (
    <Card className="p-0">
      <div className="flex flex-wrap items-center gap-4 border-b border-ink-100 px-6 py-5">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{TODAY_TEXT.heading}</p>
          <p className="mt-1 text-lg font-semibold">{first ? TODAY_TEXT.count(items.length + more) : TODAY_TEXT.allDone}</p>
          <p className="text-sm text-ink-500">{first ? streakNote : TODAY_TEXT.allDoneDetail}</p>
        </div>
        {first ? (
          <Link href={first.href} target={first.external ? "_blank" : undefined} className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800">
            {TODAY_TEXT.startButton} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        ) : (
          <Link href="/student/learn" className="inline-flex items-center gap-2 rounded-lg border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50">
            {TODAY_TEXT.explore} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        )}
      </div>
      {items.length > 0 && (
        <ol className="divide-y divide-ink-100">
          {items.map((it, i) => (
            <li key={it.key}>
              <Link href={it.href} target={it.external ? "_blank" : undefined} className="flex items-center gap-4 px-6 py-3.5 hover:bg-ink-50">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${it.tone === "live" ? "bg-red-100 text-red-700" : it.tone === "carried" ? "bg-sun-100 text-sun-700" : i === 0 ? "bg-brand-100 text-brand-800" : "bg-ink-50 text-ink-500"}`}>
                  <Icon name={it.icon} className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-1 block text-sm font-medium">{it.title}</span>
                  <span className={`line-clamp-1 block text-xs ${it.tone === "carried" ? "font-medium text-sun-700" : "text-ink-500"}`}>{it.detail}</span>
                </span>
                <span className="shrink-0 text-sm font-semibold text-brand-700">{it.cta} ›</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
      {more > 0 && <p className="border-t border-ink-100 px-6 py-3 text-xs text-ink-500">{TODAY_TEXT.more(more)}</p>}
    </Card>
  );
}
