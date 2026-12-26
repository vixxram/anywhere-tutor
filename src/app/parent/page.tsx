import Link from "next/link";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { FreeYearNote } from "@/components/offer";
import { AddChildForm } from "@/components/family";
import { dueLabel } from "@/components/homework";
import {
  conversationsFor, hasSteps, joinedAt, listCourses, listQuizzes, listSubmissions, masteryRows, parentChildren, studentFees, studentHomework, studentSessions, studyStreak,
} from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { familyOwner } from "@/lib/household";
import { managesChild } from "@/lib/homeschool";
import { PARENT_STEPS } from "@/content/steps/parent-text";
import { HOME_SCHOOL_TEXT } from "@/content/homeschool";
import { FAMILY_TEXT } from "@/content/family";
import { HOMEWORK_KINDS, MASTERY } from "@/content/learning";
import { formatMoney } from "@/lib/billing";
import { formatWhen, localToday, nowMs } from "@/lib/time";

export const metadata = { title: "Family" };

/**
 * The family view: a read-only look at one child's learning. Marks appear only once the
 * tutor has released them (the same rule as the child's own view); answers and feedback
 * text stay with the child.
 */
export default async function ParentHome({ searchParams }: PageProps<"/parent">) {
  const user = await requireUser("parent");
  const children = await parentChildren(user.id);
  // A partner shares the free year of the parent who started the family account.
  const joined = await joinedAt(familyOwner(user.id));
  if (children.length === 0) {
    return (
      <div className="space-y-6">
        <PageTitle eyebrow={`Welcome, ${user.name}`} title="Your family" />
        <FreeYearNote joinedAt={joined} />
        <StepsLink text={PARENT_STEPS.homeNew} href="/parent/prof-lakaz" />
        <StepsLink title={HOME_SCHOOL_TEXT.title} icon="book" text={FAMILY_TEXT.homeSchoolStart} href="/parent/school" />
        <Card>
          <p className="text-sm">{FAMILY_TEXT.noChildren}</p>
          <p className="mb-3 mt-1 text-sm text-ink-500">{FAMILY_TEXT.addChildHelp}</p>
          <AddChildForm />
        </Card>
      </div>
    );
  }

  const asked = Number((await searchParams).child);
  const child = children.find((c) => c.id === asked) ?? children[0];
  const courseIds = courseIdsFor({ id: child.id, role: "student" });
  const [courses, streak, homework, subs, quizzes, sessions, fees, mastery, convos] = await Promise.all([
    listCourses(courseIds),
    studyStreak(child.id),
    studentHomework(child.id),
    listSubmissions({ userId: child.id }),
    listQuizzes({ courseIds, forTutor: false, userId: child.id }),
    studentSessions(child.id),
    studentFees(child.id),
    masteryRows(courseIds, child.id),
    conversationsFor(user),
  ]);

  const today = localToday();
  const now = nowMs();
  const todo = homework.filter((h) => !h.done);
  const late = todo.filter((h) => h.due_on < today);
  const marks = subs.filter((s) => s.status === "released" && s.final_mark != null).slice(0, 8);
  const tried = quizzes.filter((q) => q.best_score != null && q.best_total);
  const past = sessions.filter((s) => !s.cancelled && Date.parse(s.starts_at) < now && s.attendance);
  const attended = past.filter((s) => s.attendance === "present" || s.attendance === "late").length;
  const nextClass = sessions.find((s) => !s.cancelled && Date.parse(s.starts_at) + s.duration_minutes * 60_000 >= now);
  const nextDue = fees
    .flatMap((f) => f.instalments.map((i) => ({ ...i, currency: f.currency, course_title: f.course_title })))
    .filter((i) => i.status === "due")
    .sort((a, b) => a.due_on.localeCompare(b.due_on))[0];
  const levels = MASTERY.map((m) => ({ ...m, n: mastery.filter((x) => x.level === m.id).length })).filter((m) => m.n > 0);
  const unread = convos.filter((c) => c.student_id === child.id).reduce((n, c) => n + c.unread, 0);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Family view" title={child.name} />
      <FreeYearNote joinedAt={joined} />

      {children.length > 1 && (
        <nav className="-mt-4 flex flex-wrap gap-2" aria-label="Children">
          {children.map((c) => (
            <Link
              key={c.id}
              href={`/parent?child=${c.id}`}
              aria-current={c.id === child.id ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${c.id === child.id ? "bg-brand-700 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`}
            >
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      {managesChild(user.id, child.id) && <StepsLink text={hasSteps(child.id) ? PARENT_STEPS.homeOpen(child.name) : PARENT_STEPS.homeStart(child.name)} href={`/parent/prof-lakaz?child=${child.id}`} />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon="flame" label="Study days this week" value={`${streak.weekDone} of ${streak.goal}`} note={streak.current > 1 ? `${streak.current}-day streak` : `${streak.last30} days in the last 30`} />
        <Stat icon="clipboard" label="Homework to do" value={String(todo.length)} note={late.length ? `${late.length} late` : "Nothing late"} warn={late.length > 0} />
        <Stat icon="video" label="Classes attended" value={past.length ? `${attended} of ${past.length}` : "–"} note={nextClass ? `Next: ${formatWhen(nextClass.starts_at)}` : "No class scheduled"} />
        <Stat
          icon="wallet"
          label="Fees"
          value={nextDue ? formatMoney(nextDue.amount_cents, nextDue.currency) : "Nothing due"}
          note={nextDue ? `${nextDue.overdue ? "Overdue since" : "Due"} ${nextDue.due_on}` : "All paid"}
          warn={Boolean(nextDue?.overdue)}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-8">
          <section>
            <SectionTitle title="Homework" />
            {homework.length === 0 ? (
              <p className="text-sm text-ink-500">No homework set yet.</p>
            ) : (
              <Card className="divide-y divide-ink-100 p-0">
                {[...todo, ...homework.filter((h) => h.done).slice(-5).reverse()].map((h) => {
                  const due = dueLabel(h.due_on, Boolean(h.done));
                  return (
                    <div key={h.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                      <div className="min-w-0 flex-1">
                        <p className={`font-medium ${h.done ? "text-ink-500 line-through" : ""}`}>{h.title}</p>
                        <p className="text-xs text-ink-500">{HOMEWORK_KINDS[h.kind].label} · {h.course_title}</p>
                      </div>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${due.cls}`}>{due.text}</span>
                    </div>
                  );
                })}
              </Card>
            )}
          </section>

          <section>
            <SectionTitle title="Marks from the tutor" />
            {marks.length === 0 && tried.length === 0 ? (
              <p className="text-sm text-ink-500">No marks yet. They appear here once the tutor has checked and released them.</p>
            ) : (
              <Card className="divide-y divide-ink-100 p-0">
                {marks.map((s) => (
                  <div key={`s${s.id}`} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 font-medium">{s.topic_title}</p>
                      <p className="line-clamp-1 text-xs text-ink-500">{s.mock_title ? `Mock exam: ${s.mock_title}` : s.prompt}</p>
                    </div>
                    <span className="font-semibold">{s.final_mark}/100</span>
                  </div>
                ))}
                {tried.slice(0, 6).map((q) => (
                  <div key={`q${q.id}`} className="flex items-center gap-3 px-5 py-3 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 font-medium">{q.title}</p>
                      <p className="text-xs text-ink-500">Quiz · best score</p>
                    </div>
                    <span className="font-semibold">{q.best_score}/{q.best_total}</span>
                  </div>
                ))}
              </Card>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Courses</p>
            {courses.length === 0 ? (
              <p className="mt-1 text-sm text-ink-500">Not in a course yet.</p>
            ) : (
              <ul className="mt-2 space-y-2 text-sm">
                {courses.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-2">
                    <span className="font-medium">{c.title}</span>
                    <Link href={`/parent/messages?child=${child.id}&course=${c.id}`} className="text-xs font-semibold text-brand-700 hover:underline">Write to tutor</Link>
                  </li>
                ))}
              </ul>
            )}
            {unread > 0 && (
              <Link href="/parent/messages" className="mt-3 block rounded-lg bg-sun-100 px-3 py-2 text-sm font-semibold text-sun-700">
                {unread} new {unread === 1 ? "message" : "messages"} from the tutor
              </Link>
            )}
          </Card>

          {levels.length > 0 && (
            <Card>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Topics</p>
              <ul className="mt-2 space-y-1.5 text-sm">
                {levels.map((m) => (
                  <li key={m.id} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${m.dot}`} />
                    <span className="flex-1">{m.label}</span>
                    <span className="font-semibold">{m.n}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card>
            <p className="text-sm text-ink-500">{FAMILY_TEXT.weeklySummaryNote}</p>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, note, warn = false }: { icon: string; label: string; value: string; note: string; warn?: boolean }) {
  return (
    <Card className={warn ? "border-sun-200 bg-sun-50" : ""}>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-400"><Icon name={icon} className="h-4 w-4" />{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
      <p className={`text-xs ${warn ? "font-semibold text-sun-700" : "text-ink-500"}`}>{note}</p>
    </Card>
  );
}

function StepsLink({ text, href, title = PARENT_STEPS.title, icon = "target" }: { text: string; href: string; title?: string; icon?: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 rounded-xl border border-brand-200 bg-brand-50 p-5 hover:bg-brand-100">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white"><Icon name={icon} className="h-5 w-5" /></span>
      <span className="min-w-0 flex-1"><span className="block font-semibold">{title}</span><span className="text-sm text-ink-600">{text}</span></span>
      <Icon name="arrow" className="h-5 w-5 text-brand-700" />
    </Link>
  );
}
