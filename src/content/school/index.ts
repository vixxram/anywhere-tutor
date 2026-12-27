// The whole Mauritian school programme, Grades 1 to 13: chapters, chalkboard lessons, questions
// and exam papers. It brings together the year plans with their lessons (Grades 6 to 13), the
// Prof Lakaz syllabus (Grades 1 to 13) and the chapters written for this programme (chapters/).
// Server only: it is large, and it holds the answers.
import "server-only";
import { YEAR_LESSONS } from "@/content/homeschool/lessons";
import type { HsLesson, SubjectId } from "@/content/homeschool/types";
import { LANGUAGES, MATHS } from "@/content/steps/index";
import { PROMPTS } from "@/content/steps/text";
import { rng, type LanguageUnit } from "@/content/steps/types";
import { WRITTEN } from "./chapters";
import { covers, isGrade, isSubject, PAPER_SIZE, SUBJECTS, subjectInfo, subjectsOf, type SchoolSubject } from "./info";
import { canMake, examplesOf, isPicture, makeFrom, skillOf, type SkillRef } from "./make";
import { EXTRA_UNITS, LESSON_SKILLS } from "./maths-map";
import { parseChapters, type Written } from "./parse";
import { LESSON as L } from "./text";
import type { Ask, BoardStep, ChapterInfo, GameSet, GameWord } from "./types";

type Item = { id: string; q: string; show?: string; passage?: { title: string; text: string }; /** options[0] is the right one. */ options: string[]; why: string };
type Source = { t: "lesson"; lesson: HsLesson } | { t: "skills"; unit: [level: number, unit: number] } | { t: "language"; unit: LanguageUnit } | { t: "written"; written: Written };
export type Chapter = ChapterInfo & { source: Source; items: Item[]; skills: SkillRef[] };

// ---------- Chapters ----------

/** A sentence with its gap filled, or the answer to a question. */
const filled = (q: string, a: string) => (q.includes("___") ? q.replace(/_{3,}/, a) : `${q} ${a}`);

function languageItems(u: LanguageUnit, french: boolean): Item[] {
  const T = PROMPTS[french ? "fr" : "en"];
  const split = (x: string) => {
    const [q, ...options] = x.split("|");
    return { q, options };
  };
  const words = wordList(u);
  return [
    ...u.g.map((x, i): Item => {
      const { q, options } = split(x);
      const gap = q.includes("___");
      return { id: `g${i + 1}`, q: gap ? T.gap : q, show: gap ? q : undefined, options, why: `${filled(q, options[0])}${/[.!?…]$/.test(filled(q, options[0])) ? "" : "."} ${u.rule}` };
    }),
    ...u.r.q.map((x, i): Item => {
      const { q, options } = split(x);
      return { id: `r${i + 1}`, q, passage: { title: u.r.t, text: u.r.x }, options, why: T.lookBack(options[0]) };
    }),
    ...words.map((w, i): Item => {
      const others = words.filter((x) => x.m !== w.m && x.w !== w.w);
      const wrong = [1, 3, 5].map((d) => others[(i + d) % others.length]).filter((x, k, all) => all.findIndex((y) => y.m === x.m) === k);
      // Half ask for the meaning, half for the word.
      return i % 2 ? { id: `w${i + 1}`, q: T.wordFor, show: w.m, options: [w.w, ...wrong.map((x) => x.w)], why: isPicture(w.m) ? `${w.m} ${w.w}` : `${w.w} = ${w.m}` }
        : { id: `w${i + 1}`, q: T.meaning, show: w.w, options: [w.m, ...wrong.map((x) => x.m)], why: isPicture(w.m) ? `${w.m} ${w.w}` : `${w.w} = ${w.m}` };
    }),
  ];
}
const wordList = (u: LanguageUnit): GameWord[] => u.w.map((x) => ({ w: x.slice(0, x.indexOf("=")), m: x.slice(x.indexOf("=") + 1) }));

const ONLY_SUBJECTS: Partial<Record<SchoolSubject, SubjectId>> = { maths: "maths", english: "english", french: "french", science: "science", history_geo: "history_geo", physics: "physics", chemistry: "chemistry", biology: "biology" };

