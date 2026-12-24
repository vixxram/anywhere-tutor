"use client";
import { useState } from "react";
import { isRight } from "@/content/steps/mark";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { STEPS_PUBLIC as T } from "@/content/steps/parent-text";
import { PLAYER } from "@/content/steps/text";
import type { Question, StepsSubject } from "@/content/steps/types";
import { QuestionView } from "./question";
import { chime, useVoice } from "./voice";

export type DemoItem = { subject: StepsSubject; level: number; levelName: string; q: Question };

/** A few real questions for visitors, with sound. Nothing is saved. */
export function StepsDemo({ sets, check = false }: { sets: DemoItem[][]; /** The sample of the abacus starting check: it ends with what the real check does. */ check?: boolean }) {
  const voice = useVoice();
  const [set, setSet] = useState(0);
  const [at, setAt] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const items = sets[set];
  const item = items[at];
  if (!item) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center text-ink-900 shadow-xl">
        <p className="text-5xl" aria-hidden>🎉</p>
        <p className="mt-3 text-xl font-bold">{check ? T.abacus.checkDone(score, items.length) : T.tryDone(score, items.length)}</p>
        <button type="button" onClick={() => { setSet((set + 1) % sets.length); setAt(0); setScore(0); setGiven(null); }} className="mt-5 rounded-full bg-brand-700 px-8 py-3 font-bold text-white">{T.tryAgain}</button>
      </div>
    );
  }
  const right = given !== null && isRight(item.q, given);
  return (
    <div className="rounded-3xl bg-white p-5 text-ink-900 shadow-xl sm:p-7">
      <p className={`mb-4 flex justify-between text-sm font-bold ${STEPS_LOOK[item.subject].text}`}><span>{STEPS_LOOK[item.subject].emoji} {STEPS_NAMES[item.subject]} · {item.levelName}</span><span className="text-ink-500">{PLAYER.count(at + 1, items.length)}</span></p>
      <QuestionView key={`${set}-${at}`} q={item.q} maths={item.subject === "maths" || item.subject === "abacus"} level={item.level} lang={item.subject === "french" ? "fr" : "en"} voice={voice} given={given} reveal
        onAnswer={(v) => {
          if (given !== null) return;
          setGiven(v);
          voice.stop();
          if (isRight(item.q, v)) {
            setScore(score + 1);
            chime.right();
          } else chime.wrong();
        }} />
      <div aria-live="polite">
        {given !== null && (
          <div className={`mt-5 flex flex-wrap items-center gap-3 rounded-2xl p-4 ${right ? "bg-emerald-700 text-white" : "bg-amber-100"}`}>
            <p className="min-w-0 flex-1 basis-40 font-bold">{right ? PLAYER.right[at % 5] : item.q.kind === "match" || item.q.kind === "sort" ? PLAYER.wrong : `${PLAYER.wrong} ${PLAYER.rightIs}: ${item.q.a}`}</p>
            <button type="button" onClick={() => { voice.stop(); setGiven(null); setAt(at + 1); }} className={`min-h-11 rounded-full px-6 font-bold ${right ? "bg-white text-emerald-800" : "bg-brand-700 text-white"}`}>{PLAYER.next} →</button>
          </div>
        )}
      </div>
    </div>
  );
}
