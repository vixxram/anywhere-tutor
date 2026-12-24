// Turns the syllabus into worksheets. The same level, step and seed always give the same
// sheet, so the server can mark it again without storing the questions. Server only.
import { LANGUAGES, skillUnits } from "./index";
import { STEPS_SUBJECTS, lastLevel, sheetMinutes } from "./levels";
import { YEAR_PLAN } from "./calendar";
import { KIND_TEXT, MATHS_ACTIVITY, PROMPTS } from "./text";
import { isPicture, matchAnswer, sortAnswer } from "./mark";
import { rng, type Lang, type LanguageUnit, type MathsSkill, type Question, type Rng, type StepsSubject } from "./types";

export type SheetKind = "learn" | "practise" | "speed" | "mix" | "words" | "grammar" | "reading" | "spell" | "build" | "unitcheck" | "review" | "check" | "placement";
/** One place on the path through a level. */
export type Step = { kind: SheetKind; /** Units it covers. */ units: number[]; skill?: 0 | 1; n: number; /** Week of the 36-week plan. */ week: number };

export type Word = { w: string; m: string };
export type Sheet = {
  subject: StepsSubject; level: number; step: number; kind: SheetKind; lang: Lang;
  /** Unit title and what this sheet does. */
  title: string; what: string;
  intro: { text: string; examples: Question[]; words: Word[] };
  passage: { title: string; text: string } | null;
  questions: Question[];
  /** Seconds the sheet should take when the skill is fluent. Null: not timed. */
  target: number | null;
  /** Share of questions to get right first time. */
  pass: number;
  minutes: number;
};

// ---------- The path ----------

const weekOf = (kind: "unit" | "review" | "check", a: number, half = 0) =>
  YEAR_PLAN.findIndex((w) => w.kind === kind && (w.kind === "unit" ? w.unit === a && w.half === half : (w as { n: number }).n === a));

/** Maths and the abacus are built from skills; English and French from words and texts. */
const skilled = (subject: StepsSubject) => subject === "maths" || subject === "abacus";

function buildPath(subject: StepsSubject): Step[] {
  const out: Step[] = [];
  for (let u = 0; u < 12; u++) {
    if (skilled(subject)) {
      for (const skill of [0, 1] as const) {
        const week = weekOf("unit", u, skill);
        (["learn", "practise", "practise", "speed", "mix"] as const).forEach((kind, i) => out.push({ kind, units: [u], skill, n: i === 2 ? 2 : 1, week }));
      }
    } else {
      (["words", "grammar", "reading", "spell", "build", "unitcheck"] as const).forEach((kind, i) => out.push({ kind, units: [u], n: 1, week: weekOf("unit", u, i < 3 ? 0 : 1) }));
    }
    if (u % 2 === 1) {
      const k = (u - 1) / 2;
      for (let i = 1; i <= (skilled(subject) ? 5 : 3); i++) out.push({ kind: "review", units: [u - 1, u], n: i, week: weekOf("review", k) });
    }
    if (u % 4 === 3) out.push({ kind: "check", units: [u - 3, u - 2, u - 1, u], n: (u + 1) / 4, week: weekOf("check", (u - 3) / 4) });
  }
  return out;
}
const PATHS = Object.fromEntries(STEPS_SUBJECTS.map((s) => [s, buildPath(s)])) as Record<StepsSubject, Step[]>;
export const pathOf = (subject: StepsSubject) => PATHS[subject];
export const firstStepOf = (subject: StepsSubject, unit: number) => PATHS[subject].findIndex((s) => s.units.length === 1 && s.units[0] === unit);

/** Where to go back to when a step stays too hard: the start of the skill, unit or review. */
export function backTo(subject: StepsSubject, step: number): number {
  const p = PATHS[subject];
  const s = p[step];
  // Words and sentences feed the spelling: a language unit starts again from its first sheet.
  if (s.units.length === 1 && !skilled(subject)) return firstStepOf(subject, s.units[0]);
  let i = step;
  if (s.kind === "check") while (i > 0 && (p[i].kind === "check" || p[i - 1].kind === "review")) i--;
  else while (i > 0 && p[i - 1].week === s.week) i--;
  // The first review sheet itself is too hard: do the last skill or unit before it again.
  return i === step && s.kind === "review" ? backTo(subject, step - 1) : i;
}