function build(grade: number, subject: SchoolSubject): Chapter[] {
  const level = grade + 1;
  const out: Chapter[] = [];
  const hs = ONLY_SUBJECTS[subject];
  const lessons = hs ? YEAR_LESSONS[grade]?.[hs] ?? [] : [];
  lessons.forEach((lesson, i) => out.push({
    id: lesson.id, grade, subject, title: lesson.title, summary: lesson.summary, group: "lesson", source: { t: "lesson", lesson },
    items: lesson.quiz.map((q, n) => ({ id: String(n + 1), q: q.q, options: [q.options[q.answer], ...q.options.filter((_, k) => k !== q.answer)], why: q.why })),
    skills: subject === "maths" ? (LESSON_SKILLS[grade]?.[i] ?? []).filter(canMake) : [],
  }));
  const unit = (u: number): Chapter => ({
    id: `u${u + 1}`, grade, subject, title: MATHS[level][u].t, summary: MATHS[level][u].s.map((s) => s.t).join(" · "), group: "lesson", source: { t: "skills", unit: [level, u] }, items: [],
    skills: ([[level, u, 0], [level, u, 1]] as SkillRef[]).filter(canMake),
  });
  if (subject === "addmaths") for (let u = 0; u < 12; u++) out.push(unit(u));
  if (subject === "maths") for (const u of lessons.length ? EXTRA_UNITS[grade] ?? [] : MATHS[level].keys()) out.push(unit(u));
  if (subject === "english" || subject === "french") {
    LANGUAGES[subject][level].forEach((u, i) => out.push({
      id: `u${i + 1}`, grade, subject, title: u.t, summary: u.r.t, group: lessons.length ? "language" : "lesson", source: { t: "language", unit: u }, items: languageItems(u, subject === "french"), skills: [],
    }));
  }
  for (const written of parseChapters(WRITTEN[`${grade}.${subject}`] ?? "")) {
    out.push({ id: written.id, grade, subject, title: written.title, summary: written.summary, group: "lesson", source: { t: "written", written }, items: written.questions.map((q, n) => ({ id: String(n + 1), ...q })), skills: [] });
  }
  return out;
}

const built = new Map<string, Chapter[]>();
export function chaptersOf(grade: number, subject: SchoolSubject): Chapter[] {
  if (!isGrade(grade) || !subjectInfo(subject)?.grades.includes(grade)) return [];
  const k = `${grade}.${subject}`;
  let list = built.get(k);
  if (!list) built.set(k, (list = build(grade, subject)));
  return list;
}
export const chapterOf = (grade: number, subject: SchoolSubject, id: string) => chaptersOf(grade, subject).find((c) => c.id === id);
export const infoOf = ({ id, grade, subject, title, summary, group }: Chapter): ChapterInfo => ({ id, grade, subject, title, summary, group });

// ---------- Questions ----------

const itemKey = (c: Chapter, id: string) => `${c.grade}.${c.subject}.${c.id}.${id}`;
const skillKey = (c: Chapter, i: number) => `${c.grade}.${c.subject}.${c.id}~${i}`;
export const isMade = (key: string) => key.includes("~");
export const keysOf = (c: Chapter): string[] => [...c.items.map((i) => itemKey(c, i.id)), ...c.skills.map((_, i) => skillKey(c, i))];

export function chapterOfKey(key: string): Chapter | null {
  const [grade, subject, rest] = key.split(".");
  if (!isGrade(Number(grade)) || !isSubject(subject) || !rest) return null;
  return chapterOf(Number(grade), subject, rest.split("~")[0]) ?? null;
}

const newSeed = () => 1 + Math.floor(Math.random() * 2 ** 31);
export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The question behind a key, its options in the order of `mix`. Null if the key is unknown. */
export function askFor(key: string, seed: number | null = null, mix: <T>(x: readonly T[]) => T[] = shuffled): Ask | null {
  const c = chapterOfKey(key);
  if (!c) return null;
  const base = { key, chapter: c.title, lang: subjectInfo(c.subject).lang };
  if (isMade(key)) {
    const ref = c.skills[Number(key.split("~")[1])];
    if (!ref) return null;
    const s = seed ?? newSeed();
    const m = makeFrom(ref, s);
    return m && { ...base, seed: s, q: m.q, show: m.show, pic: m.pic, options: mix(m.options), right: m.options[0], why: m.why };
  }
  const i = c.items.find((x) => itemKey(c, x.id) === key);
  return i ? { ...base, seed: null, q: i.q, show: i.show, passage: i.passage, options: mix(i.options), right: i.options[0], why: i.why } : null;
}

const same = (a: Ask) => `${a.q}|${a.show ?? ""}|${JSON.stringify(a.pic ?? "")}`;
/** Questions on some chapters, without repeats. Made questions fill what the written ones leave. */
export function drawAsks(chapters: Chapter[], n: number, skip: string[] = []): Ask[] {
  const skipped = new Set(skip);
  const pools = shuffled(chapters).map((c) => {
    const written = shuffled(c.items.map((i) => itemKey(c, i.id)));
    const made = c.skills.map((_, i) => skillKey(c, i));
    const fresh = written.filter((k) => !skipped.has(k)), old = written.filter((k) => skipped.has(k));
    // With question makers: two made questions for each written one, so practice hardly repeats.
    return made.length ? Array.from({ length: n * 3 }, (_, i) => (i % 3 === 2 && fresh.length ? fresh.pop()! : made[i % made.length])) : [...fresh, ...old];
  });
  const out: Ask[] = [];
  const seen = new Set<string>();
  for (let round = 0; out.length < n && round < n * 3; round++) {
    for (const p of pools) {
      const a = out.length < n && p[round] ? askFor(p[round]) : null;
      if (a && !seen.has(same(a))) {
        seen.add(same(a));
        out.push(a);
      }
    }
  }
  return shuffled(out);
}

