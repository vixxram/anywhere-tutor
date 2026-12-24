// Marking and reading aloud: plain functions shared by the server and the browser.
import type { Lang, Question } from "./types";

/** Tidy a typed answer so spacing, capitals and keyboard differences never cost a mark. */
function tidy(s: string): string {
  return s
    .normalize("NFC").toLowerCase().trim()
    .replace(/[‘’ʼ`´]/g, "'").replace(/[−–—]/g, "-")
    .replace(/\s+/g, " ").replace(/\s*([/=<>'-])\s*/g, "$1")
    .replace(/[.!?]+$/, "");
}
/** Numbers typed as "12 500", "12,500" or "3,5" -> the same text as 12500 or 3.5. */
function number(s: string): string {
  let t = s.replace(/\s/g, "").replace(/^\+/, "").replace(/^rs\.?/, "");
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(t)) t = t.replace(/,/g, "");
  else t = t.replace(/^(-?\d*),(\d+)$/, "$1.$2");
  return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? String(Number(t)) : t;
}

/** The answer text of a matching activity: one "left → partner" line for each pair. */
export const matchAnswer = (pairs: [string, string][]) => pairs.map(([l, r]) => `${l} → ${r}`).join("\n");
/** The answer text of a sorting activity: one "card → pile" line for each card. */
export const sortAnswer = (cards: { t: string; bin: number }[], bins: [string, string]) => cards.map((c) => `${c.t} → ${bins[c.bin]}`).join("\n");

export function isRight(q: Question, given: string): boolean {
  if (q.kind === "choice" || q.kind === "trace" || q.kind === "match" || q.kind === "sort") return given === q.a;
  if (!given.trim()) return false;
  const answers = [q.a, ...(q.alt ?? [])];
  return answers.some((a) => tidy(a) === tidy(given) || number(tidy(a)) === number(tidy(given)));
}

const MATHS_WORDS: Record<Lang, [RegExp, string][]> = {
  en: [
    [/×/g, " times "], [/÷/g, " divided by "], [/=/g, " equals "], [/\+/g, " plus "], [/(^|[\s(=])[-−](?=\d)/g, "$1 minus "], [/ [-−] /g, " minus "],
    [/²/g, " squared"], [/³/g, " cubed"], [/√/g, " the square root of "], [/≤/g, " is at most "], [/≥/g, " is at least "], [/</g, " is less than "], [/>/g, " is more than "],
    [/°/g, " degrees"], [/%/g, " percent"], [/\bRs\s?(\d[\d ]*)/g, "$1 rupees"], [/_{2,}/g, " blank "], [/(\d) (?=\d{3}\b)/g, "$1"], [/\?(?=\s*$)/g, "what?"],
  ],
  fr: [[/_{2,}/g, " ... "], [/\s\/{1,2}\s/g, ", "]],
};

/** Turn text into something a voice reads well. */
export function speakable(text: string, lang: Lang, maths = false): string {
  let t = text.replace(/\p{Extended_Pictographic}[\u{fe0f}\u{200d}\p{Extended_Pictographic}]*/gu, " ");
  if (maths) for (const [re, to] of MATHS_WORDS.en) t = t.replace(re, to);
  else t = t.replace(/_{2,}/g, lang === "fr" ? " ... " : " blank ").replace(/\s\/{1,2}\s/g, ", ");
  return t.replace(/\s+/g, " ").trim();
}

/** Text in short pieces (sentences, then commas), so voices never cut out half way. */
export function pieces(text: string, max = 160): string[] {
  const out: string[] = [];
  for (const s of text.split(/(?<=[.!?…»”])\s+(?=[^\s.!?…»”])/u)) {
    let rest = s.trim();
    while (rest.length > max) {
      const cut = Math.max(rest.lastIndexOf(", ", max), rest.lastIndexOf("; ", max));
      const at = cut > 40 ? cut + 1 : Math.max(rest.lastIndexOf(" ", max), 40);
      out.push(rest.slice(0, at).trim());
      rest = rest.slice(at).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

export const stripPictures = (s: string) => speakable(s, "en");
/** Whether a text is only pictures (nothing for a voice to read). */
export const isPicture = (s: string) => /\p{Extended_Pictographic}/u.test(s) && !/[\p{L}\d]/u.test(s.replace(/[0-9]\u{fe0f}\u{20e3}/gu, ""));
