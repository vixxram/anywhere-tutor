import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ActionButton, ActionForm, ActionLink } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle, ProgressBar } from "@/components/ui";
import { VideoPlayer } from "@/components/videos/player";
import { VIDEO_TEXT as T } from "@/content/videos";
import { removeVideo, saveVideo, setVideoStatus } from "@/app/video-actions";
import { requireUser } from "@/lib/auth";
import { listQuizzes, listTopics } from "@/lib/data";
import { canEditVideo, getVideo, watchers } from "@/lib/videos";

export const metadata = { title: T.title };

export default async function TutorVideo({ params }: PageProps<"/tutor/videos/[id]">) {
  const user = await requireUser("tutor");
  await connection();
  const id = Number((await params).id);
  const v = Number.isInteger(id) ? getVideo(id) : undefined;
  if (!v || !canEditVideo(user, v)) notFound();
  const [topics, quizzes] = v.course_id ? await Promise.all([listTopics({ forTutor: true, courseIds: [v.course_id] }), listQuizzes({ courseIds: [v.course_id], forTutor: true })]) : [[], []];
  const people = watchers(v);
  const on = v.status === "published";
  return (
    <div className="space-y-6">
      <PageTitle back={{ href: v.course_id ? `/tutor/videos?course=${v.course_id}` : "/tutor/videos?shared=1", label: T.title }} title={v.title}
        actions={<form action={setVideoStatus}><input type="hidden" name="video_id" value={id} /><input type="hidden" name="status" value={on ? "draft" : "published"} /><SubmitButton pending="Saving..." variant={on ? "secondary" : "primary"}>{on ? T.unshare : T.share}</SubmitButton></form>} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="space-y-6">
          <VideoPlayer id={id} source={v.source} src={v.source === "file" ? "" : v.ref} title={v.title} track={false} />
          <Card>
            <ActionForm action={saveVideo} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="video_id" value={id} />
              <label className="text-sm font-medium sm:col-span-2">{T.name}<input name="title" required maxLength={200} defaultValue={v.title} className={FIELD} /></label>
              {v.course_id && (
                <>
                  <label className="text-sm font-medium">{T.topic}<select name="topic_id" defaultValue={v.topic_id ?? ""} className={FIELD}><option value="">{T.noTopic}</option>{topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
                  <label className="text-sm font-medium">{T.quiz}<select name="quiz_id" defaultValue={v.quiz_id ?? ""} className={FIELD}><option value="">{T.noQuiz}</option>{quizzes.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
                </>
              )}
              <label className="text-sm font-medium sm:col-span-2">{T.description}<textarea name="description" rows={2} maxLength={2000} defaultValue={v.description} className={FIELD} /></label>
              <div><ActionButton variant="secondary">Save changes</ActionButton></div>
            </ActionForm>
          </Card>
          <ActionForm action={removeVideo} confirm={T.removeAsk}><input type="hidden" name="video_id" value={id} /><ActionLink danger>{T.remove}</ActionLink></ActionForm>
        </div>
        <Card className="h-fit">
          <h2 className="font-semibold">{T.whoWatched}</h2>
          {people.length === 0 && <p className="mt-2 text-sm text-ink-500">{T.notWatched}</p>}
          <ul className="mt-3 space-y-3 text-sm">
            {people.map((p) => <li key={p.id}><p className="flex justify-between gap-3"><span className="font-medium">{p.name}</span><span className={p.done_at ? "font-semibold text-emerald-700" : "text-ink-500"}>{p.done_at ? `✓ ${T.watched}` : p.percent ? T.percent(p.percent) : T.notWatched}</span></p><ProgressBar value={p.done_at ? 100 : p.percent} className="mt-1" /></li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}
