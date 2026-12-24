// Prof Lakaz: short daily worksheets that climb in small steps. Shared types for the
// syllabus (content) and the engine that turns it into worksheets.

export type StepsSubject = "maths" | "english" | "french" | "abacus";
export type Lang = "en" | "fr";

/** A picture shown with a question. Drawn by the app, never an image file. */
export type Pic =
  | { k: "count"; e: string; n: number }
  | { k: "groups"; e: string; n: number[]; op?: string }
  | { k: "cross"; e: string; n: number; off: number }
  | { k: "clock"; h: number; m: number }
  | { k: "frac"; n: number; d: number }
  | { k: "shape"; s: string }
  | { k: "bars"; labels: string[]; values: number[] }
  | { k: "rect"; w: string; h: string }
  /** An abacus (one bead worth 5 above the bar, four worth 1 below) showing n on this many rods. */
  | { k: "abacus"; n: number; rods: number };

/** One question on a worksheet. */
export type Question = {
  /** The instruction or question, in words. */
  p: string;
  /** Something shown big: a sum, a word, a sentence with a gap. */
  show?: string;
  pic?: Pic;
  /**
   * choice: tap an answer. type: key it in. tiles: put pieces in order. trace: draw over a figure or letter.
   * match: join each thing on the left to its partner. sort: send each card to the right or the wrong pile.
   * The last two are the tablet activities of Grade 6 and up.
   * beads: move the beads of the abacus on the screen; the number it shows at the end is the answer.
   */
  kind: "choice" | "type" | "tiles" | "trace" | "match" | "sort" | "beads";
  options?: string[];
  /** Pieces for a tiles question, already shuffled. */
  tiles?: string[];
  /** match: each left side with its partner, in the order shown. The partners are in `options`, shuffled. */
  pairs?: [string, string][];
  /** sort: the cards, each with the pile it belongs to, and the names of the two piles. */
  cards?: { t: string; bin: 0 | 1 }[];
  bins?: [string, string];
  /** Abacus: the numbers of a sum, one under the other. A minus number is taken away. */
  col?: number[];
  /** Abacus: the numbers of `col` are flashed one at a time, each for this many milliseconds. */
  flash?: number;
  /** Abacus: rods of the abacus on the screen (beads questions, and the helper of `tool`). */
  rods?: number;
  /** Abacus: a typed answer with an abacus on the screen to work on. */
  tool?: boolean;
  /** The right answer (tiles: the pieces joined by `join`; match and sort: one line a pair or card, see mark.ts). */
  a: string;
  /** Other answers that are also right. */
  alt?: string[];
  join?: "" | " ";
  /** Why, or how to work it out. Shown after the answer. */
  how: string;
  /** What the voice says. Left out: it reads p and show. */
  say?: string;
  /** A listening question: what is said is hidden, and heard in this language. */
  hear?: { text: string; lang: Lang };
  /** Language of the options and the big text, for the voice. */
  lang?: Lang;
};

/** A maths skill: a title, how to do it, and a maker of fresh questions. */
export type MathsSkill = { t: string; e: string; g: (r: Rng) => Question };
export type MathsUnit = { t: string; tip: string; s: [MathsSkill, MathsSkill] };

/** A language unit as written in the content files (compact), see parseLanguage. */
export type LanguageUnit = {
  t: string;
  /** How the parent can help. */
  tip: string;
  /** Words: "word=meaning". A meaning can be a picture (emoji). */
  w: string[];
  /** The language point, in one or two plain sentences. */
  rule: string;
  /** "Sentence with ___.|right|wrong|wrong" or "Question?|right|wrong|wrong". */
  g: string[];
  /** The reading text and its title. */
  r: { t: string; x: string; q: string[] };
};

export interface Rng {
  int(min: number, max: number): number;
  pick<T>(list: readonly T[]): T;
  shuffle<T>(list: readonly T[]): T[];
  chance(p: number): boolean;
}

/** A small seeded random generator: the same seed always makes the same worksheet. */
export function rng(seed: number): Rng {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r: Rng = {
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    shuffle: (list) => {
      const a = [...list];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    chance: (p) => next() < p,
  };
  return r;
}
