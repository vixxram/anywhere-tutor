import Link from "next/link";
import { Card, PageTitle, StatusBadge } from "@/components/ui";
import { listCourses, listSubmissions, studentCount, tutorStats } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { courseType } from "@/content/course-types";

export default async function TutorHome() {
  const user = await requireUser("tutor");
  const courseIds = courseIdsFor(user);
  const [subs, stats, learners, courses] = await Promise.all([
    listSubmissions({ courseIds }),
    tutorStats(courseIds),
    studentCount(courseIds),
    listCourses(courseIds),
  ]);
  const open = subs.filter((s) => s.status !== "released");
  const done = subs.filter((s) => s.status === "released").slice(0, 20);
  const avgMin = stats.avg_seconds ? (stats.avg_seconds / 60).toFixed(1) : "–";
  const multi = courses.length > 1;

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Welcome, ${user.name}`} title="Today" />
      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        <Stat label="Answers waiting for you" value={String(open.length)} highlight={open.length > 0} />
        <Stat label="Learners in your courses" value={String(learners)} />
        <Stat label="Average minutes per script" value={avgMin} />
        <Stat label="Drafts released without edits" value={stats.released ? `${stats.unedited ?? 0} of ${stats.released}` : "–"} />
      </div>

      <Queue title="To review" rows={open} empty="Nothing waiting. New answers appear here with a first marking ready." showCourse={multi} />

      <section>
        <h2 className="mb-3 text-lg font-semibold">Your courses</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {courses.map((c) => {
            const ct = courseType(c.course_type);
            const waiting = open.filter((s) => s.course_id === c.id).length;
            return (
              <Card key={c.id}>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{ct.name}</p>
                <h3 className="mt-1 font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-600">
                  {waiting} waiting · join code <span className="font-mono">{c.signup_code ?? "(set by the owner)"}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  <Link href={`/tutor/topics?course=${c.id}`} className="text-indigo-700 underline">Content</Link>
                  <Link href={`/tutor/mocks?course=${c.id}`} className="text-indigo-700 underline">Mock exams</Link>
                  <Link href={`/tutor/fees?course=${c.id}`} className="text-indigo-700 underline">Fees</Link>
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

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <Card className={highlight ? "border-amber-300 bg-amber-50" : ""}>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
}

function Queue({ title, rows, empty, showCourse }: { title: string; rows: Awaited<ReturnType<typeof listSubmissions>>; empty: string; showCourse: boolean }) {
  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-500">{empty}</p>
      ) : (
        <Card className="divide-y divide-slate-100 p-0">
          {rows.map((s) => (
            <Link key={s.id} href={`/tutor/submissions/${s.id}`} className="flex flex-wrap items-center gap-4 px-5 py-3 hover:bg-slate-50">
              <span className="w-36 shrink-0 text-sm font-medium">{s.student_name}</span>
              <span className="line-clamp-1 flex-1 text-sm text-slate-600">{s.prompt}</span>
              {showCourse && <span className="shrink-0 text-xs text-slate-500">{s.course_title}</span>}
              {s.mock_title && <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-800">Mock: {s.mock_title}</span>}
              <StatusBadge status={s.status} />
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
