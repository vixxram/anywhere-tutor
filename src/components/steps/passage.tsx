"use client";
import { useState } from "react";
import { pieces, speakable } from "@/content/steps/mark";
import { PLAYER } from "@/content/steps/text";
import type { Lang } from "@/content/steps/types";
import { ListenButton } from "./listen";
import type { useVoice } from "./voice";

/** A reading text: each sentence lights up as it is read; tapping a word says that word. */
export function Passage({ title, text, lang, voice, big = false }: { title: string; text: string; lang: Lang; voice: ReturnType<typeof useVoice>; big?: boolean }) {
  const [on, setOn] = useState(-1);
  // Poems and letters: " / " is a new line, " // " a new verse.
  const lines = text.split(/\s(?=\/{1,2}\s)/).map((l) => ({ verse: l.startsWith("//"), parts: pieces(l.replace(/^\/{1,2}\s/, "")) }));
  let n = 0;
  const numbered = lines.map((l) => ({ ...l, parts: l.parts.map((p) => ({ p, i: n++ })) }));
  const poem = lines.length > 1;
  const read = (slow: boolean) => voice.speak(numbered.flatMap((l) => l.parts).map((x) => ({ text: speakable(x.p, lang), lang })), { slow, onPiece: setOn });
  return (
    <div className="rounded-3xl bg-amber-50 p-5 ring-1 ring-amber-200 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <h3 lang={lang} className="mr-auto text-xl font-extrabold">{title}</h3>
        <ListenButton voice={voice} onPlay={read} onStop={() => setOn(-1)} />
      </div>
      <div lang={lang} className={`${big ? "text-2xl leading-loose" : "text-lg leading-relaxed"} text-ink-900`}>
        {numbered.map((l, li) => (
          <p key={li} className={poem ? (l.verse ? "mt-4" : "") : "inline"}>
            {l.parts.map(({ p, i }) => (
              <span key={i} className={`rounded transition-colors ${on === i ? "bg-amber-300" : ""}`}>
                {p.split(" ").map((w, wi) => (
                  <span key={wi} className="cursor-pointer" onClick={() => { setOn(-1); voice.speak([{ text: w.replace(/[«»“”".,;:!?()]/g, ""), lang }], { slow: true }); }}>{w} </span>
                ))}
              </span>
            ))}
          </p>
        ))}
      </div>
      <p className="mt-3 text-xs font-medium text-ink-500">{PLAYER.tapWord}</p>
    </div>
  );
}
