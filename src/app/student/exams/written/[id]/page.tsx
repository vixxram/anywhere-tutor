import { notFound } from "next/navigation";
import { beginWritten, removeWritten, sendWritten } from "@/app/written-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { UnitNotes } from "@/components/acca/notes";
import { AnswerView } from "@/components/acca/written/answer";
import { WrittenPaper } from "@/components/acca/written/paper";
import { GuideTicks, SelfMarking } from "@/components/acca/written/self-mark";
import { PrintButton } from "@/components/print-button";
import { DeleteButton, SubmitButton } from "@/components/submit-button";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { paperInfo } from "@/content/acca/info";
import { WRITTEN } from "@/content/acca/written-text";
import { isSkills, sendBlock, tasksOf, totals, writtenAttempt } from "@/lib/acca-written";
import { requireUser } from "@/lib/auth";

export const metadata = { title: WRITTEN.title };
const letter = (taskId: string, qs: number) => { const [q, t] = taskId.split("."); return qs > 1 ? `${q.slice(1)}${t}` : t; };

export default async function WrittenAttemptPage({ params }: PageProps<"/student/exams/written/[id]">) {
  const user = await requireUser("student");
  const a = await writtenAttempt(user.id, Number((await params).id));
  if (!a) notFound();
  const info = paperInfo(a.paper), qs = a.content.questions, title = `${info.code}: ${a.content.title}`;
  if (!a.submitted_at) {
    // Only the case and the tasks go to the browser: the guide and the model answers wait for the hand-in.
    return (
      <>
        <h1 className="mb-3 text-xl font-bold">{title}</h1>
        <WrittenPaper id={a.id} deadline={a.deadline_at} saved={a.answers} questions={qs.map((q) => ({ id: q.id, title: q.title, marks: q.marks, case: q.case, tasks: q.tasks.map((t) => ({ id: t.id, letter: letter(t.id, qs.length), marks: t.marks, task: t.task, skills: isSkills(t.id) })) }))} />
        <form action={removeWritten} className="text-center"><input type="hidden" name="id" value={a.id} /><DeleteButton ask={WRITTEN.leaveAsk}>{WRITTEN.leave}</DeleteButton></form>
      </>
    );
  }
  const { marked, of } = totals(a), block = a.marking_status === "none" ? sendBlock(user.id) : null;
  const worth = Object.fromEntries(tasksOf(a.content).map((t) => [t.id, { marks: t.marks, points: t.guide.map((p) => p.marks) }]));
  const review = (
    <div className="space-y-10">
      {qs.map((q) => (
        <section key={q.id} className="space-y-5">
          <h2 className="text-xl font-bold">{q.title}</h2>
          <details className="rounded-xl border border-ink-100 bg-white p-4"><summary className="cursor-pointer font-medium">{WRITTEN.showCase}</summary><UnitNotes>{q.case}</UnitNotes></details>
          {q.tasks.map((t) => {
            const m = marked !== null ? a.marks?.[t.id] : null;
            return (
              <Card key={t.id} className="space-y-5">
                <h3 className="font-semibold leading-relaxed"><span className="mr-2 rounded-md bg-ink-900 px-2 py-0.5 text-white">{letter(t.id, qs.length)}</span>{t.task} <span className="whitespace-nowrap font-medium text-ink-500">({WRITTEN.marks(t.marks)})</span></h3>
                {m && <div className="rounded-xl bg-emerald-50 p-4"><p className="font-bold">{m.marks} / {t.marks}</p>{m.comment && <p className="mt-1 whitespace-pre-wrap">{m.comment}</p>}</div>}
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="min-w-0"><h4 className="text-sm font-bold uppercase tracking-wide text-ink-500">{WRITTEN.yourAnswer}</h4>{isSkills(t.id) ? <p className="mt-2 text-ink-600">{WRITTEN.skillsNote}</p> : <AnswerView answer={a.answers[t.id]} />}</div>
                  <div className="min-w-0"><h4 className="text-sm font-bold uppercase tracking-wide text-ink-500">{WRITTEN.model}</h4><UnitNotes>{t.model}</UnitNotes></div>
                </div>
                <GuideTicks task={t.id} points={t.guide} />
              </Card>
            );
          })}
        </section>
      ))}
      <p className="text-sm text-ink-500">{WRITTEN.ownWay} {WRITTEN.notReviewed}</p>
    </div>
  );
  return (
    <div>
      <PageTitle title={title} back={{ href: "/student/exams/written", label: WRITTEN.title }} actions={<PrintButton />} />
      {marked !== null && (
        <Card className="mb-8 border-2 border-emerald-600">
          <p className="font-semibold">{WRITTEN.released}</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{marked} / {of} <span className="text-lg text-ink-500">{Math.round((marked / of) * 100)}%</span></p>
          {a.feedback && <div className="mt-4"><h2 className="font-semibold">{WRITTEN.advice}</h2><Markdown>{a.feedback}</Markdown></div>}
        </Card>
      )}
      {a.marking_status === "sent" && <p className="mb-8 rounded-xl bg-blue-50 p-4 text-blue-950">{WRITTEN.sent}</p>}
      {a.marking_status === "none" && block !== "noMarkers" && (
        <Card className="mb-8">
          {block ? <p className="text-ink-600">{WRITTEN[block]}</p> : (
            <ActionForm action={sendWritten} className="flex flex-wrap items-center justify-between gap-4"><input type="hidden" name="id" value={a.id} /><p className="min-w-60 flex-1 text-ink-600">{WRITTEN.sendText}</p><ActionButton pending={WRITTEN.sending} className="min-h-12 px-6">{WRITTEN.send}</ActionButton></ActionForm>
          )}
        </Card>
      )}
      <SelfMarking id={a.id} saved={a.self} worth={worth}>{review}</SelfMarking>
      <div className="mt-8 flex flex-wrap items-center gap-6 print:hidden">
        <form action={beginWritten}><input type="hidden" name="paper" value={a.paper} /><input type="hidden" name="mock" value={a.mock} /><input type="hidden" name="how" value="timed" /><SubmitButton pending={WRITTEN.starting} variant="secondary">{WRITTEN.again}</SubmitButton></form>
        {a.marking_status !== "sent" && <form action={removeWritten}><input type="hidden" name="id" value={a.id} /><DeleteButton ask={WRITTEN.leaveAsk}>{WRITTEN.leave}</DeleteButton></form>}
      </div>
    </div>
  );
}
