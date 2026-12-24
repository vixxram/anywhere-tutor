"use client";
import { useState } from "react";
import { isPicture, speakable } from "@/content/steps/mark";
import { PLAYER } from "@/content/steps/text";
import type { Lang, Question } from "@/content/steps/types";
import { AbacusTool, BeadsAnswer, FlashNumbers } from "./abacus";
import { Column } from "./abacus-frame";
import { MatchAnswer, SortAnswer } from "./activities";
import { TilesAnswer, TraceAnswer, TypeAnswer } from "./inputs";
import { ListenButton } from "./listen";
import { Picture } from "./picture";
import type { Say, useVoice } from "./voice";

type Voice = ReturnType<typeof useVoice>;

/** What the voice says for a question. */
export function saysOf(q: Question, maths: boolean, lang: Lang): Say[] {
  const L: Lang = maths ? "en" : lang;
  const text = q.say ?? [q.p, q.show].filter(Boolean).join(maths && /[.?!:]$/.test(q.p) ? " " : ". ");
  const says: Say[] = [{ text: speakable(text, L, maths), lang: L }];
  if (q.hear) says.push({ text: speakable(q.hear.text, q.hear.lang), lang: q.hear.lang });
  return says.filter((s) => s.text);
}

const COLOURS = ["bg-sky-50 ring-sky-300 hover:bg-sky-100", "bg-amber-50 ring-amber-300 hover:bg-amber-100", "bg-violet-50 ring-violet-300 hover:bg-violet-100", "bg-emerald-50 ring-emerald-300 hover:bg-emerald-100"];

/** One question, with the right way to answer it. Locked once answered. */
export function QuestionView({ q, maths, level, lang, voice, given, reveal, signs, onAnswer }: {
  q: Question; maths: boolean; /** Whether the number pad has a minus sign and a point. Left out: from the level. */ signs?: boolean; level: number; lang: Lang; voice: Voice; given: string | null; /** Show right and wrong once answered. */ reveal: boolean; onAnswer: (v: string) => void;
}) {
  const [shown, setShown] = useState(false);
  const locked = given !== null;
  const L: Lang = maths ? "en" : lang;
  const noVoice = q.hear && voice.has && !voice.has[q.hear.lang];
  const pictures = q.options?.every(isPicture);
  // Little ones cannot read the choices yet: each one can be heard.
  const optionVoice = level < 5 && !pictures && q.kind === "choice";
  const long = q.options?.some((o) => [...o].length > 14);
  return (
    <div className="space-y-5">
      <div className="space-y-4 text-center">
        <p lang={L} className="mx-auto max-w-2xl text-xl font-bold leading-snug sm:text-2xl">{q.p}</p>
        {q.pic && <Picture pic={q.pic} />}
        {q.show && q.kind !== "trace" && (
          <p lang={q.lang ?? L} className={`mx-auto max-w-2xl font-extrabold tracking-tight ${isPicture(q.show) ? "text-6xl" : q.show.length > 60 ? "text-xl leading-relaxed" : q.show.length > 24 ? "text-2xl leading-relaxed" : "text-4xl sm:text-5xl"}`}>{q.show}</p>
        )}
        {q.col && (q.flash ? <FlashNumbers col={q.col} ms={q.flash} /> : <Column col={q.col} />)}
        {noVoice ? (
          <div className="mx-auto max-w-md rounded-2xl bg-amber-50 p-4 text-sm ring-1 ring-amber-200">
            <p className="font-semibold">{PLAYER.noVoice}</p>
            {shown ? <p lang={q.hear!.lang} className="mt-2 text-xl font-extrabold">{q.hear!.text}</p> : <button type="button" onClick={() => setShown(true)} className="mt-2 min-h-11 rounded-full bg-white px-4 font-bold ring-1 ring-ink-200">{PLAYER.showText}</button>}
          </div>
        ) : (
          <ListenButton big={Boolean(q.hear)} voice={voice} onPlay={(slow) => voice.speak(q.hear && !slow ? saysOf(q, maths, lang) : q.hear ? saysOf(q, maths, lang).slice(-1) : saysOf(q, maths, lang), { slow })} />
        )}
      </div>

      {q.kind === "choice" && (
        <div className={`mx-auto grid max-w-2xl gap-3 ${long ? "" : q.options!.length === 3 ? "sm:grid-cols-3" : "grid-cols-2"}`}>
          {q.options!.map((o, i) => {
            const right = reveal && locked && o === q.a;
            const wrong = reveal && locked && o === given && o !== q.a;
            return (
              <div key={o} className="flex items-stretch gap-1.5">
                <button
                  type="button" disabled={locked} onClick={() => onAnswer(o)} lang={q.lang ?? L}
                  className={`min-h-16 flex-1 rounded-2xl px-4 py-3 text-center font-bold ring-2 transition ${pictures ? ([...o].length > 6 ? "text-3xl leading-tight" : "text-5xl") : long ? "text-lg" : "text-2xl"} ${
                    right ? "bg-emerald-600 text-white ring-emerald-700" : wrong ? "bg-red-100 text-red-900 ring-red-400" : locked ? "bg-white text-ink-500 ring-ink-100" : COLOURS[i % 4]
                  }`}
                >
                  {right && <span aria-hidden>✓ </span>}{o}
                </button>
                {optionVoice && (
                  <button type="button" aria-label={`${PLAYER.listen}: ${o}`} onClick={() => voice.speak([{ text: speakable(o, q.lang ?? L, maths), lang: q.lang ?? L }])} className="w-11 rounded-2xl bg-white text-lg ring-1 ring-ink-200">🔊</button>
                )}
              </div>
            );
          })}
        </div>
      )}
      {q.kind === "beads" && <BeadsAnswer rods={q.rods ?? 2} locked={locked} onSubmit={onAnswer} />}
      {q.kind === "type" && q.tool && <AbacusTool rods={q.rods ?? 4} />}
      {q.kind === "type" && <TypeAnswer maths={maths} lang={q.lang ?? L} signs={signs ?? level >= 5} locked={locked} onSubmit={onAnswer} />}
      {q.kind === "tiles" && <TilesAnswer tiles={q.tiles!} join={q.join ?? " "} lang={q.lang ?? L} locked={locked} onSubmit={onAnswer} />}
      {q.kind === "trace" && <TraceAnswer glyph={q.a} locked={locked} onSubmit={onAnswer} />}
      {q.kind === "match" && <MatchAnswer pairs={q.pairs!} options={q.options!} lang={q.lang ?? L} leftLang={L} locked={locked} reveal={reveal} onSubmit={onAnswer} />}
      {q.kind === "sort" && <SortAnswer cards={q.cards!} bins={q.bins!} lang={q.lang ?? L} locked={locked} reveal={reveal} onSubmit={onAnswer} />}
    </div>
  );
}
