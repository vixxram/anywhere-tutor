import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { listAttempts, masteryRows, studentProgress, studyStreak } from "@/lib/data";
import { ActivityGrid, MasteryBadge, MasteryLegend } from "@/components/streak";
import { MASTERY, masteryHelp } from "@/content/learning";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";

// A topic with an average below this is shown as one to work on.
const WEAK_BELOW = 50;

export default async function StudentProgressPage() {
  const user = await requireUser("student");
  const courseIds = courseIdsFor(user);
  const [rows, attempts, mastery, streak] = await Promise.all([
    studentProgress(user.id, courseIds), listAttempts(user.id), masteryRows(courseIds, user.id), studyStreak(user.id),
  ]);
  const levelOf = new Map(mastery.map((m) => [m.topic_id, m.level]));
  const levelCounts = MASTERY.map((m) => ({ ...m, n: mastery.filter((x) => x.level === m.id).length }));
  const answered = rows.reduce((n, r) => n + r.answered, 0);
  const released = rows.reduce((n, r) => n + r.released, 0);
  const marked = rows.filter((r) => r.avg_mark != null);
  const overall = marked.length ? marked.reduce((n, r) => n + r.avg_mark! * r.released, 0) / marked.reduce((n, r) => n + r.released, 0) : null;
  const weak = marked.filter((r) => r.avg_mark! < WEAK_BELOW);
  const untouched = rows.filter((r) => r.answered === 0);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={user.name} title="Your progress" />
      <p className="-mt-4 max-w-3xl text-sm text-slate-600">Marks come from your tutor. Answers still being reviewed count as answered but have no mark yet.</p>
      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        <Stat label="Answers written" value={String(answered)} />
        <Stat label="Marked by your tutor" value={String(released)} />
        <Stat label="Average mark" value={overall == null ? "–" : `${Math.round(overall)}/100`} />
        <Stat label="Mock papers sat" value={String(attempts.filter((a) => a.submitted_at).length)} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">Mastery</h2>
          <p className="mt-1 text-xs text-ink-500">{masteryHelp("topic")}</p>
          {mastery.length > 0 && (
            <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-ink-100">
              {levelCounts.filter((m) => m.n > 0).map((m) => (
                <span key={m.id} className={m.dot} style={{ width: `${(m.n / mastery.length) * 100}%` }} title={`${m.label}: ${m.n}`} />
              ))}
            </div>
          )}
          <div className="mt-3"><MasteryLegend /></div>
        </Card>
        <Card>
          <h2 className="font-semibold">Study days</h2>
          <div className="mt-3"><ActivityGrid s={streak} /></div>
        </Card>
      </div>

      {(weak.length > 0 || untouched.length > 0) && (
        <Card className="border-amber-200 bg-amber-50">
          <h2 className="font-semibold">Where to focus</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {weak.map((r) => (
              <li key={r.topic_id}>
                <Link href={`/student/topics/${r.topic_id}`} className="underline">{r.title}</Link>: average {Math.round(r.avg_mark!)}/100. Re-read the feedback and try another question.
              </li>
            ))}
            {untouched.map((r) => (
              <li key={r.topic_id}>
                <Link href={`/student/topics/${r.topic_id}`} className="underline">{r.title}</Link>: no answers yet.
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-2">Topic</th>
              <th className="px-3 py-2">Level</th>
              <th className="px-3 py-2">Answered</th>
              <th className="px-3 py-2">Marked</th>
              <th className="px-3 py-2">Average</th>
              <th className="px-3 py-2">Last answer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.topic_id}>
                <td className="px-5 py-2"><Link href={`/student/topics/${r.topic_id}`} className="hover:underline">{r.title}</Link></td>
                <td className="px-3 py-2"><MasteryBadge level={levelOf.get(r.topic_id) ?? "not_started"} /></td>
                <td className="px-3 py-2">{r.answered}</td>
                <td className="px-3 py-2">{r.released}</td>
                <td className={`px-3 py-2 ${r.avg_mark != null && r.avg_mark < WEAK_BELOW ? "font-medium text-amber-800" : ""}`}>{r.avg_mark == null ? "–" : Math.round(r.avg_mark)}</td>
                <td className="px-3 py-2 text-slate-500">{r.last_answer ? r.last_answer.slice(0, 10) : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
}
