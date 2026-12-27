import { speakable } from "@/content/steps/mark";
import type { Lang } from "@/content/steps/types";
import { LESSON, QUIZ } from "@/content/school/text";
import type { Ask } from "@/content/school/types";

const SIGNS: Record<Lang, [RegExp, string][]> = {
  en: [[/×/g, " times "], [/÷/g, " divided by "], [/ = /g, " equals "], [/ [−–] /g, " minus "], [/−(?=\d)/g, "minus "], [/ \+ /g, " plus "], [/²/g, " squared"], [/³/g, " cubed"], [/√/g, "square root of "], [/≥/g, " is at least "], [/≤/g, " is at most "], [/°/g, " degrees"], [/→/g, ", "], [/·/g, ", "], [/\bRs (?=\d)/g, "rupees "]],
  fr: [[/×/g, " fois "], [/÷/g, " divisé par "], [/ = /g, " : "], [/→/g, ", "], [/·/g, ", "]],
};

/** Markdown from the board as a sentence for the voice. */
export function spoken(md: string, lang: Lang): string {
  if (/^\s*\|/m.test(md)) return LESSON.table;
  let t = md
    .replace(/&lt;/g, "").replace(/&gt;/g, "").replace(/&amp;/g, "&")
    .replace(/^#+\s*/gm, "").replace(/^\s*(?:[-*]|\d+\.)\s+/gm, "").replace(/^>\s*/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]{1,3}(?=\S)|(?<=\S)[*_`]{1,3}/g, (m) => (/^_{3}/.test(m) ? m : ""))
    .replace(/\n+/g, ". ").replace(/([.:;!?,])\. /g, "$1 ");
  for (const [re, to] of SIGNS[lang]) t = t.replace(re, to);
  return speakable(t, lang);
}

export const askSpoken = (a: Ask) => [
  { text: spoken(a.q, a.lang), lang: a.lang },
  ...(a.show ? [{ text: spoken(a.show, a.lang), lang: a.lang }] : []),
  ...a.options.map((o) => ({ text: spoken(o, a.lang) || "…", lang: a.lang })),
];
export const praise = (n: number) => QUIZ.right[n % QUIZ.right.length];
