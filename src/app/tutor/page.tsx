import Link from "next/link";
import { Card, PageTitle, StatusBadge } from "@/components/ui";
import { aiSpendThisMonth, listSubmissions, studentCount, tutorStats } from "@/lib/data";

export default async function TutorHome() {
  const [subs, stats, students, spend] = await Promise.all([listSubmissions(), tutorStats(), studentCount(), aiSpendThisMonth()]);
  const open = subs.filter((s) => s.status !== "released");
  const done = subs.filter((s) => s.status === "released");
  const avgMin = stats.avg_seconds ? (stats.avg_seconds / 60).toFixed(1) : "–";
  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Tutor" title="Marking queue" />
      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <Stat label="Students signed up" value={String(students)} />
        <Stat label="Waiting for you" value={String(open.length)} />
        <Stat label="Average minutes per script" value={avgMin} />
        <Stat label="Released with no edits to AI draft" value={stats.released ? `${stats.unedited ?? 0} of ${stats.released}` : "–"} />
        <Stat label={`AI cost this month (est., ${spend.calls} calls)`} value={`US$${spend.usd.toFixed(2)}`} />
      </div>
      <Queue title="To review" rows={open} empty="Nothing waiting. New student answers appear here." />
      <Queue title="Released" rows={done} empty="No feedback released yet." />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm text-stone-500">{label}</p>
    </Card>
  );
}

function Queue({ title, rows, empty }: { title: string; rows: Awaited<ReturnType<typeof listSubmissions>>; empty: string }) {
  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-sm text-stone-500">{empty}</p>
      ) : (
        <Card className="divide-y divide-stone-100 p-0">
          {rows.map((s) => (
            <Link key={s.id} href={`/tutor/submissions/${s.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
              <span className="w-32 shrink-0 text-sm font-medium">{s.student_name}</span>
              <span className="line-clamp-1 flex-1 text-sm text-stone-600">{s.prompt}</span>
              {s.mock_title && <span className="shrink-0 rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-800">Mock: {s.mock_title}</span>}
              <StatusBadge status={s.status} />
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