// ---------- Maths ----------

const SIZES = { learn: [5, 6, 6, 5, 4], practise: [6, 10, 10, 8, 6], speed: [6, 12, 12, 10, 8], mix: [6, 10, 10, 8, 6], review: [6, 12, 12, 10, 8], check: [10, 15, 15, 14, 12] };
const band = (level: number) => (level < 2 ? 0 : level < 5 ? 1 : level < 8 ? 2 : level < 11 ? 3 : 4);
const SECONDS = [0, 0, 12, 12, 14, 16, 18, 20, 30, 30, 35, 50, 50, 55, 55];

const same = (q: Question) => `${q.p}|${q.show ?? ""}|${JSON.stringify(q.pic ?? "")}|${q.hear?.text ?? ""}|${q.kind === "tiles" ? q.a : ""}`;
/** Take questions from the makers in turn, without repeats where possible. */
function draw(makers: (() => Question)[], n: number, seen = new Set<string>()): Question[] {
  const out: Question[] = [];
  for (let i = 0; i < n; i++) {
    const make = makers[i % makers.length];
    let q = make();
    for (let t = 0; t < 14 && seen.has(same(q)); t++) q = make();
    seen.add(same(q));
    out.push(q);
  }
  return out;
}

// ---------- Tablet activities (Grade 6 and up) ----------

/** From this level, sheets are made for a tablet: some questions become matching and sorting activities. */
export const ACTIVITY_FROM = 7;
const plainNumber = (s: string) => /^-?\d+(\.\d+)?$/.test(s);
const leftOf = (q: Question) => q.show ?? q.p;
const flat = (s: string) => s.toLowerCase().replace(/\s+/g, "");

/**
 * Questions that can share one activity. Those with something shown (a sum, an expression) must
 * share their instruction; the others carry the whole question in their words.
 */
function group(makers: (() => Question)[], n: number, ok: (q: Question) => boolean, apart: boolean): Question[] | null {
  const sets = new Map<string, Question[]>();
  for (let i = 0; i < n * 6; i++) {
    const q = makers[i % makers.length]();
    if ((q.kind !== "choice" && q.kind !== "type") || q.pic || q.hear || leftOf(q).length > 64 || !ok(q)) continue;
    const key = q.show ? `s|${q.p}` : "p";
    const set = sets.get(key) ?? [];
    const answers = (x: Question) => [x.a, ...(x.alt ?? [])].map(flat);
    if (set.some((x) => leftOf(x) === leftOf(q) || (apart && answers(x).some((a) => answers(q).includes(a))))) continue;
    sets.set(key, [...set, q]);
  }
  const best = [...sets.values()].sort((a, b) => b.length - a.length)[0];
  return best && best.length >= 3 ? best.slice(0, n) : null;
}

function mathsMatch(makers: (() => Question)[], r: Rng): Question | null {
  const g = group(makers, 4, (q) => q.a.length <= 36, true);
  if (!g) return null;
  const pairs = g.map((q): [string, string] => [leftOf(q), q.a]);
  return { p: g[0].show ? MATHS_ACTIVITY.matchSame(g[0].p) : MATHS_ACTIVITY.match, kind: "match", pairs, options: r.shuffle(pairs.map((x) => x[1])), a: matchAnswer(pairs), how: MATHS_ACTIVITY.matchHow };
}

