"use client";
import { useEffect, useState } from "react";
import { finishDraft, keepDraft } from "@/app/maker-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { ITEM_KINDS, MAKER_TEXT, worksheetMarks, type CardsBody, type MakerBody, type MakerKind, type QuizBody, type WorksheetBody, type WorksheetItem, type WorksheetItemKind } from "@/content/maker";

const small = "rounded-md px-2 py-1 text-xs font-medium text-ink-500 hover:bg-ink-100 disabled:opacity-30";
const patch = <T,>(list: T[], i: number, change: Partial<T>): T[] => list.map((x, n) => (n === i ? { ...x, ...change } : x));
const without = <T,>(list: T[], i: number): T[] => list.filter((_, n) => n !== i);
function moved<T>(list: T[], i: number, by: number): T[] {
  const out = [...list];
  const [x] = out.splice(i, 1);
  out.splice(i + by, 0, x);
  return out;
}

function Tools({ n, count, onMove, onRemove }: { n: number; count: number; onMove: (by: number) => void; onRemove: () => void }) {
  return (
    <span className="flex shrink-0">
      <button type="button" className={small} disabled={n === 0} onClick={() => onMove(-1)} aria-label="Move up">↑</button>
      <button type="button" className={small} disabled={n === count - 1} onClick={() => onMove(1)} aria-label="Move down">↓</button>
      <button type="button" className={`${small} text-red-700`} onClick={onRemove}>Remove</button>
    </span>
  );
}

const Add = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={onClick} className="w-full rounded-xl border-2 border-dashed border-ink-200 px-4 py-3 text-sm font-semibold text-brand-700 hover:border-brand-400 hover:bg-brand-50">+ {children}</button>
);

export function MakerEditor({ draftId, kind, title: t0, body: b0, rooms, learners }: {
  draftId: number; kind: MakerKind; title: string; body: MakerBody; rooms: { id: number; name: string }[]; learners: string;
}) {
  const [title, setTitle] = useState(t0);
  const [body, setBody] = useState<MakerBody>(b0);
  const [saved, setSaved] = useState(() => JSON.stringify([t0, b0]));
  const now = JSON.stringify([title, body]);
  const dirty = now !== saved;

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const hidden = (
    <>
      <input type="hidden" name="draft_id" value={draftId} />
      <input type="hidden" name="title" value={title} />
      <input type="hidden" name="body" value={JSON.stringify(body)} />
    </>
  );
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="min-w-0 space-y-4">
        <label className="block text-sm font-medium">Title<input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} className={`${FIELD} text-base font-semibold`} /></label>
        {kind === "quiz" && <QuizEditor body={body as QuizBody} set={setBody} />}
        {kind === "cards" && <CardsEditor body={body as CardsBody} set={setBody} />}
        {kind === "worksheet" && <SheetEditor body={body as WorksheetBody} set={setBody} />}
      </div>
      <div>
        <div className="space-y-4 lg:sticky lg:top-24">
          <ActionForm action={finishDraft} className="rounded-xl border border-ink-100 bg-white p-5" label="Finish">
            {hidden}
            <h2 className="font-semibold">All checked?</h2>
            {kind === "cards" ? (
              <>
                <p className="mt-1 text-sm text-ink-600">The cards are added to the topic, where {learners} can review them at once.</p>
                <ActionButton className="mt-3 w-full" pending="Adding...">Add these cards</ActionButton>
              </>
            ) : (
              <>
                <label className="mt-3 block text-sm font-medium">{kind === "quiz" ? "Homework for" : "Share with"}
                  <select name="classroom_id" className={FIELD}>
                    <option value="">The whole course</option>
                    {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                  </select>
                </label>
                <label className="mt-3 block text-sm font-medium">Homework due <span className="font-normal text-ink-500">(optional)</span><input type="date" name="due_on" className={FIELD} /></label>
                <ActionButton name="share" value="1" className="mt-4 w-full" pending="Sharing...">Save and share now</ActionButton>
                <ActionButton variant="secondary" className="mt-2 w-full" pending="Saving...">Save for me only</ActionButton>
              </>
            )}
          </ActionForm>
          <ActionForm
            action={async (p, fd) => {
              const r = await keepDraft(p, fd);
              if (r?.ok) setSaved(now);
              return r;
            }}
            label="Keep as draft"
          >
            {hidden}
            <ActionButton variant="secondary" className="w-full" disabled={!dirty}>{dirty ? "Keep my changes for later" : "All changes kept"}</ActionButton>
            {dirty && <p className="mt-2 text-xs text-ink-500">{MAKER_TEXT.leave}</p>}
          </ActionForm>
          {kind === "worksheet" && <p className="text-sm text-ink-600">Total: {worksheetMarks(body as WorksheetBody)} marks</p>}
        </div>
      </div>
    </div>
  );
}

