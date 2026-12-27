import { notFound } from "next/navigation";
import { draftWritten, sendMarks } from "@/app/written-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { UnitNotes } from "@/components/acca/notes";
import { AnswerView } from "@/components/acca/written/answer";
import { FIELD } from "@/components/field";
import { Refresh } from "@/components/refresh";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle } from "@/components/ui";
import { MARKING as T, WRITTEN } from "@/content/acca/written-text";
import { attemptToMark, isMarker, isSkills, markOf, mockName, totals } from "@/lib/acca-written";
import { aiConfigured } from "@/lib/ai";
import { requireUser } from "@/lib/auth";
import { nowMs } from "@/lib/time";

export const metadata = { title: T.title };

export default async function MarkWritten({ params }: PageProps<"/tutor/acca/[id]">) {
  const user = await requireUser("tutor");
  const a = isMarker(user) ? await attemptToMark(Number((await params).id)) : null;
  if (!a) notFound();
  const waiting = a.marking_status === "sent", draft = a.review, self = totals(a).self;
  const drafting = waiting && !draft && !a.review_error && aiConfigured() && nowMs() - Date.parse(a.sent_at!) < 180_000;
  return (
    <div className="max-w-5xl">
      <PageTitle eyebrow={mockName(a)} title={a.name} back={{ href: "/tutor/acca", label: T.title }} />
      <div className="mb-6 space-y-3 text-sm">
        {self !== null && <p className="text-ink-600">{T.ownMarks(self)}</p>}
        {drafting ? <p className="text-ink-600"><Refresh seconds={6} />{T.drafting}</p>
          : waiting && draft ? <p className="rounded-lg bg-sun-50 px-3 py-2 text-sun-700">{T.draft}</p>
          : waiting && aiConfigured() ? <form action={draftWritten} className="flex items-center gap-3"><input type="hidden" name="id" value={a.id} /><SubmitButton pending="Preparing..." variant="secondary">{T.prepare}</SubmitButton>{a.review_error}</form>
          : !waiting && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-emerald-800">{T.releasedNote}</p>}
      </div>
      <ActionForm key={a.sent_at + (draft ? "draft" : "")} action={sendMarks} confirm={T.confirm} className="space-y-8">
        <input type="hidden" name="id" value={a.id} />
        {a.content.questions.map((q) => (
          <section key={q.id} className="space-y-4">
            <h2 className="text-xl font-bold">{q.title}</h2>
            <details className="rounded-xl border border-ink-100 bg-white p-4"><summary className="cursor-pointer font-medium">{WRITTEN.showCase}</summary><UnitNotes>{q.case}</UnitNotes></details>
            {q.tasks.map((t) => {
              const d = draft?.tasks[t.id], given = a.marks?.[t.id];
              return (
                <Card key={t.id} className="space-y-4">
                  <h3 className="font-semibold">{t.task} <span className="whitespace-nowrap font-medium text-ink-500">({WRITTEN.marks(t.marks)})</span></h3>
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="min-w-0"><h4 className="text-sm font-bold uppercase tracking-wide text-ink-500">{T.answer}</h4>{isSkills(t.id) ? <p className="mt-2 text-ink-600">{WRITTEN.skillsNote}</p> : <AnswerView answer={a.answers[t.id]} />}</div>
                    <div className="min-w-0 text-sm">
                      <h4 className="font-bold uppercase tracking-wide text-ink-500">{WRITTEN.guide}</h4>
                      <ul className="mt-2 space-y-1.5">{t.guide.map((p, i) => <li key={i} className={`flex gap-2 rounded px-2 py-1 ${d?.points.includes(i) ? "bg-emerald-50" : ""}`}><span className="w-4 shrink-0 font-bold text-emerald-700">{d?.points.includes(i) ? "✓" : ""}</span><span className="flex-1">{p.text}</span><span className="font-semibold tabular-nums">{p.marks}</span></li>)}</ul>
                      <details className="mt-3"><summary className="cursor-pointer font-medium">{WRITTEN.model}</summary><UnitNotes>{t.model}</UnitNotes></details>
                    </div>
                  </div>
                  <div className="grid gap-3 border-t border-ink-100 pt-4 sm:grid-cols-[9rem_1fr]">
                    <label className="text-sm font-semibold">{T.marksFor(t.marks)}<input type="number" name={`marks:${t.id}`} required min={0} max={t.marks} step={0.5} inputMode="decimal" defaultValue={given?.marks ?? (d ? markOf(t, d.points) : "")} className={`${FIELD} min-h-11 text-base`} /></label>
                    <label className="text-sm font-semibold">{T.comment}<textarea name={`comment:${t.id}`} rows={3} maxLength={4000} defaultValue={given?.comment ?? d?.comment ?? ""} className={FIELD} /></label>
                  </div>
                </Card>
              );
            })}
          </section>
        ))}
        <Card><label className="block font-semibold">{T.feedback}<textarea name="feedback" required rows={10} maxLength={20000} defaultValue={a.feedback ?? draft?.feedback ?? ""} className={FIELD} /></label><ActionButton pending={WRITTEN.sending} className="mt-4 min-h-12 px-6">{T.release}</ActionButton></Card>
      </ActionForm>
    </div>
  );
}
