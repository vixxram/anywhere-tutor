import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SPEAK_LANGS, SPEAK_TEXT as T } from "@/content/speaking";
import { clockText } from "@/content/videos";
import { requireUser } from "@/lib/auth";
import { speakingTasks } from "@/lib/speaking";

export const metadata = { title: T.title };

export default async function StudentSpeaking() {
  const tasks = await speakingTasks(await requireUser("student"));
  return (
    <div className="max-w-3xl space-y-6">
      <PageTitle title={T.title} />
      <p className="-mt-4 text-sm text-ink-600">{tasks.length ? T.intro : T.none}</p>
      {tasks.length > 0 && (
        <Card className="divide-y divide-ink-100 p-0">
          {tasks.map((t) => (
            <Link key={t.id} href={`/student/speaking/${t.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-ink-50">
              <span aria-hidden className="text-2xl">🎙️</span>
              <span className="min-w-0 flex-1"><span className="block font-semibold">{t.title}</span><span className="line-clamp-1 text-sm text-ink-600">{SPEAK_LANGS[t.language]} · up to {clockText(t.speak_seconds)} · {t.course_title}</span></span>
              {t.sent > 0 && <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs text-emerald-800">✓ {t.sent}</span>}
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
