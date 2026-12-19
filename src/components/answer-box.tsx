"use client";

import { useEffect, useState } from "react";
import { ANSWER_BOX_TEXT as T } from "@/content/learning";

/** Words in a text: runs of letters or digits (an apostrophe or hyphen keeps a word together). */
export function countWords(text: string): number {
  return text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** The answer textarea with a live word count and an optional exam countdown. */
export function AnswerBox({ name = "answer", rows = 16 }: { name?: string; rows?: number }) {
  const [text, setText] = useState("");
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!endsAt) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [endsAt]);
  const left = endsAt ? Math.max(0, Math.round((endsAt - now) / 1000)) : null;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-600">
        <span className="font-medium">{T.timer}</span>
        {left === null ? (
          T.timerChoices.map((m) => (
            <button key={m} type="button" onClick={() => { setNow(Date.now()); setEndsAt(Date.now() + m * 60_000); }}
              className="rounded-full border border-ink-200 bg-white px-2.5 py-1 hover:bg-ink-50">
              {T.minutes(m)}
            </button>
          ))
        ) : (
          <>
            <span className={`rounded-full px-2.5 py-1 font-semibold ${left === 0 ? "bg-red-50 text-red-700" : left < 300 ? "bg-amber-50 text-amber-800" : "bg-brand-50 text-brand-800"}`} aria-live="polite">
              {left === 0 ? T.timesUp : T.left(mmss(left))}
            </span>
            <button type="button" onClick={() => setEndsAt(null)} className="rounded-full border border-ink-200 bg-white px-2.5 py-1 hover:bg-ink-50">{T.stop}</button>
          </>
        )}
      </div>
      <textarea
        name={name}
        required
        rows={rows}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full rounded-xl border border-slate-300 bg-white p-4 text-sm leading-relaxed"
        placeholder={T.placeholder}
      />
      <p className="text-right text-xs text-ink-500" aria-live="polite">{T.words(countWords(text))}</p>
    </div>
  );
}
