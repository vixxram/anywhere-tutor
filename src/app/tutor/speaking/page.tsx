import Link from "next/link";
import { addReadyTasks, changeSpeakingTask, saveSpeakingTask } from "@/app/speaking-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { DeleteButton } from "@/components/submit-button";
import { Card, PageTitle } from "@/components/ui";
import { READY_SETS, SPEAK_LANGS, TUTOR_SPEAK as T } from "@/content/speaking";
import { clockText } from "@/content/videos";
import { requireUser } from "@/lib/auth";
import { listCourses } from "@/lib/data";
import { courseIdsFor } from "@/lib/scope";
import { attemptsWaiting, speakingTasks, type SpeakingTask } from "@/lib/speaking";

export const metadata = { title: T.title };

function Fields({ t }: { t?: SpeakingTask }) {
  return (
    <>
      <label className="font-medium sm:col-span-2">Title<input name="title" required maxLength={200} defaultValue={t?.title} className={FIELD} /></label>
      <label className="font-medium sm:col-span-2">{T.prompt}<textarea name="prompt" required rows={4} maxLength={4000} defaultValue={t?.prompt} className={FIELD} /></label>
      <label className="font-medium sm:col-span-2">{T.tips}<input name="tips" maxLength={1000} defaultValue={t?.tips} className={FIELD} /></label>
      <label className="font-medium">{T.lang}<select name="language" defaultValue={t?.language ?? "en-GB"} className={FIELD}>{Object.entries(SPEAK_LANGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <div className="grid grid-cols-2 gap-3"><label className="font-medium">{T.prep}<input name="prep" type="number" min={0} max={600} defaultValue={t?.prep_seconds ?? 60} className={FIELD} /></label><label className="font-medium">{T.speak}<input name="speak" type="number" min={15} max={900} defaultValue={t?.speak_seconds ?? 120} className={FIELD} /></label></div>
    </>
  );
}

export default async function TutorSpeaking({ searchParams }: PageProps<"/tutor/speaking">) {
  const user = await requireUser("tutor");
  const [tasks, waiting, courses, q] = await Promise.all([speakingTasks(user), attemptsWaiting(user), listCourses(courseIdsFor(user)), searchParams]);
  const course = <label className="font-medium">Course<select name="course_id" required className={FIELD}>{courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select></label>;
  return (
    <div className="space-y-8">
      <PageTitle title={T.title} />
      <p className="-mt-4 text-sm text-ink-600">{T.intro}</p>
      {q.sent && <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{T.released}</p>}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{T.toMark}</h2>
        {waiting.length === 0 ? <p className="text-sm text-ink-500">{T.nothing}</p> : <Card className="divide-y divide-ink-100 p-0">{waiting.map((a) => <Link key={a.id} href={`/tutor/speaking/${a.id}`} className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50"><span className="flex-1"><strong>{a.name}</strong> · {a.title}</span><span className="tabular-nums text-ink-600">{clockText(a.seconds)}</span><span className="font-semibold text-brand-700">Listen →</span></Link>)}</Card>}
      </section>
      {tasks.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.tasks}</h2>
          <Card className="divide-y divide-ink-100 p-0">
            {tasks.map((t) => (
              <details key={t.id} className="px-5 py-3 text-sm">
                <summary className="cursor-pointer"><strong>{t.title}</strong> <span className="text-ink-600">· {SPEAK_LANGS[t.language]} · {t.course_title} · {t.sent} sent{t.status === "draft" ? " · hidden" : ""}</span></summary>
                <ActionForm key={`${t.title}${t.prompt.length}`} action={saveSpeakingTask} className="mt-3 grid gap-3 sm:grid-cols-2"><input type="hidden" name="id" value={t.id} /><Fields t={t} /><div><ActionButton>Save</ActionButton></div></ActionForm>
                <form action={changeSpeakingTask} className="mt-3 flex gap-4"><input type="hidden" name="id" value={t.id} /><button name="do" value="toggle" className="font-semibold text-brand-700 underline">{t.status === "published" ? T.hide : T.show}</button></form>
                <form action={changeSpeakingTask} className="mt-2"><input type="hidden" name="id" value={t.id} /><input type="hidden" name="do" value="delete" /><DeleteButton ask={T.removeAsk}>{T.remove}</DeleteButton></form>
              </details>
            ))}
          </Card>
        </section>
      )}
      {courses.length > 0 && (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <Card><h2 className="font-semibold">{T.add}</h2><ActionForm action={saveSpeakingTask} clear className="mt-3 grid gap-3 text-sm sm:grid-cols-2">{course}<label className="font-medium">Set as homework due (optional)<input name="due_on" type="date" className={FIELD} /></label><Fields /><div><ActionButton>{T.add}</ActionButton></div></ActionForm></Card>
          <Card>
            <h2 className="font-semibold">{T.ready}</h2><p className="text-sm text-ink-600">{T.readyHelp}</p>
            <ActionForm action={addReadyTasks} clear className="mt-3 space-y-3 text-sm">
              {course}
              {READY_SETS.map((s) => <details key={s.id} className="rounded-lg border border-ink-100 p-3"><summary className="cursor-pointer font-semibold">{s.name} <span className="font-normal text-ink-500">({s.tasks.length})</span></summary><ul className="mt-2 space-y-2">{s.tasks.map((t) => <li key={t.id}><label className="flex items-start gap-2"><input type="checkbox" name="task" value={t.id} className="mt-0.5 h-4 w-4 accent-brand-700" /><span><strong className="font-medium">{t.title}</strong><br /><span className="text-ink-600">{t.prompt}</span></span></label></li>)}</ul></details>)}
              <ActionButton>Add to the course</ActionButton>
            </ActionForm>
          </Card>
        </div>
      )}
    </div>
  );
}
