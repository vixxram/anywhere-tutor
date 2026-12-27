import { notFound } from "next/navigation";
import { connection } from "next/server";
import { draftSpeaking, releaseSpeaking } from "@/app/speaking-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { Refresh } from "@/components/refresh";
import { SpeechStats } from "@/components/speaking/stats";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle } from "@/components/ui";
import { CRITERIA, SPEAK_TEXT, TUTOR_SPEAK as T, type SpeakScores } from "@/content/speaking";
import { aiConfigured } from "@/lib/ai";
import { requireUser } from "@/lib/auth";
import { getAttempt, scoresOf, speakingTask, type SpeakReview } from "@/lib/speaking";
import { nowMs } from "@/lib/time";

export const metadata = { title: T.title };

export default async function MarkSpeaking({ params }: PageProps<"/tutor/speaking/[id]">) {
  const user = await requireUser("tutor");
  await connection();
  const a = getAttempt(user, Number((await params).id));
  const task = a && (await speakingTask(user, a.task_id));
  if (!a || !task) notFound();
  const draft = a.review ? (JSON.parse(a.review) as SpeakReview) : null;
  const scores: Partial<SpeakScores> = scoresOf(a) ?? draft ?? {};
  const fresh = nowMs() - Date.parse(`${a.created_at.replace(" ", "T")}Z`) < 90_000;
  const drafting = !draft && !a.review_error && a.status === "sent" && Boolean(a.transcript) && aiConfigured() && fresh;
  return (
    <div className="max-w-3xl space-y-6">
      <PageTitle eyebrow={a.created_at.slice(0, 10)} title={`${a.name}: ${task.title}`} back={{ href: "/tutor/speaking", label: T.title }} />
      <Card className="space-y-4">
        <p className="whitespace-pre-wrap text-sm">{task.prompt}</p>
        {a.stored_path ? <audio src={`/api/speaking/${a.id}`} controls className="w-full" /> : <p className="text-sm text-ink-500">{SPEAK_TEXT.gone}</p>}
        <SpeechStats text={a.transcript} seconds={a.seconds} max={task.speak_seconds} language={task.language} />
        {a.transcript && <details className="text-sm"><summary className="cursor-pointer font-medium">{T.transcript}</summary><p lang={task.language.slice(0, 2)} className="mt-1">{a.transcript}</p></details>}
      </Card>
      {drafting ? <p className="text-sm text-ink-600"><Refresh seconds={4} />{T.drafting}</p> : !draft && a.status === "sent" && (a.transcript ? <form action={draftSpeaking} className="flex items-center gap-3 text-sm"><input type="hidden" name="id" value={a.id} /><SubmitButton pending="Preparing...">{T.prepareDraft}</SubmitButton>{a.review_error}</form> : <p className="text-sm text-ink-600">{T.noTranscript}</p>)}
      <Card>
        <ActionForm key={a.review?.length ?? 0} action={releaseSpeaking} className="space-y-4 text-sm">
          <input type="hidden" name="id" value={a.id} />
          {draft && a.status === "sent" && <p className="rounded-lg bg-sun-50 px-3 py-2 text-sun-700">{T.draft}</p>}
          {CRITERIA.map((c) => (
            <label key={c.id} className="flex flex-wrap items-center justify-between gap-2"><span><span className="font-semibold">{c.label}</span> <span className="text-ink-600">{c.help}</span></span>
              <select name={c.id} required defaultValue={scores[c.id] ?? ""} className="rounded-lg border border-ink-200 p-2 text-base"><option value="">Score</option>{Array.from({ length: 11 }, (_, i) => i / 2).map((n) => <option key={n} value={n}>{n} / 5</option>)}</select>
            </label>
          ))}
          <label className="block font-semibold">{T.feedback}<textarea name="feedback" required rows={12} maxLength={20000} defaultValue={a.feedback ?? draft?.feedback ?? ""} className={FIELD} /></label>
          <ActionButton pending="Sending...">{T.release}</ActionButton>
        </ActionForm>
      </Card>
    </div>
  );
}
