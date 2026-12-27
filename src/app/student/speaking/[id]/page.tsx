import { notFound } from "next/navigation";
import { deleteMyRecording } from "@/app/speaking-actions";
import { ScoreCard } from "@/components/speaking/score";
import { SpeakRecorder } from "@/components/speaking/recorder";
import { SpeechStats } from "@/components/speaking/stats";
import { DeleteButton } from "@/components/submit-button";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { SPEAK_TEXT as T } from "@/content/speaking";
import { requireUser } from "@/lib/auth";
import { myAttempts, scoresOf, speakingTask } from "@/lib/speaking";

export const metadata = { title: T.title };

export default async function SpeakPage({ params }: PageProps<"/student/speaking/[id]">) {
  const user = await requireUser("student");
  const task = await speakingTask(user, Number((await params).id));
  if (!task) notFound();
  const past = myAttempts(user.id, task.id);
  return (
    <div className="max-w-3xl space-y-6">
      <PageTitle title={task.title} back={{ href: "/student/speaking", label: T.title }} />
      <Card><p lang={task.language.slice(0, 2)} className="whitespace-pre-wrap text-lg leading-relaxed">{task.prompt}</p>{task.tips && <p className="mt-3 text-sm text-ink-600"><strong>{T.tips}:</strong> {task.tips}</p>}</Card>
      <SpeakRecorder task={{ id: task.id, language: task.language, prep_seconds: task.prep_seconds, speak_seconds: task.speak_seconds }} />
      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.attempts}</h2>
          {past.map((a) => {
            const scores = a.status === "released" ? scoresOf(a) : null;
            return (
              <Card key={a.id} className="space-y-3">
                <div className="flex items-center justify-between gap-3 text-sm"><span className="font-medium">{a.created_at.slice(0, 10)}</span>{!scores && <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs">{T.waiting}</span>}<form action={deleteMyRecording}><input type="hidden" name="id" value={a.id} /><DeleteButton ask={T.removeAsk}>{T.remove}</DeleteButton></form></div>
                {a.stored_path ? <audio src={`/api/speaking/${a.id}`} controls preload="none" className="w-full" /> : <p className="text-sm text-ink-500">{T.gone}</p>}
                {scores ? <><ScoreCard scores={scores} /><div><h3 className="font-semibold">{T.feedback}</h3><Markdown>{a.feedback ?? ""}</Markdown></div></> : a.transcript && <SpeechStats text={a.transcript} seconds={a.seconds} max={task.speak_seconds} language={task.language} />}
              </Card>
            );
          })}
          <p className="text-xs text-ink-500">{T.kept}</p>
        </section>
      )}
    </div>
  );
}
