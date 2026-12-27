"use client";
import { useState } from "react";
import { startDraft } from "@/app/maker-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { Icon } from "@/components/icons";
import { DIFFICULTIES, MAKER_KINDS, MAKER_TEXT, makerKind, type MakerKind } from "@/content/maker";

export function MakeForm({ courseId, topics, topicWord, initialTopic, initialKind, on }: {
  courseId: number; topics: { id: number; title: string }[]; topicWord: string; initialTopic: number | null; initialKind: MakerKind; on: boolean;
}) {
  const [kind, setKind] = useState<MakerKind>(initialKind);
  const [from, setFrom] = useState<"topic" | "pages" | "text">("topic");
  const k = makerKind(kind);
  const tab = (id: typeof from, label: string) => (
    <button type="button" onClick={() => setFrom(id)} aria-pressed={from === id} className={`flex-1 rounded-md px-3 py-1.5 text-sm font-semibold ${from === id ? "bg-white text-ink-900 shadow-sm" : "text-ink-600"}`}>{label}</button>
  );
  return (
    <ActionForm action={startDraft} className="rounded-xl border border-ink-100 bg-white p-5" label="Make a draft">
      <input type="hidden" name="course_id" value={courseId} />
      <input type="hidden" name="kind" value={kind} />
      <h2 className="font-semibold">What shall we make?</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {MAKER_KINDS.map((m) => (
          <button
            key={m.id} type="button" onClick={() => setKind(m.id)} aria-pressed={kind === m.id}
            className={`flex items-center gap-3 rounded-xl border-2 p-3 text-left ${kind === m.id ? "border-brand-600 bg-brand-50" : "border-ink-100 hover:border-ink-200"}`}
          >
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${kind === m.id ? "bg-brand-700 text-white" : "bg-ink-50 text-ink-500"}`}><Icon name={m.icon} /></span>
            <span><span className="block text-sm font-semibold">{m.label}</span><span className="block text-xs text-ink-500">{m.blurb}</span></span>
          </button>
        ))}
      </div>

      {!on && <p className="mt-4 rounded-lg bg-sun-50 px-3 py-2 text-sm text-sun-700">{MAKER_TEXT.off}</p>}
      {on && (
        <>
          <h2 className="mt-6 font-semibold">From what?</h2>
          <div className="mt-2 flex max-w-lg gap-1 rounded-lg bg-ink-100 p-1">
            {tab("topic", `A ${topicWord}'s notes`)}{tab("pages", "My own pages")}{tab("text", "Pasted text")}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label className="block text-sm font-medium"><span className="inline-block first-letter:uppercase">{topicWord}</span>{from !== "topic" && <span className="font-normal text-ink-500"> to file it under (optional)</span>}
              <select name="topic_id" defaultValue={initialTopic ?? ""} required={from === "topic"} className={FIELD}>
                <option value="">{from === "topic" ? "Choose…" : "None"}</option>
                {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
            </label>
            {from === "pages" && (
              <label className="block text-sm font-medium">A PDF, or photos of the pages
                <input type="file" name="files" multiple required accept="application/pdf,image/jpeg,image/png,image/webp" className="mt-2 block w-full text-sm" />
              </label>
            )}
            {from === "text" && (
              <label className="block text-sm font-medium sm:col-span-2">Paste the text<textarea name="pasted" required minLength={80} maxLength={60000} rows={7} className={FIELD} /></label>
            )}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-[8rem_12rem_1fr]">
            <label className="block text-sm font-medium">How many<input key={kind} type="number" name="count" min={k.min} max={k.max} defaultValue={k.usual} className={FIELD} /></label>
            <label className="block text-sm font-medium">Level
              <select name="difficulty" defaultValue="mixed" className={FIELD}>{DIFFICULTIES.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}</select>
            </label>
            <label className="block text-sm font-medium">Anything special? <span className="font-normal text-ink-500">(optional)</span>
              <input name="wishes" maxLength={1000} placeholder="e.g. Focus on section 2, use Mauritian examples" className={FIELD} />
            </label>
          </div>
        </>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {on && <ActionButton pending="Starting...">Write my draft</ActionButton>}
        <ActionButton name="blank" value="1" formNoValidate variant="secondary" pending="...">Start from a blank page</ActionButton>
      </div>
    </ActionForm>
  );
}