const box = "rounded-xl border border-ink-100 bg-white p-4 sm:p-5";

function QuizEditor({ body, set }: { body: QuizBody; set: (b: QuizBody) => void }) {
  const qs = body.questions;
  const save = (questions: QuizBody["questions"]) => set({ questions });
  return (
    <>
      {qs.map((q, n) => (
        <div key={n} className={box}>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-ink-500">Question {n + 1}</span>
            <Tools n={n} count={qs.length} onMove={(by) => save(moved(qs, n, by))} onRemove={() => save(without(qs, n))} />
          </div>
          <textarea aria-label={`Question ${n + 1}`} value={q.prompt} onChange={(e) => save(patch(qs, n, { prompt: e.target.value }))} rows={2} maxLength={2000} className={`${FIELD} mt-0 font-medium`} />
          <p className="mt-3 text-xs text-ink-500">Tap the circle next to the right answer.</p>
          <div className="mt-1 space-y-2">
            {q.options.map((o, i) => (
              <div key={i} className="flex items-center gap-2">
                <input type="radio" name={`c${n}`} checked={q.correct === i} onChange={() => save(patch(qs, n, { correct: i }))} aria-label={`Answer ${i + 1} is right`} className="h-5 w-5 shrink-0 accent-brand-700" />
                <input
                  aria-label={`Answer ${i + 1}`} value={o} maxLength={500}
                  onChange={(e) => save(patch(qs, n, { options: q.options.map((x, j) => (j === i ? e.target.value : x)) }))}
                  className={`w-full rounded-lg border p-2 text-sm ${q.correct === i ? "border-emerald-300 bg-emerald-50" : "border-ink-200"}`}
                />
                {q.options.length > 2 && (
                  <button type="button" className={small} aria-label={`Remove answer ${i + 1}`} onClick={() => save(patch(qs, n, { options: without(q.options, i), correct: q.correct > i ? q.correct - 1 : q.correct === i ? 0 : q.correct }))}>✕</button>
                )}
              </div>
            ))}
          </div>
          {q.options.length < 6 && <button type="button" className={`${small} mt-1 text-brand-700`} onClick={() => save(patch(qs, n, { options: [...q.options, ""] }))}>+ Answer</button>}
          <label className="mt-2 block text-xs font-medium text-ink-600">Shown after answering
            <textarea value={q.explanation} onChange={(e) => save(patch(qs, n, { explanation: e.target.value }))} rows={2} maxLength={2000} className={FIELD} />
          </label>
        </div>
      ))}
      <Add onClick={() => save([...qs, { prompt: "", options: ["", "", "", ""], correct: 0, explanation: "" }])}>Question</Add>
    </>
  );
}

function CardsEditor({ body, set }: { body: CardsBody; set: (b: CardsBody) => void }) {
  const cards = body.cards;
  const save = (c: CardsBody["cards"]) => set({ cards: c });
  return (
    <>
      {cards.map((c, n) => (
        <div key={n} className={box}>
          <div className="mb-1 flex items-center justify-between"><span className="text-sm font-semibold text-ink-500">Card {n + 1}</span>
            <Tools n={n} count={cards.length} onMove={(by) => save(moved(cards, n, by))} onRemove={() => save(without(cards, n))} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-ink-600">Front<textarea rows={2} maxLength={1000} value={c.front} onChange={(e) => save(patch(cards, n, { front: e.target.value }))} className={FIELD} /></label>
            <label className="block text-xs font-medium text-ink-600">Back<textarea rows={2} maxLength={3000} value={c.back} onChange={(e) => save(patch(cards, n, { back: e.target.value }))} className={FIELD} /></label>
          </div>
        </div>
      ))}
      <Add onClick={() => save([...cards, { front: "", back: "" }])}>Card</Add>
    </>
  );
}

