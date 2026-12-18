import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { listMyNotes } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "My notes" };

export default async function MyNotes() {
  const user = await requireUser("student");
  const notes = await listMyNotes(user.id, courseIdsFor(user));
  return (
    <div className="space-y-6">
      <PageTitle title="My notes" />
      <p className="-mt-4 max-w-2xl text-sm text-ink-600">Your own notes from each topic page, in one place. Only you can see them.</p>
      {notes.length === 0 ? (
        <p className="text-sm text-ink-500">No notes yet. Open a topic and write in “My notes”.</p>
      ) : (
        notes.map((n) => (
          <Card key={n.topic_id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <Link href={`/student/topics/${n.topic_id}#my-notes`} className="font-semibold hover:underline">{n.topic_title}</Link>
              <span className="text-xs text-ink-400">{n.course_title} · {formatWhen(`${n.updated_at.replace(" ", "T")}Z`)}</span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm text-ink-700">{n.body}</p>
          </Card>
        ))
      )}
    </div>
  );
}
