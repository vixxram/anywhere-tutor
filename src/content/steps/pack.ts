// Printable activity packs for every grade: hands-on pages made
// from the same unit the child is working on. Extra practice with a pencil, crayons,
// scissors and a dice; nothing is marked or recorded. Server only.
import { LANGUAGES, MATHS } from "./index";
import { wordsOf } from "./engine";
import { isPicture } from "./mark";
import { rng, type Lang, type Pic, type Question, type Rng, type StepsSubject } from "./types";

/** Subjects with activity packs. The abacus is practised on its own sheets. */
export const hasPack = (subject: StepsSubject) => subject !== "abacus";

export type PackItem = { text: string; pic?: Pic };
export type PackPage =
  | { k: "trace"; rows: string[]; lang: Lang }
  | { k: "lines"; left: PackItem[]; right: string[]; lang: Lang }
  | { k: "draw"; boxes: string[]; lang: Lang; count: boolean }
  | { k: "board"; squares: PackItem[]; cols: number }
  | { k: "cards"; pairs: [PackItem, string][]; lang: Lang }
  | { k: "search"; grid: string[][]; words: string[]; lang: Lang }
  | { k: "story"; title: string; text: string; talk: string[]; lang: Lang }
  /** Twenty quick questions with a line for each answer. */
  | { k: "drill"; items: PackItem[] }
  /** Sentences with a gap and the words to choose from. */
  | { k: "gaps"; items: { s: string; options: string[] }[]; lang: Lang }
  /** Look, cover, write, check: the words of the unit and three empty columns. */
  | { k: "spell"; words: string[]; lang: Lang };
export type Pack = { title: string; pages: PackPage[]; /** For the parent: one block of answers for each page that has some. */ answers: { k: PackPage["k"]; lines: string[] }[] };

const flat = (s: string) => s.toLowerCase().replace(/\s+/g, "");
/** Shuffled, and never left in the order of the answers. */
function mixed<T>(list: T[], r: Rng): T[] {
  let out = r.shuffle(list);
  for (let t = 0; t < 6 && list.length > 1 && out.every((x, i) => x === list[i]); t++) out = r.shuffle(list);
  return out;
}
const itemOf = (q: Question): PackItem => ({ text: q.show ?? q.p, pic: q.pic });

/** Fresh questions from the unit that work on paper: something to read or look at, one clear answer. */
function pool(level: number, unit: number, r: Rng, n: number, apart: boolean): Question[] {
  const [a, b] = MATHS[level][unit].s;
  const out: Question[] = [];
  for (let i = 0; i < n * 8 && out.length < n; i++) {
    const q = (i % 2 ? b : a).g(r);
    // On paper there are no choices to tap: a choice question needs something to look at and must not say "Tap".
    const paper = q.kind === "type" || (q.kind === "choice" && Boolean(q.show || q.pic) && !/^Tap\b/.test(q.p));
    if (!paper || q.hear || q.a.length > 24 || isPicture(q.a) || itemOf(q).text.length > 110) continue;
    const key = (x: Question) => `${x.p}|${x.show ?? ""}|${JSON.stringify(x.pic ?? "")}`;
    if (out.some((x) => key(x) === key(q) || (apart && flat(x.a) === flat(q.a)))) continue;
    out.push(q);
  }
  return out;
}