// ---------- Chalkboard lessons ----------

const STOP = new Set("what which when where with from this that they them their there have does into your about would could most best".split(" "));
const words = (t: string) => new Set((t.toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) => !STOP.has(w)));
/** The lesson of a chapter: the teacher explains on the board, and asks as they go. */
export function boardOf(c: Chapter): BoardStep[] {
  const lang = subjectInfo(c.subject).lang;
  const ask = (key: string, seed: number | null = null): BoardStep[] => {
    const a = askFor(key, seed);
    return a ? [{ kind: "ask", ask: a }] : [];
  };
  const steps: BoardStep[] = [];
  const s = c.source;
  if (s.t === "lesson") {
    const left = [...c.items];
    for (const part of s.lesson.sections) {
      steps.push({ kind: "talk", title: part.title, lines: part.body.split(/\n\n+/).map((b) => b.trim()).filter(Boolean), lang });
      // Ask the question that shares the most words with what was just explained.
      const said = words(`${part.title} ${part.body}`);
      const score = (i: Item) => {
        const w = [...words(`${i.q} ${i.options[0]}`)];
        return w.filter((x) => said.has(x)).length / Math.sqrt(w.length + 1);
      };
      left.sort((a, b) => score(b) - score(a));
      const next = left.shift();
      if (next) steps.push(...ask(itemKey(c, next.id)));
    }
    for (const i of left.slice(0, 4)) steps.push(...ask(itemKey(c, i.id)));
  } else if (s.t === "skills") {
    for (const skill of [0, 1] as const) {
      const ref: SkillRef = [...s.unit, skill];
      steps.push({ kind: "talk", title: skillOf(ref).t, lines: [skillOf(ref).e], lang });
      examplesOf(ref).forEach((q, i) => steps.push({ kind: "talk", title: `${L.example} ${i + 1}`, lines: [q.p, ...(q.show ? [`**${q.show}**`] : []), q.how, `${L.answer}: **${q.a}**`], pic: q.pic, lang }));
      const at = c.skills.findIndex((r) => r[2] === skill);
      if (at >= 0) steps.push(...ask(skillKey(c, at)), ...ask(skillKey(c, at)));
    }
    for (let i = 0; i < 4 && c.skills.length; i++) steps.push(...ask(skillKey(c, i % c.skills.length)));
  } else if (s.t === "language") {
    const u = s.unit;
    const byKind = (k: string) => c.items.filter((i) => i.id[0] === k).map((i) => itemKey(c, i.id));
    const [g, r, w] = [byKind("g"), byKind("r"), shuffled(byKind("w"))];
    steps.push({ kind: "talk", title: L.words, lines: wordList(u).map((x) => `**${x.w}** ${isPicture(x.m) ? x.m : `= ${x.m}`}`), lang }, ...ask(w[0]), ...ask(w[1]));
    const examples = c.items.filter((i) => i.id[0] === "g" && i.show).slice(-3).map((i) => `*${i.show!.replace(/_{3,}/, i.options[0])}*`);
    steps.push({ kind: "talk", title: L.rule, lines: [u.rule, ...examples], lang: c.grade < 6 ? "en" : lang }, ...ask(g[0]), ...ask(g[1]), ...ask(g[2]));
    steps.push({ kind: "talk", title: u.r.t, lines: u.r.x.split(/\s\/{1,2}\s/), lang }, ...r.flatMap((k) => ask(k)));
  } else {
    const b = s.written.board, half = Math.ceil(b.length / 2);
    const q = c.items.map((i) => itemKey(c, i.id));
    steps.push({ kind: "talk", title: c.title, lines: b.slice(0, half), lang }, ...ask(q[0]), ...ask(q[1]));
    steps.push({ kind: "talk", title: L.more, lines: b.slice(half), lang }, ...ask(q[2]), ...ask(q[3]));
    for (const k of shuffled(q.slice(4)).slice(0, 3)) steps.push(...ask(k));
  }
  return steps;
}

// ---------- Exam papers ----------

const paperChapters = (grade: number, subject: SchoolSubject) => covers(grade, subject).flatMap((g) => chaptersOf(g, subject));

