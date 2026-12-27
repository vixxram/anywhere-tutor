"use client";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/icons";
import { Picture } from "@/components/steps/picture";
import { chime } from "@/components/steps/voice";
import { isPicture } from "@/content/steps/mark";
import { QUIZ } from "@/content/school/text";
import type { Ask } from "@/content/school/types";
import { praise } from "./say";

export const LETTERS = ["A", "B", "C", "D", "E"];

/** What is asked: text to read, picture, question, and what is shown big. */
export function AskBody({ ask, small = false }: { ask: Ask; small?: boolean }) {
  return (
    <div lang={ask.lang}>
      {ask.passage && (
        <details open={!small} className="mb-4 rounded-xl bg-ink-50 p-4">
          <summary className="cursor-pointer font-semibold">{QUIZ.read}: {ask.passage.title}</summary>
          <div className="mt-2 max-h-72 space-y-2 overflow-y-auto leading-relaxed">{ask.passage.text.split(/\s\/{1,2}\s/).map((p, i) => <p key={i}>{p}</p>)}</div>
        </details>
      )}
      <p className={`font-semibold leading-snug ${small ? "text-base sm:text-lg" : "text-lg sm:text-xl"}`}>{ask.q}</p>
      {ask.pic && <div className="mt-4"><Picture pic={ask.pic} small={small} /></div>}
      {ask.show && <p className={`mt-3 text-balance text-center font-bold leading-snug ${ask.show.length > 45 ? "text-xl" : "text-2xl sm:text-3xl"} ${isPicture(ask.show) ? "text-5xl" : ""}`}>{ask.show}</p>}
    </div>
  );
}

/** One question with big tap targets. The answer and the reason come as soon as one is picked. */
export function AskCard({ ask, picked, onPick, count, footer, n = 0, hear }: { ask: Ask; picked: string | null; onPick: (o: string) => void; count: string; footer: React.ReactNode; n?: number; hear?: () => void }) {
  const right = picked === ask.right;
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (picked !== null) end.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [picked]);
  const short = ask.options.every((o) => o.length <= 22);
  return (
    <div className="rounded-2xl bg-white p-5 text-ink-900 shadow-sm ring-1 ring-ink-100 sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-brand-800">{ask.chapter}</span>
        <span className="flex shrink-0 items-center gap-3 tabular-nums text-ink-500">
          {count}
          {hear && <button type="button" onClick={hear} aria-label={QUIZ.hear} title={QUIZ.hear} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-800 hover:bg-brand-100"><Icon name="volume" className="h-5 w-5" /></button>}
        </span>
      </div>
      <AskBody ask={ask} />
      <div className={`mt-5 grid gap-2.5 ${short && ask.options.length !== 3 ? "sm:grid-cols-2" : ""}`} lang={ask.lang}>
        {ask.options.map((o, i) => {
          const good = picked !== null && o === ask.right, bad = picked === o && !right;
          const look = good ? "border-emerald-600 bg-emerald-50" : bad ? "border-red-500 bg-red-50" : picked !== null ? "border-ink-100 text-ink-500" : "border-ink-200 hover:border-brand-500 hover:bg-brand-50 active:bg-brand-100";
          return (
            <button key={o} type="button" disabled={picked !== null} onClick={() => { if (o === ask.right) chime.right(); else chime.wrong(); onPick(o); }} className={`flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors ${look}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${good ? "bg-emerald-600 text-white" : bad ? "bg-red-600 text-white" : "bg-ink-100 text-ink-700"}`} aria-hidden="true">{good ? "✓" : bad ? "✕" : LETTERS[i]}</span>
              <span className={`min-w-0 break-words ${isPicture(o) ? "text-4xl" : ""}`}>{o}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className={`mt-5 rounded-xl p-4 ${right ? "bg-emerald-50 text-emerald-950" : "bg-sun-50 text-ink-900"}`}>
            <p className="font-bold">{right ? praise(n) : <>{QUIZ.wrong} {QUIZ.answer} <span lang={ask.lang}>{ask.right}</span></>}</p>
            <p className="mt-1 whitespace-pre-line leading-relaxed" lang={ask.lang}>{ask.why}</p>
          </div>
        )}
      </div>
      {picked !== null && <div ref={end} className="mt-5">{footer}</div>}
    </div>
  );
}

export const bigButton = "inline-flex min-h-13 w-full touch-manipulation items-center justify-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 font-bold text-white shadow-lg shadow-brand-900/10 hover:bg-brand-800 disabled:opacity-60";
export const plainButton = "inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-ink-900 ring-1 ring-ink-200 hover:bg-ink-50";