function mathsSort(makers: (() => Question)[], r: Rng): Question | null {
  const g = group(makers, 4, (q) => (q.kind === "choice" ? q.a.length <= 36 : plainNumber(q.a)), false);
  if (!g) return null;
  const bins = r.shuffle(g.length === 4 ? [0, 1, 0, 1] : [0, 1, r.int(0, 1)]) as (0 | 1)[];
  const cards = g.map((q, i) => {
    let shown = q.a;
    if (bins[i] === 1) {
      if (q.kind === "choice") shown = r.pick(q.options!.filter((o) => o !== q.a));
      else {
        const a = Number(q.a);
        const near = r.shuffle([1, -1, 2, 10]).map((d) => String(Number((a + d).toFixed(6)))).filter((x) => !(a >= 0 && Number(x) < 0) && !(q.alt ?? []).includes(x));
        shown = near[0];
      }
    }
    // "7 × 5² = ?" becomes "7 × 5² = 175"; a question in words keeps its words.
    const t = q.show && q.show.split("?").length === 2 ? q.show.replace("?", shown) : `${leftOf(q)}  ➜  ${shown}`;
    return { t, bin: bins[i] };
  });
  return { p: g[0].show ? MATHS_ACTIVITY.sortSame(g[0].p) : MATHS_ACTIVITY.sort, kind: "sort", cards, bins: MATHS_ACTIVITY.bins, a: sortAnswer(cards, MATHS_ACTIVITY.bins), how: MATHS_ACTIVITY.sortHow };
}

/** Open with a matching activity and close with a sorting one, in place of three plain questions. */
function withActivities(questions: Question[], makers: (() => Question)[], r: Rng): Question[] {
  const match = mathsMatch(makers, r), sort = mathsSort(makers, r);
  const keep = Math.max(3, questions.length - (match ? 1 : 0) - (sort ? 1 : 0) - (match && sort ? 1 : 0));
  return [...(match ? [match] : []), ...questions.slice(0, keep), ...(sort ? [sort] : [])];
}

/** Seconds a question when the abacus skill is fluent, by level. */
const ABACUS_SECONDS = [25, 30, 40, 45];

function mathsSheet(subject: StepsSubject, level: number, step: Step, r: Rng): Pick<Sheet, "title" | "intro" | "passage" | "questions" | "target"> {
  const all = skillUnits(subject)!;
  const units = all[level];
  const abacus = subject === "abacus";
  // The abacus is an activity in itself: its sheets keep to beads, pictures and sums.
  const active = !abacus && level >= ACTIVITY_FROM;
  const b = abacus ? 3 : band(level);
  const of = (s: MathsSkill) => () => s.g(r);
  const skillsOf = (us: number[], lv = level) => us.flatMap((u) => all[lv][u].s);
  const none = { text: "", examples: [], words: [] };
  if (step.kind === "review" || step.kind === "check") {
    const makers = r.shuffle(skillsOf(step.units)).map(of);
    const title = step.units.map((u) => units[u].t).join(" · ");
    const questions = r.shuffle(draw(makers, SIZES[step.kind][b]));
    return { title, intro: none, passage: null, questions: step.kind === "review" && active ? withActivities(questions, makers, r) : questions, target: null };
  }
  const u = step.units[0];
  const skill = units[u].s[step.skill ?? 0];
  const seen = new Set<string>();
  const kind = step.kind as "learn" | "practise" | "speed" | "mix";
  const n = SIZES[kind][b];
  if (kind === "mix") {
    // Half on this skill, half on what came before it.
    const before = skillsOf(Array.from({ length: u }, (_, i) => i)).concat(step.skill ? units[u].s[0] : [], u < 2 && level > 0 ? skillsOf([8, 9, 10, 11], level - 1) : []);
    const old = before.length ? r.shuffle(before.slice(-12)).slice(0, 4).map(of) : [of(skill)];
    const questions = r.shuffle([...draw([of(skill)], Math.ceil(n / 2), seen), ...draw(old, Math.floor(n / 2), seen)]);
    return { title: skill.t, intro: none, passage: null, questions: active ? withActivities(questions, [of(skill), ...old], r) : questions, target: null };
  }
  const examples = kind === "learn" ? draw([of(skill)], 2, seen).filter((q) => q.kind !== "trace") : [];
  const plain = draw([of(skill)], n, seen);
  const questions = kind === "practise" && active ? withActivities(plain, [of(skill)], r) : plain;
  return {
    title: skill.t,
    intro: { text: kind === "speed" ? "" : skill.e, examples, words: [] },
    passage: null, questions,
    target: kind === "speed" && (abacus || level >= 2) ? Math.round((n * (abacus ? ABACUS_SECONDS : SECONDS)[level]) / 10) * 10 : null,
  };
}