function SheetEditor({ body, set }: { body: WorksheetBody; set: (b: WorksheetBody) => void }) {
  const setSections = (sections: WorksheetBody["sections"]) => set({ ...body, sections });
  const starts = body.sections.map((_, s) => body.sections.slice(0, s).reduce((n, x) => n + x.items.length, 0));
  const setItem = (s: number, i: number, change: Partial<WorksheetItem>) => setSections(patch(body.sections, s, { items: patch(body.sections[s].items, i, change) }));
  return (
    <>
      <label className="block text-sm font-medium">Instructions at the top<textarea rows={2} maxLength={2000} value={body.intro} onChange={(e) => set({ ...body, intro: e.target.value })} className={FIELD} /></label>
      {body.sections.map((sec, s) => (
        <section key={s} className="space-y-3 rounded-2xl bg-ink-100/60 p-3 sm:p-4">
          <div className="flex items-end gap-2">
            <label className="block flex-1 text-xs font-medium text-ink-600">Section<input value={sec.title} maxLength={200} onChange={(e) => setSections(patch(body.sections, s, { title: e.target.value }))} className={`${FIELD} font-semibold`} /></label>
            <Tools n={s} count={body.sections.length} onMove={(by) => setSections(moved(body.sections, s, by))} onRemove={() => setSections(without(body.sections, s))} />
          </div>
          <input aria-label="Section instructions" placeholder="Instructions for this section (optional)" value={sec.instructions} maxLength={1000} onChange={(e) => setSections(patch(body.sections, s, { instructions: e.target.value }))} className={`${FIELD} mt-0`} />
          {sec.items.map((it, i) => {
            const n = starts[s] + i + 1;
            return (
              <div key={i} className={box}>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-ink-500">{n}.</span>
                  <select aria-label={`Kind of question ${n}`} value={it.kind} onChange={(e) => { const kind = e.target.value as WorksheetItemKind; setItem(s, i, { kind, options: kind === "choice" && it.options.length < 2 ? ["", "", "", ""] : it.options }); }} className="rounded-md border border-ink-200 bg-white px-2 py-1 text-xs">
                    {ITEM_KINDS.map((k) => <option key={k.id} value={k.id}>{k.label}</option>)}
                  </select>
                  <label className="flex items-center gap-1 text-xs text-ink-600"><input type="number" min={0} max={100} value={it.marks} onChange={(e) => setItem(s, i, { marks: Number(e.target.value) })} className="w-14 rounded-md border border-ink-200 px-2 py-1" /> marks</label>
                  <span className="ml-auto"><Tools n={i} count={sec.items.length} onMove={(by) => setSections(patch(body.sections, s, { items: moved(sec.items, i, by) }))} onRemove={() => setSections(patch(body.sections, s, { items: without(sec.items, i) }))} /></span>
                </div>
                <textarea aria-label={`Question ${n}`} rows={2} maxLength={4000} value={it.prompt} onChange={(e) => setItem(s, i, { prompt: e.target.value })} className={`${FIELD} mt-0 font-medium`} />
                {it.kind === "choice" && (
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {it.options.map((o, j) => <input key={j} aria-label={`Option ${j + 1}`} placeholder={`Option ${j + 1}`} value={o} maxLength={500} onChange={(e) => setItem(s, i, { options: it.options.map((x, m) => (m === j ? e.target.value : x)) })} className="rounded-lg border border-ink-200 p-2 text-sm" />)}
                    {it.options.length < 6 && <button type="button" className={`${small} justify-self-start text-brand-700`} onClick={() => setItem(s, i, { options: [...it.options, ""] })}>+ Option</button>}
                  </div>
                )}
                <label className="mt-2 block text-xs font-medium text-ink-600">Answer (on your answer sheet only)<textarea rows={2} maxLength={4000} value={it.answer} onChange={(e) => setItem(s, i, { answer: e.target.value })} className={`${FIELD} bg-emerald-50/50`} /></label>
              </div>
            );
          })}
          <Add onClick={() => setSections(patch(body.sections, s, { items: [...sec.items, { kind: "short", prompt: "", options: [], marks: 2, answer: "" }] }))}>Question</Add>
        </section>
      ))}
      <Add onClick={() => setSections([...body.sections, { title: `Section ${String.fromCharCode(65 + body.sections.length)}`, instructions: "", items: [] }])}>Section</Add>
    </>
  );
}
