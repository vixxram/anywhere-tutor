import Link from "next/link";
import { BOOK_TEXT } from "@/content/booking";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { studentClassrooms, studentSessions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { formatWhen, nowMs } from "@/lib/time";
import { calendarToken } from "@/lib/calendar";
import { appUrl } from "@/lib/url";
import { CalendarCard } from "@/components/calendar-card";

export const metadata = { title: "Classes" };

const MARK: Record<string, { label: string; cls: string }> = {
  present: { label: "Present", cls: "bg-emerald-100 text-emerald-800" },
  late: { label: "Late", cls: "bg-amber-100 text-amber-800" },
  absent: { label: "Absent", cls: "bg-red-100 text-red-800" },
  excused: { label: "Excused", cls: "bg-slate-100 text-slate-700" },
};

export default async function StudentClasses() {
  const user = await requireUser("student");
  const [sessions, rooms] = await Promise.all([studentSessions(user.id), studentClassrooms(user.id)]);
  const now = nowMs();
  const isLive = (s: (typeof sessions)[number]) => !s.cancelled && now >= Date.parse(s.starts_at) - 15 * 60_000 && now <= Date.parse(s.starts_at) + s.duration_minutes * 60_000;
  const upcoming = sessions.filter((s) => Date.parse(s.starts_at) + s.duration_minutes * 60_000 >= now);
  const past = sessions.filter((s) => Date.parse(s.starts_at) + s.duration_minutes * 60_000 < now && !s.cancelled).reverse();
  const marked = past.filter((s) => s.attendance);
  const attended = marked.filter((s) => s.attendance === "present" || s.attendance === "late").length;

  return (
    <div className="space-y-8">
      <PageTitle title="Your classes" actions={<Link href="/student/book" className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold">{BOOK_TEXT.title}</Link>} />
      {rooms.length > 0 && <CalendarCard feedUrl={`${await appUrl()}/api/calendar/${calendarToken(user.id)}.ics`} />}
      {rooms.length === 0 && <p className="text-sm text-slate-600">You are not in a classroom yet. Your tutor will add you, or give you a classroom code.</p>}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Coming up</h2>
        {upcoming.length === 0 ? (
          <p className="text-sm text-slate-500">No classes scheduled yet.</p>
        ) : (
          <Card className="divide-y divide-slate-100 p-0">
            {upcoming.map((s) => (
              <div key={s.id} className={`flex flex-wrap items-center gap-3 px-5 py-3 ${isLive(s) ? "bg-emerald-50" : ""}`}>
                <div className="flex-1 text-sm">
                  <p className={`font-medium ${s.cancelled ? "text-slate-400 line-through" : ""}`}>{formatWhen(s.starts_at)}</p>
                  <p className="text-slate-600">{s.classroom_name}{s.title && ` · ${s.title}`} · {s.duration_minutes} min{s.cancelled ? " · cancelled" : ""}</p>
                </div>
                {isLive(s) && (
                  <a href={`/student/classes/join/${s.id}`} target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-emerald-700">Join now</a>
                )}
              </div>
            ))}
          </Card>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Your attendance</h2>
        {marked.length > 0 && (
          <p className="text-sm">You attended <strong>{attended} of {marked.length}</strong> classes ({Math.round((attended / marked.length) * 100)}%).</p>
        )}
        {past.length === 0 ? (
          <p className="text-sm text-slate-500">No past classes yet.</p>
        ) : (
          <Card className="divide-y divide-slate-100 p-0">
            {past.map((s, i) => (
              <div key={s.id} className="px-5 py-2 text-sm">
                <div className="flex items-center gap-3">
                  <span className="flex-1">{formatWhen(s.starts_at)}{s.title && <span className="text-slate-500"> · {s.title}</span>}</span>
                  {s.attendance ? <span className={`rounded-full px-2 py-0.5 text-xs ${MARK[s.attendance].cls}`}>{MARK[s.attendance].label}</span> : <span className="text-xs text-slate-400">Not marked</span>}
                </div>
                {s.recap && (
                  <details className="mt-1" open={i === 0}>
                    <summary className="cursor-pointer text-xs font-semibold text-brand-700">Class notes</summary>
                    <div className="mt-2 rounded-lg bg-ink-50 p-3"><Markdown>{s.recap}</Markdown></div>
                  </details>
                )}
              </div>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}