function mathsPack(level: number, unit: number, r: Rng): Pack {
  const pages: PackPage[] = [];
  const answers: Pack["answers"] = [];
  if (level <= 1) {
    pages.push({ k: "trace", rows: level === 0 ? ["1", "2", "3", "4", "5"] : ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], lang: "en" });
    pages.push({ k: "draw", boxes: r.shuffle(level === 0 ? ["1", "2", "3", "4", "5", "3"] : ["4", "6", "7", "8", "9", "10"]), lang: "en", count: true });
  }
  const pairs = pool(level, unit, r, 6, true);
  if (pairs.length >= 4) {
    const left = pairs.slice(0, 5);
    pages.push({ k: "lines", left: left.map(itemOf), right: mixed(left.map((q) => q.a), r), lang: "en" });
    answers.push({ k: "lines", lines: left.map((q, i) => `${i + 1}. ${q.a}`) });
  }
  const cols = level < 2 ? 4 : 5;
  const squares = pool(level, unit, r, cols * (level < 2 ? 3 : 4) - 2, false);
  if (squares.length >= 6) {
    pages.push({ k: "board", squares: squares.map(itemOf), cols });
    answers.push({ k: "board", lines: squares.map((q, i) => `${i + 1}. ${q.a}`) });
  }
  if (pairs.length >= 4) pages.push({ k: "cards", pairs: pairs.map((q): [PackItem, string] => [itemOf(q), q.a]), lang: "en" });
  if (level >= 2) {
    const drill = pool(level, unit, r, 20, false).filter((q) => itemOf(q).text.length <= 60);
    if (drill.length >= 10) {
      pages.push({ k: "drill", items: drill.map(itemOf) });
      answers.push({ k: "drill", lines: drill.map((q, i) => `${i + 1}. ${q.a}`) });
    }
  }
  return { title: MATHS[level][unit].t, pages, answers };
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
/** A word search: words across and down only, so young eyes can find them. */
function search(words: string[], r: Rng): { grid: string[][]; placed: string[] } | null {
  const size = 10;
  const grid: string[][] = Array.from({ length: size }, () => Array<string>(size).fill(""));
  const placed: string[] = [];
  for (const word of words) {
    const w = word.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase();
    if (!/^[A-Z]{3,10}$/.test(w)) continue;
    for (let t = 0; t < 60; t++) {
      const down = r.chance(0.5);
      const x = r.int(0, down ? size - 1 : size - w.length), y = r.int(0, down ? size - w.length : size - 1);
      const cells = [...w].map((c, i) => ({ c, x: down ? x : x + i, y: down ? y + i : y }));
      if (cells.some((p) => grid[p.y][p.x] && grid[p.y][p.x] !== p.c)) continue;
      for (const p of cells) grid[p.y][p.x] = p.c;
      placed.push(word);
      break;
    }
    if (placed.length === 8) break;
  }
  if (placed.length < 4) return null;
  return { grid: grid.map((row) => row.map((c) => c || LETTERS[r.int(0, 25)])), placed };
}

function languagePack(subject: "english" | "french", level: number, unit: number, r: Rng): Pack {
  const lang: Lang = subject === "french" ? "fr" : "en";
  const u = LANGUAGES[subject][level][unit];
  const words = wordsOf(u).filter((w, i, all) => all.findIndex((x) => x.w === w.w || x.m === w.m) === i);
  const pages: PackPage[] = [];
  const answers: Pack["answers"] = [];
  if (level === 0) pages.push({ k: "trace", rows: [...new Set(words.map((w) => w.w.normalize("NFD")[0].toLowerCase()))].slice(0, 6), lang });
  else if (level <= 3) pages.push({ k: "trace", rows: words.filter((w) => w.w.length <= 9).slice(0, 6).map((w) => w.w), lang });
  const six = r.shuffle(words).slice(0, 6);
  const right = mixed(six.map((w) => w.m), r);
  pages.push({ k: "lines", left: six.map((w) => ({ text: w.w })), right, lang });
  answers.push({ k: "lines", lines: six.map((w) => `${w.w}: ${w.m}`) });
  // Drawing suits words for things you can see: the ones whose meaning is a picture.
  const seen = words.filter((w) => isPicture(w.m));
  if (seen.length >= 4) pages.push({ k: "draw", boxes: r.shuffle(seen).slice(0, 6).map((w) => w.w), lang, count: false });
  if (level >= 3) {
    const s = search(r.shuffle(words.map((w) => w.w)), r);
    if (s) pages.push({ k: "search", grid: s.grid, words: s.placed, lang });
  }
  pages.push({ k: "cards", pairs: words.slice(0, 8).map((w): [PackItem, string] => [{ text: w.w }, w.m]), lang });
  if (level >= 2) {
    const gaps = u.g.map((g) => g.split("|")).filter((g) => g[0].includes("___") && g.length >= 3 && g.slice(1).every((o) => !isPicture(o)));
    if (gaps.length >= 3) {
      pages.push({ k: "gaps", items: gaps.map((g) => ({ s: g[0], options: mixed(g.slice(1), r) })), lang });
      answers.push({ k: "gaps", lines: gaps.map((g, i) => `${i + 1}. ${g[1]}`) });
    }
    const spell = words.map((w) => w.w).filter((w) => w.length <= 16);
    if (spell.length >= 4) pages.push({ k: "spell", words: spell.slice(0, 10), lang });
  }
  pages.push({ k: "story", title: u.r.t, text: u.r.x, talk: u.r.q.map((q) => q.split("|")[0]).filter((q) => !q.includes("___")), lang });
  answers.push({ k: "story", lines: u.r.q.map((q) => q.split("|")).filter((q) => !q[0].includes("___") && !isPicture(q[1])).map((q) => `${q[0]} ${q[1]}`) });
  return { title: u.t, pages, answers: answers.filter((a) => a.lines.length) };
}

/** The pack for one unit. The same seed gives the same pack, so a reprint matches. */
export function buildPack(level: number, subject: StepsSubject, unit: number, seed: number): Pack {
  const r = rng(seed);
  if (subject === "abacus") throw new Error("The abacus has no activity pack");
  return subject === "maths" ? mathsPack(level, unit, r) : languagePack(subject, level, unit, r);
}
