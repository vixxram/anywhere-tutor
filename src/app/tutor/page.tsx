import Link from "next/link";
import { Card, PageTitle, SectionTitle, StatusBadge } from "@/components/ui";
import { Icon } from "@/components/icons";
import { formatWhen, nowMs } from "@/lib/time";
import { TIME_ZONE } from "@/content/brand";
import { listCourses, listSubmissions, scansAwaitingFeedback, studentCount, tutorStats, tutorUpcomingSessions, unreadMessageCount } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canSeeVisFrench, courseIdsFor } from "@/lib/scope";
import { bookingsOf, isComing } from "@/lib/bookings";
import { VisFrenchLink } from "@/components/vis-french";
import { courseType } from "@/content/course-types";

export default async function TutorHome() {
  const user = await requireUser("tutor");
  const courseIds = courseIdsFor(user);
  const [subs, stats, learners, courses, upcoming, scansWaiting, unread] = await Promise.all([
    listSubmissions({ courseIds }),
    tutorStats(courseIds),
    studentCount(courseIds),
    listCourses(courseIds),
    tutorUpcomingSessions(courseIds),
    scansAwaitingFeedback(courseIds),
    unreadMessageCount(user, courseIds),
  ]);
  const lessons = (await bookingsOf({ tutorId: user.id })).filter((b) => isComing(b) && (b.status === "requested" || Date.parse(b.starts_at) < nowMs() + 864e5));
  const open = subs.filter((s) => s.status !== "released");
  const done = subs.filter((s) => s.status === "released").slice(0, 20);
  const avgMin = stats.avg_seconds ? (stats.avg_seconds / 60).toFixed(1) : "–";
  const multi = courses.length > 1;

  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow={`${new Date(nowMs()).toLocaleDateString("en-GB", { timeZone: TIME_ZONE, weekday: "long", day: "numeric", month: "long" })} · Welcome, ${user.name}`}
        title="Today"
        actions={
          <>
            <Link href="/tutor/topics" className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">Content</Link>
            <Link href="/tutor/classrooms" className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">Classrooms</Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon="inbox" label="Answers waiting for you" value={String(open.length)} highlight={open.length > 0} />
        <Stat icon="users" label="Learners in your courses" value={String(learners)} />
        <Stat icon="clock" label="Average minutes per script" value={avgMin} />
        <Stat icon="check" label="Drafts released without edits" value={stats.released ? `${stats.unedited ?? 0} of ${stats.released}` : "–"} />
      </div>

      {canSeeVisFrench(user) && <VisFrenchLink />}

      {lessons.length > 0 && (
        <Link href="/tutor/bookings" className="flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50 px-5 py-3 text-sm hover:bg-brand-100">
          <Icon name="calendar" className="h-5 w-5 text-brand-700" />
          <span className="flex-1 font-medium">{lessons.map((b) => `${formatWhen(b.starts_at)} ${b.learner ?? b.guest_name ?? ""}${b.status === "requested" ? " (trial, to answer)" : ""}`).slice(0, 3).join(" · ")}</span>
          <span className="font-semibold text-brand-700">Open →</span>
        </Link>
      )}

      {scansWaiting > 0 && (
        <Link href="/tutor/scans" className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-5 py-3 text-sm hover:bg-sun-100">
          <Icon name="camera" className="h-5 w-5 text-sun-700" />
          <span className="flex-1 font-medium">{scansWaiting} scanned {scansWaiting === 1 ? "piece of work is" : "pieces of work are"} waiting for your feedback</span>
          <span className="font-semibold text-brand-700">Open →</span>
        </Link>
      )}

      {unread > 0 && (
        <Link href="/tutor/messages" className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-5 py-3 text-sm font-semibold text-sun-700 hover:bg-sun-100">
          <Icon name="chat" className="h-5 w-5" />
          {unread === 1 ? "1 new message from a learner or parent" : `${unread} new messages from learners and parents`}
          <span className="ml-auto">Read ›</span>
        </Link>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Queue title="To review" count={open.length} rows={open} empty="Nothing waiting. New answers appear here with a first marking ready." showCourse={multi} />

        <Card className="self-start p-0">
          <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3.5">
            <h2 className="font-semibold">Upcoming classes</h2>
            <Link href="/tutor/classrooms" className="text-sm font-semibold text-brand-700 hover:underline">All →</Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="px-5 py-4 text-sm text-ink-500">No class scheduled. Add class times on a classroom.</p>
          ) : (
            <ul className="divide-y divide-ink-100">
              {upcoming.map((s) => (
                <li key={s.id}>
                  <Link href={`/tutor/sessions/${s.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-50">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name="calendar" className="h-4 w-4" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{s.title || s.classroom_name}</span>
                      <span className="block truncate text-xs text-ink-500">{formatWhen(s.starts_at)} · {s.classroom_name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <section>
        <SectionTitle title="Your courses" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => {
            const ct = courseType(c.course_type);
            const waiting = open.filter((s) => s.course_id === c.id).length;
            return (
              <Card key={c.id} className="flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{ct.name}</p>
                <h3 className="mt-1 font-semibold">{c.title}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-lg bg-ink-50 px-3 py-2"><dt className="text-xs text-ink-500">Waiting</dt><dd className={`font-semibold ${waiting ? "text-sun-700" : ""}`}>{waiting}</dd></div>
                  <div className="rounded-lg bg-ink-50 px-3 py-2"><dt className="text-xs text-ink-500">Join code</dt><dd className="truncate font-mono text-xs font-semibold leading-5">{c.signup_code ?? "set by the owner"}</dd></div>
                </dl>
                <div className="mt-auto flex flex-wrap gap-4 pt-4 text-sm font-semibold">
                  <Link href={`/tutor/topics?course=${c.id}`} className="text-brand-700 hover:underline">Content</Link>
                  <Link href={`/tutor/mocks?course=${c.id}`} className="text-brand-700 hover:underline">Mock exams</Link>
                  <Link href={`/tutor/fees?course=${c.id}`} className="text-brand-700 hover:underline">Fees</Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <Queue title="Recently released" rows={done} empty="No feedback released yet." showCourse={multi} />
    </div>
  );
}

function Stat({ icon, label, value, highlight = false }: { icon: string; label: string; value: string; highlight?: boolean }) {
  return (
    <Card className={highlight ? "border-sun-200 bg-sun-50" : ""}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-ink-500">{label}</p>
        <Icon name={icon} className={`h-4 w-4 ${highlight ? "text-sun-600" : "text-ink-300"}`} />
      </div>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </Card>
  );
}

function Queue({ title, count, rows, empty, showCourse }: { title: string; count?: number; rows: Awaited<ReturnType<typeof listSubmissions>>; empty: string; showCourse: boolean }) {
  return (
    <Card className="min-w-0 self-start p-0">
      <div className="flex items-center gap-2 border-b border-ink-100 px-5 py-3.5">
        <h2 className="font-semibold">{title}</h2>
        {count ? <span className="rounded-full bg-sun-100 px-2 py-0.5 text-xs font-semibold text-sun-700">{count}</span> : null}
      </div>
      {rows.length === 0 ? (
        <p className="px-5 py-4 text-sm text-ink-500">{empty}</p>
      ) : (
        <div className="divide-y divide-ink-100">
          {rows.map((s) => (
            <Link key={s.id} href={`/tutor/submissions/${s.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 hover:bg-ink-50">
              <span className="w-36 shrink-0 truncate text-sm font-medium">{s.student_name}</span>
              <span className="line-clamp-1 min-w-0 flex-1 text-sm text-ink-500">{s.prompt}</span>
              {showCourse && <span className="shrink-0 text-xs text-ink-400">{s.course_title}</span>}
              {s.mock_title && <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-800">Mock: {s.mock_title}</span>}
              <StatusBadge status={s.status} />
            </Link>
          ))}
        </div>
      )}
    </Card>
  );
}
