import Link from "next/link";
import { Card, PageTitle, StatusBadge } from "@/components/ui";
import { listSubmissions, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";

export default async function StudentHome() {
  const user = await requireUser("student");
  const [topics, subs] = await Promise.all([listTopics({ forTutor: false }), listSubmissions({ userId: user.id })]);
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Welcome, ${user.name}`} title="Your course" />
      <div className="space-y-3">
        {topics.map((t) => (
          <Link key={t.id} href={`/student/topics/${t.id}`} className="block">
            <Card className="hover:border-indigo-300">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{t.course}</p>
              <h2 className="mt-1 text-lg font-semibold">{t.title}</h2>
              <p className="mt-1 text-sm text-stone-600">{t.summary}</p>
            </Card>
          </Link>
        ))}
      </div>
      <div>
        <h2 className="mb-3 text-lg font-semibold">Your answers</h2>
        {subs.length === 0 ? (
          <p className="text-sm text-stone-500">No answers yet. Pick a practice question in a topic.</p>
        ) : (
          <Card className="divide-y divide-stone-100 p-0">
            {subs.map((s) => (
              <Link key={s.id} href={`/student/submissions/${s.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
                <span className="line-clamp-1 flex-1 text-sm">{s.prompt}</span>
                <StatusBadge status={s.status} studentView />
              </Link>
            ))}
          </Card>
        )}
      </div>
    </div>
  );
}