// ---------- English and French ----------

const parse = (item: string) => {
  const [q, ...options] = item.split("|");
  return { q, options };
};
export const wordsOf = (u: LanguageUnit): Word[] => u.w.map((x) => ({ w: x.slice(0, x.indexOf("=")), m: x.slice(x.indexOf("=") + 1) }));

function sentencesOf(u: LanguageUnit): string[] {
  return u.r.x.split(/\s\/{1,2}\s/).flatMap((l) => l.split(/(?<=[.!?…»”"])\s+(?=[\p{Lu}«“"—])/u)).map((s) => s.trim()).filter(Boolean);
}

/** Makers of language questions about one unit. */
function language(subject: "english" | "french", level: number, unit: number, r: Rng) {
  const lang: Lang = subject === "french" ? "fr" : "en";
  const T = PROMPTS[lang];
  const u = LANGUAGES[subject][level][unit];
  const words = wordsOf(u);
  // French meanings are in English until Grade 5, then in French.
  const mLang: Lang = subject === "french" && level >= 7 ? "fr" : "en";
  const sents = sentencesOf(u);
  const others = (w: Word, n = 3) => r.shuffle(words.filter((x) => x.w !== w.w && x.m !== w.m)).slice(0, n);
  const showWord = (w: Word) => (isPicture(w.m) ? `${w.m} ${w.w}` : `${w.w} = ${w.m}`);
  const nOptions = level < 2 ? 2 : 3;

  const hearPick = (w: Word): Question => ({
    p: T.hearPick, kind: "choice", a: w.m, options: r.shuffle([w.m, ...others(w, nOptions).map((x) => x.m)]), how: showWord(w), hear: { text: w.w, lang }, lang: mLang,
  });
  const meaning = (w: Word): Question => ({
    p: T.meaning, show: w.w, kind: "choice", a: w.m, options: r.shuffle([w.m, ...others(w, nOptions).map((x) => x.m)]), how: showWord(w), lang: mLang, say: `${T.meaning} ${w.w}`,
  });
  const wordFor = (w: Word): Question => ({
    p: T.wordFor, show: w.m, kind: "choice", a: w.w, options: r.shuffle([w.w, ...others(w, nOptions).map((x) => x.w)]), how: showWord(w), lang, say: T.wordFor,
  });
  const grammar = (i: number): Question => {
    const { q, options } = parse(u.g[i]);
    const gap = q.includes("___");
    const full = gap ? q.replace(/_{3,}/, options[0]) : options[0];
    return { p: gap ? T.gap : q, show: gap ? q : undefined, kind: "choice", a: options[0], options: r.shuffle(options), how: `${full}${/[.!?]$/.test(full) ? "" : "."} ${u.rule}`, lang, say: gap ? undefined : q };
  };
  const reading = (i: number): Question => {
    const { q, options } = parse(u.r.q[i]);
    return { p: q, kind: "choice", a: options[0], options: r.shuffle(options), how: T.lookBack(options[0]), lang };
  };
  const PLAIN = /^\p{Ll}{4,}$/u;
  const bare = (t: string) => t.replace(/[.,;:!?…»”"]+$/u, "");
  /** A sentence of the text with one word taken out: tap it, or write it from hearing. */
  const gapFromText = (typed: boolean): Question | null => {
    const pool = [...new Set(sents.flatMap((s) => s.split(" ").map(bare)).filter((t) => PLAIN.test(t)))];
    const fits = sents.filter((s) => s.split(" ").length >= 3 && s.split(" ").length <= 18 && s.split(" ").some((t) => PLAIN.test(bare(t))));
    if (!fits.length) return null;
    const s = r.pick(fits);
    const tokens = s.split(" ");
    const at = r.pick(tokens.map((t, i) => (PLAIN.test(bare(t)) ? i : -1)).filter((i) => i >= 0));
    const a = bare(tokens[at]);
    const show = tokens.map((t, i) => (i === at ? t.replace(a, "___") : t)).join(" ");
    if (typed) return { p: T.writeGap, show, kind: "type", a, how: s, hear: { text: s, lang }, lang };
    const wrong = r.shuffle(pool.filter((x) => !tokens.some((t) => bare(t) === x))).slice(0, 3);
    if (wrong.length < 2) return null;
    return { p: T.textGap, show, kind: "choice", a, options: r.shuffle([a, ...wrong]), how: s, lang };
  };
  const spell = (w: Word): Question => {
    if (level === 0) {
      const c = w.w.normalize("NFD")[0].toLowerCase();
      return { p: T.trace(c), show: c, kind: "trace", a: c, how: T.startsWith(c, w.w), say: `${T.startsWith(c, w.w)}` };
    }
    const plain = /^\p{L}+$/u.test(w.w);
    if (level <= 3 && plain && w.w.length <= 8) {
      const letters = [...w.w];
      let tiles = r.shuffle(letters);
      for (let t = 0; t < 5 && tiles.join("") === w.w; t++) tiles = r.shuffle(letters);
      return { p: T.buildWord, show: isPicture(w.m) ? w.m : undefined, kind: "tiles", tiles, join: "", a: w.w, how: showWord(w), hear: { text: w.w, lang }, lang };
    }
    if (level <= 2) return { p: T.hearWord, kind: "choice", a: w.w, options: r.shuffle([w.w, ...others(w).map((x) => x.w)]), how: showWord(w), hear: { text: w.w, lang }, lang };
    return { p: T.writeWord, show: w.m, kind: "type", a: w.w, how: showWord(w), hear: { text: w.w, lang }, lang };
  };
  const build = (): Question => {
    const s = r.pick(sents.filter((x) => x.split(" ").length >= 3).length ? sents.filter((x) => x.split(" ").length >= 3) : [u.r.t]);
    const w = s.split(" ");
    // Longer sentences come in pieces of two or three words, never more than 7 pieces.
    const size = Math.ceil(w.length / (level < 4 ? 6 : 7));
    const tiles: string[] = [];
    for (let i = 0; i < w.length; i += size) tiles.push(w.slice(i, i + size).join(" "));
    let mixed = r.shuffle(tiles);
    for (let t = 0; t < 5 && mixed.join(" ") === s; t++) mixed = r.shuffle(tiles);
    return { p: T.buildSentence, kind: "tiles", tiles: mixed, join: " ", a: s, how: s, hear: { text: s, lang }, lang };
  };
  /** Tablet activity: join four words to their meanings. */
  const match = (ws: Word[]): Question | null => {
    const four = ws.filter((w, i) => ws.findIndex((x) => x.m === w.m || x.w === w.w) === i).slice(0, 4);
    if (four.length < 3) return null;
    const pairs = four.map((w): [string, string] => [w.w, w.m]);
    return { p: T.matchWords, kind: "match", pairs, options: r.shuffle(pairs.map((x) => x[1])), a: matchAnswer(pairs), how: T.matchHow, lang: mLang };
  };
  /** Tablet activity: is this the right meaning? Each card is a word with its own meaning or another word's. */
  const sort = (ws: Word[]): Question | null => {
    const use = ws.filter((w, i) => ws.findIndex((x) => x.m === w.m || x.w === w.w) === i).slice(0, 4);
    if (use.length < 3) return null;
    const bins = r.shuffle(use.length === 4 ? [0, 1, 0, 1] : [0, 1, r.int(0, 1)]) as (0 | 1)[];
    const cards = use.map((w, k) => ({ t: `${w.w} = ${bins[k] ? others(w, 1)[0].m : w.m}`, bin: bins[k] }));
    return { p: T.sortWords, kind: "sort", cards, bins: T.bins, a: sortAnswer(cards, T.bins), how: T.matchHow, lang };
  };
  return { u, words, lang, hearPick, meaning, wordFor, grammar, reading, gapFromText, spell, build, match, sort };
}

const cycle = <T,>(list: T[], n: number, f: (x: T, i: number) => Question) => Array.from({ length: Math.min(n, list.length) }, (_, i) => f(list[i], i));

function languageSheet(subject: "english" | "french", level: number, step: Step, r: Rng): Pick<Sheet, "title" | "intro" | "passage" | "questions" | "target"> {
  const small = level < 2;
  const active = level >= ACTIVITY_FROM;
  const some = (q: Question | null) => (q ? [q] : []);
  const none = { text: "", examples: [], words: [] as Word[] };
  const mk = step.units.map((u) => language(subject, level, u, r));
  const L = mk[0];
  const seen = new Set<string>();
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);
  const wordQ = (l: typeof L, w: Word, i: number) => (small ? l.hearPick(w) : [l.hearPick, l.meaning, l.wordFor][i % 3](w));
  const passageOf = (l: typeof L) => ({ title: l.u.r.t, text: l.u.r.x });
  const base = { title: L.u.t, passage: null as Sheet["passage"], target: null, intro: none };
  /** Questions about the text that are not in the content file: a missing word, or words again. */
  const fromText = (n: number): Question[] => {
    const out: Question[] = [];
    for (let t = 0; t < n * 4 && out.length < n; t++) {
      const q = L.gapFromText(false);
      if (!q) break;
      if (!seen.has(same(q))) { seen.add(same(q)); out.push(q); }
    }
    return out;
  };

  switch (step.kind) {
    case "words": {
      const ws = r.shuffle(L.words);
      if (active) {
        // Match four words and judge the other four, with single questions in between.
        const qs = [...some(L.match(ws.slice(0, 4))), ...cycle(ws.slice(4), 4, (w, i) => wordQ(L, w, i)), ...some(L.sort(ws.slice(4))), ...cycle(ws, 2, (w, i) => wordQ(L, w, i + 1))];
        return { ...base, intro: { ...none, words: L.words }, questions: qs };
      }
      const qs = cycle(ws, small ? 6 : 8, (w, i) => wordQ(L, w, i));
      // Two of them again, asked another way.
      if (!small) qs.push(...cycle(ws, 2, (w, i) => wordQ(L, w, i + 1)));
      return { ...base, intro: { ...none, words: L.words }, questions: qs };
    }
    case "grammar": {
      const order = r.shuffle(range(L.u.g.length)).slice(0, 8);
      const old = step.units[0] > 0 ? language(subject, level, step.units[0] - 1, r) : L;
      if (active) {
        // Last unit's words come back as two activities instead of single questions.
        const ow = r.shuffle(old.words);
        return { ...base, intro: { ...none, text: L.u.rule }, questions: [...order.map((i) => L.grammar(i)), ...some(old.match(ow.slice(0, 4))), ...some(old.sort(ow.slice(4)))] };
      }
      const qs = order.map((i) => L.grammar(i));
      // A few words from the unit before, so nothing is forgotten.
      if (!small) {
        qs.push(...cycle(r.shuffle(old.words), 10 - qs.length, (w, i) => wordQ(old, w, i + 1)));
      }
      return { ...base, intro: { ...none, text: L.u.rule }, questions: qs };
    }
    case "reading": {
      const qs = range(L.u.r.q.length).map((i) => L.reading(i));
      if (!small) qs.push(...fromText(6 - qs.length));
      if (active) qs.push(...some(L.match(r.shuffle(L.words))));
      else qs.push(...cycle(r.shuffle(L.words), small ? 3 : Math.max(0, 7 - qs.length), (w, i) => wordQ(L, w, i + 1)));
      return { ...base, passage: passageOf(L), questions: qs };
    }
    case "spell": {
      let qs = cycle(r.shuffle(L.words), small ? 5 : 8, (w) => L.spell(w));
      if (level === 0) qs = qs.filter((q) => !seen.has(q.a) && seen.add(q.a)).concat(cycle(r.shuffle(L.words), 2, (w) => L.hearPick(w)));
      if (level >= 4) for (let i = 0; i < 6 && qs.length < 10; i++) {
        const q = L.gapFromText(true);
        if (q && !seen.has(same(q))) { seen.add(same(q)); qs.push(q); }
      }
      return { ...base, questions: qs };
    }
    case "build": {
      if (level === 0) return { ...base, questions: [...r.shuffle(range(L.u.g.length)).slice(0, 4).map((i) => L.grammar(i)), ...cycle(r.shuffle(L.words), 2, (w) => L.hearPick(w))] };
      const n = small ? 4 : 6;
      const once = (qs: Question[]) => qs.filter((q, i) => qs.findIndex((x) => x.a === q.a) === i);
      let qs = once(draw([L.build], n, seen));
      // A text with few sentences is topped up from the text next to it, then with words.
      if (qs.length < n) {
        const u = step.units[0];
        qs = once([...qs, ...draw([language(subject, level, u > 0 ? u - 1 : u + 1, r).build], n - qs.length, seen)]);
      }
      return { ...base, questions: [...qs, ...cycle(r.shuffle(L.words), n - qs.length, (w) => L.hearPick(w))] };
    }
    case "unitcheck": {
      const qs = [
        ...cycle(r.shuffle(L.words), small ? 3 : 4, (w, i) => wordQ(L, w, i)),
        ...r.shuffle(range(L.u.g.length)).slice(0, small ? 3 : 4).map((i) => L.grammar(i)),
        ...cycle(r.shuffle(L.words), small ? 0 : 2, (w) => L.spell(w)),
      ];
      return { ...base, passage: passageOf(L), questions: [...range(L.u.r.q.length).slice(0, 2).map((i) => L.reading(i)), ...r.shuffle(qs)] };
    }
    default: { // review, check
      const review = active && step.kind === "review";
      const per = step.kind === "check" ? 4 : small ? 4 : review ? 5 : 6;
      const qs = mk.flatMap((l) => {
        const w = r.shuffle(l.words), g = r.shuffle(range(l.u.g.length));
        if (small) return [l.hearPick(w[0]), l.hearPick(w[1]), l.grammar(g[0]), l.grammar(g[1])];
        // Each review leans on one thing: words, then sentences, then spelling.
        const lean = step.kind === "check" ? 0 : step.n;
        return [wordQ(l, w[0], 0), wordQ(l, w[1], 1), l.grammar(g[0]), l.spell(w[2]), lean === 2 ? l.grammar(g[1]) : lean === 3 ? l.spell(w[3]) : wordQ(l, w[4], 2), lean === 2 ? l.build() : l.grammar(g[2])].slice(0, per);
      });
      // On a tablet: more of the words come back as a matching and a sorting activity.
      const extra = review ? [...some(mk[0].match(r.shuffle(mk[0].words))), ...some(mk[1].sort(r.shuffle(mk[1].words)))] : [];
      return { ...base, title: mk.map((l) => l.u.t).join(" · "), questions: [...r.shuffle(qs), ...extra] };
    }
  }
}

// ---------- Sheets ----------

const langOf = (s: StepsSubject): Lang => (s === "french" ? "fr" : "en");

export function buildSheet(level: number, subject: StepsSubject, step: number, seed: number): Sheet {
  const s = PATHS[subject][step];
  const r = rng(seed);
  const body = subject === "english" || subject === "french" ? languageSheet(subject, level, s, r) : mathsSheet(subject, level, s, r);
  return {
    subject, level, step, kind: s.kind, lang: langOf(subject), what: KIND_TEXT[s.kind].child, ...body,
    pass: s.kind === "speed" ? 0.9 : 0.8, minutes: sheetMinutes(level, subject),
  };
}

/** The title of a step without making its questions. */
export function stepTitle(level: number, subject: StepsSubject, step: number): string {
  const s = PATHS[subject][step];
  const skills = skillUnits(subject);
  if (skills) return s.units.length > 1 ? s.units.map((u) => skills[level][u].t).join(" · ") : skills[level][s.units[0]].s[s.skill ?? 0].t;
  return s.units.map((u) => LANGUAGES[subject as "english" | "french"][level][u].t).join(" · ");
}

// ---------- Finding the starting point ----------

/** Units looked at in one round of the level check. */
export const CHECK_UNITS = [1, 3, 5, 7, 9, 11];
export const MAX_BLOCKS = 5;
const perUnit = (subject: StepsSubject, level: number) => (skilled(subject) || level < 2 ? 1 : 2);

/** One round of the level check: a few questions across the whole level. */
export function buildPlacement(level: number, subject: StepsSubject, seed: number): Sheet {
  const r = rng(seed);
  const questions = CHECK_UNITS.flatMap((u): Question[] => {
    if (subject !== "english" && subject !== "french") {
      const [a, b] = skillUnits(subject)![level][u].s;
      let q = r.pick([a, b]).g(r);
      for (let t = 0; t < 8 && q.kind === "trace"; t++) q = r.pick([a, b]).g(r);
      return [q];
    }
    const l = language(subject, level, u, r);
    const g = l.grammar(r.int(0, l.u.g.length - 1));
    if (level < 2) return [r.chance(0.5) ? g : l.hearPick(r.pick(l.words))];
    return [l.wordFor(r.pick(l.words)), g];
  });
  return {
    subject, level, step: -1, kind: "placement", lang: langOf(subject), title: "", what: KIND_TEXT.placement.child,
    intro: { text: "", examples: [], words: [] }, passage: null, questions, target: null, pass: 0, minutes: 5,
  };
}

export type Block = { level: number; /** Per checked unit: known or not. */ units: boolean[] };
export const blockOf = (subject: StepsSubject, level: number, right: boolean[]): Block => {
  const n = perUnit(subject, level);
  return { level, units: CHECK_UNITS.map((_, i) => right.slice(i * n, i * n + n).every(Boolean)) };
};

/** After each round: check another level, or say where to start. */
export function nextPlacement(blocks: Block[], subject: StepsSubject = "maths"): { check: number } | { level: number; unit: number } {
  const last = blocks[blocks.length - 1];
  const known = last.units.filter(Boolean).length;
  const done = (level: number, unit: number) => ({ level, unit });
  const tried = (l: number) => blocks.find((b) => b.level === l);
  const gap = Math.max(0, CHECK_UNITS[last.units.indexOf(false)] - 1);
  if (known >= 5) {
    if (last.level === lastLevel(subject)) return done(last.level, last.units.includes(false) ? gap : 10);
    if (tried(last.level + 1)) return done(last.level + 1, 0);
    return blocks.length >= MAX_BLOCKS ? done(last.level + 1, 0) : { check: last.level + 1 };
  }
  if (known <= 2) {
    if (last.level === 0) return done(0, 0);
    if (tried(last.level - 1)) return done(last.level, 0);
    return blocks.length >= MAX_BLOCKS ? done(last.level - 1, 0) : { check: last.level - 1 };
  }
  return done(last.level, gap);
}

// ---------- Moving on ----------

export type Outcome = { passed: boolean; /** Next place; level is past the end when everything is finished. */ level: number; step: number; reason: "pass" | "skip" | "again" | "slow" | "back" | "levelup" | "finished" };

/**
 * What happens after a sheet. `before` holds the earlier finished tries of this same step
 * (newest first) and whether the sheet just before this step was all right.
 */
export function afterSheet(
  sheet: { subject: StepsSubject; level: number; step: number }, target: number | null, pass: number,
  score: number, total: number, seconds: number, before: { tries: { score: number; total: number }[]; lastPerfect: boolean },
): Outcome {
  const { subject, level, step } = sheet;
  const path = PATHS[subject];
  const kind = path[step].kind;
  const again = (to: number, reason: Outcome["reason"]): Outcome => ({ passed: false, level, step: to, reason });
  const accurate = total > 0 && score / total >= pass;
  if (!accurate) {
    const to = before.tries.length >= 2 ? backTo(subject, step) : step;
    return again(to, to < step ? "back" : "again");
  }
  // Right but slow: once more to build speed, then on.
  if (target !== null && seconds > target && !before.tries.some((t) => t.score / t.total >= pass)) return again(step, "slow");
  const skip = kind === "practise" && path[step].n === 1 && score === total && before.lastPerfect;
  const next = step + (skip ? 2 : 1);
  if (next < path.length) return { passed: true, level, step: next, reason: skip ? "skip" : "pass" };
  if (level === lastLevel(subject)) return { passed: true, level, step: path.length - 1, reason: "finished" };
  return { passed: true, level: level + 1, step: 0, reason: "levelup" };
}