/** How many different papers a subject has. */
export function papersOf(grade: number, subject: SchoolSubject): number {
  const chapters = paperChapters(grade, subject);
  const written = chapters.reduce((n, c) => n + c.items.length, 0);
  const made = chapters.some((c) => c.skills.length);
  return Math.min(10, made ? 10 : Math.floor(written / PAPER_SIZE));
}

/**
 * One numbered paper: always the same questions, in the same order. Reading questions come last,
 * with their text. The papers of a subject share out its written questions; one may borrow a
 * few from another when its own share is short.
 */
export function paperOf(grade: number, subject: SchoolSubject, number: number): Ask[] {
  const total = papersOf(grade, subject);
  if (!Number.isInteger(number) || number < 1 || number > total) return [];
  const chapters = paperChapters(grade, subject);
  const fixed = rng(grade * 1000 + SUBJECTS.findIndex((s) => s.id === subject) * 100 + 7);
  const own = rng(grade * 7919 + number * 104729 + SUBJECTS.findIndex((s) => s.id === subject));
  const mix = <T,>(x: readonly T[]) => own.shuffle(x);
  // Dealing every chapter's questions out like cards gives each paper its share of each chapter.
  // A reading text and its questions are one card.
  const cards = chapters.flatMap((c) => {
    const texts = new Map<string, string[]>();
    for (const i of c.items) texts.set(i.passage?.title ?? i.id, [...(texts.get(i.passage?.title ?? i.id) ?? []), itemKey(c, i.id)]);
    return fixed.shuffle([...texts.values()]);
  });
  const mine = cards.filter((_, i) => i % total === number - 1);
  const reading = mine.filter((k) => k.length > 1).slice(0, 3), single = mine.filter((k) => k.length === 1).flat();
  const makers = chapters.flatMap((c) => c.skills.map((_, i) => skillKey(c, i)));
  const out: Ask[] = [];
  const seen = new Set<string>();
  const add = (a: Ask | null) => {
    if (!a || seen.has(same(a))) return false;
    seen.add(same(a));
    out.push(a);
    return true;
  };
  const texts = reading.flat().flatMap((k) => askFor(k, null, mix) ?? []);
  const room = PAPER_SIZE - texts.length;
  for (const k of single.slice(0, makers.length ? Math.min(12, room) : room)) add(askFor(k, null, mix));
  const order = own.shuffle(makers);
  for (let i = 0; makers.length && out.length < room && i < 400; i++) add(askFor(order[i % order.length], own.int(1, 2 ** 31 - 1), mix));
  // A deal can come out a card or two short: borrow single questions from the other papers' share.
  if (out.length < room) for (const k of own.shuffle(cards.filter((c) => c.length === 1).flat())) if (out.length < room) add(askFor(k, null, mix));
  return [...own.shuffle(out), ...texts];
}

// ---------- Games ----------

/** Questions and words for a round of games. */
export function gameSet(grade: number, subject: SchoolSubject): GameSet {
  const chapters = chaptersOf(grade, subject);
  const asks = drawAsks(chapters, 40).filter((a) => !a.passage && a.q.length + (a.show?.length ?? 0) <= 150 && a.options.every((o) => o.length <= 70));
  const own = chapters.flatMap((c) => (c.source.t === "language" ? wordList(c.source.unit) : c.items.map((i) => ({ w: i.options[0], m: i.show ? `${i.q} ${i.show}` : i.q }))));
  const spare = LANGUAGES[subject === "french" ? "french" : "english"][grade + 1].flatMap(wordList);
  const good = (x: GameWord) => /^\p{L}{4,11}$/u.test(x.w) && x.m.length <= 120;
  const mine = own.filter(good);
  // Subjects whose answers are mostly numbers or sentences play with the English words of the grade.
  return { asks, words: shuffled(mine.length >= 12 ? mine : [...mine, ...spare.filter(good)]).filter((x, i, all) => all.findIndex((y) => y.w.toLowerCase() === x.w.toLowerCase()) === i).slice(0, 12) };
}

// ---------- Totals ----------

/** Counted from the content, so the public pages stay true. */
let counted: { chapters: number; written: number; papers: number } | null = null;
export function schoolTotals() {
  if (!counted) {
    const all = Array.from({ length: 13 }, (_, i) => i + 1).flatMap((g) => subjectsOf(g).map((s) => ({ g, s: s.id })));
    const chapters = all.flatMap(({ g, s }) => chaptersOf(g, s));
    counted = { chapters: chapters.length, written: chapters.reduce((n, c) => n + c.items.length, 0), papers: all.reduce((n, { g, s }) => n + papersOf(g, s), 0) };
  }
  return counted;
}
