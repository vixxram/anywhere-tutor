// Puts one Activity Hour together: maths and language from the Prof Lakaz syllabus of the
// same unit, a puzzle or a hands-on page from the theme, and a plan for the parent.
// The same level, unit and day always give the same pages. Server only.
import { LANGUAGES, MATHS } from "../index";
import { wordsOf } from "../engine";
import { isPicture } from "../mark";
import { rng, type Lang, type Question, type Rng } from "../types";
import { DISCOVER_TEXT as D, HOUR_TEXT as H, LANG_TEXT as L, MATHS_TEXT as M, RIDDLES, TRAIL_WORDS, WARM } from "./text";
import { canTrace } from "./glyphs";
import { prePage } from "./pre";
import { puzzle } from "./puzzles";
import { THEMES } from "./themes";
import { HOUR_DAYS, type HourDay, type HourPage, type Item, type Lab, type Table, type Theme } from "./types";

type Page = Omit<HourPage, "part" | "mins">;
const cut = (s: string) => s.split("|").map((x) => x.trim()).filter(Boolean);
const flat = (s: string) => s.toLowerCase().replace(/\s+/g, "");
function mixed<T>(list: T[], r: Rng): T[] {
  let out = r.shuffle(list);
  for (let t = 0; t < 8 && list.length > 1 && out.some((x, i) => x === list[i]); t++) out = r.shuffle(list);
  return out;
}

// ---------- Maths ----------

/** A question for the screen, turned into one for paper. Null when it only works on a screen. */
export function onPaper(q: Question): Item | null {
  if (q.hear || q.kind === "trace" || q.kind === "match" || q.kind === "sort" || q.kind === "beads") return null;
  const p = q.p.replace(/^Tap\b/, "Circle").replace(" (write like 3/7)", "").replace(" (like 3/4)", "").replace(" (like 5/6)", "").replace(" (like 7/3)", "").replace(/ \(Write a fraction in simplest form\.\)/, " Write a fraction in simplest form.");
  return { p: q.show || q.pic ? p : undefined, text: q.show ?? (q.pic ? "" : p), pic: q.pic, options: q.kind === "choice" ? q.options : undefined, tiles: q.kind === "tiles" ? q.tiles : undefined, a: q.a };
}
const keyOf = (q: Item) => `${q.p}|${q.text}|${JSON.stringify(q.pic ?? "")}|${q.tiles ? q.a : q.pic ? q.a : ""}${!q.text && !q.pic ? q.a : ""}`;

type Need = { apart?: boolean; short?: boolean; ok?: (q: Item) => boolean };
function questions(level: number, unit: number, skills: (0 | 1)[], r: Rng, n: number, seen: Set<string>, need: Need = {}): Item[] {
  const out: Item[] = [];
  for (let i = 0; i < n * 25 && out.length < n; i++) {
    const q = onPaper(MATHS[level][unit].s[skills[i % skills.length]].g(r));
    if (!q || seen.has(keyOf(q)) || (need.ok && !need.ok(q))) continue;
    if (need.short && (q.tiles || (q.text || q.p || "").length > 62 || q.a.length > 18 || (q.options && !q.text && !q.pic))) continue;
    if (need.apart && out.some((x) => flat(x.a) === flat(q.a))) continue;
    seen.add(keyOf(q));
    out.push(q);
  }
  return out;
}
/** A page of questions: new ones first, then ones seen on another day if the skill has few. */
function fill(level: number, unit: number, skills: (0 | 1)[], r: Rng, n: number, need: Need = {}): Item[] {
  const seen = new Set<string>();
  const out = questions(level, unit, skills, r, n, seen, need);
  // A skill with few facts (a times table) is topped up from the other skill of the unit, then the unit before.
  if (out.length < n) out.push(...questions(level, unit, [0, 1], r, n - out.length, seen, need).filter((q) => !need.apart || !out.some((x) => flat(x.a) === flat(q.a))));
  if (out.length < n) out.push(...questions(...before(level, unit), [0, 1], r, n - out.length, seen, need).filter((q) => !need.apart || !out.some((x) => flat(x.a) === flat(q.a))));
  return out;
}
const before = (level: number, unit: number, back = 1): [number, number] => (unit >= back ? [level, unit - back] : level > 2 ? [level - 1, 12 + unit - back] : [level, Math.min(11, unit + 1)]);
/** Charts, clocks and shapes need room: eight such questions fill a page. */
const fewer = (items: Item[]) => (items.filter((q) => q.pic && ["clock", "bars", "rect", "shape"].includes(q.pic.k)).length > 3 ? items.slice(0, items.some((q) => q.pic?.k === "bars" || q.pic?.k === "clock") ? 6 : 8) : items);
const numbered = (items: Item[]) => items.map((q, i) => `${i + 1}. ${q.a}`);
/** Bigger sums need more room for the working. */
const roomy = (level: number) => (level >= 8 ? 8 : level >= 5 ? 8 : 10);

function detective(level: number, unit: number, skill: 0 | 1, r: Rng): Page | null {
  const ok = (q: Item) => !q.tiles && !q.pic && (Boolean(q.options) ? q.a.length <= 30 : /^-?\d+(\.\d+)?$/.test(q.a));
  const qs = fill(level, unit, [skill], r, 10, { ok });
  if (qs.length < 8) return null;
  const wrong = new Set(r.shuffle(qs.map((_, i) => i)).slice(0, 4));
  const items = qs.map((q, i) => {
    let shown = q.a;
    if (wrong.has(i)) {
      if (q.options) shown = r.pick(q.options.filter((o) => o !== q.a));
      else { const v = Number(q.a), near = r.shuffle([1, -1, 2, 10]).map((d) => Number((v + d).toFixed(6))).filter((x) => v < 0 || x >= 0); shown = String(near[0]); }
    }
    const [head, ...tail] = q.text.split("?");
    if (shown.length < 14) shown = shown.replace(/ /g, "\u00a0");
    const ask = !q.p ? q.text : q.p.includes(q.text) ? q.p : `${q.p.replace(/\.$/, ":")} ${q.text}`;
    const t = q.p && tail.length === 1 ? `${head}${shown}${tail[0]}` : `${ask}  →\u00a0${shown}`;
    return { text: t };
  });
  return { ...M.detective, body: { k: "detective", items }, answers: qs.map((q, i) => `${i + 1}. ${wrong.has(i) ? `wrong, it is ${q.a}` : "right"}`) };
}

function code(level: number, unit: number, skill: 0 | 1, r: Rng, n: number): Page | null {
  const qs = fill(level, unit, [skill], r, 10, { apart: true, short: true, ok: (q) => q.a.length <= 7 && !q.options });
  const size = (a: string) => new Set(a.replace(/ /g, "")).size;
  const fits = RIDDLES.filter(([, a]) => size(a) <= qs.length && size(a) >= Math.min(6, qs.length));
  if (qs.length < 6 || !fits.length) return null;
  const [riddle, answer] = fits[n % fits.length];
  const letters = r.shuffle([...new Set(answer.replace(/ /g, ""))]);
  const items = letters.map((letter, i) => ({ ...qs[i], letter }));
  return { ...M.code, body: { k: "code", riddle, items, slots: [...answer].map((c) => (c === " " ? null : { n: items.find((x) => x.letter === c)!.a })) }, answers: [`${riddle} ${answer}`, items.map((x) => `${x.letter} = ${x.a}`).join("   ")] };
}

function lines(level: number, unit: number, skill: 0 | 1, r: Rng): Page | null {
  const left = fill(level, unit, [skill], r, 7, { apart: true, short: true });
  if (left.length < 5) return null;
  return { ...M.lines, body: { k: "lines", left, right: mixed(left.map((q) => q.a), r), lang: "en" }, answers: numbered(left) };
}

function trail(level: number, unit: number, skill: 0 | 1, r: Rng, n: number): Page | null {
  const qs = fill(level, unit, [skill], r, 8, { apart: true, short: true, ok: (q) => !q.options || Boolean(q.text) });
  if (qs.length < 8) return null;
  const word = TRAIL_WORDS[n % TRAIL_WORDS.length];
  // Box i+1 shows the answer of box i; the last question leads back to the first box.
  const boxes = qs.map((q, i) => ({ q, answer: qs[(i + 7) % 8].a, letter: word[i] }));
  return { ...M.trail, body: { k: "trail", boxes: [boxes[0], ...r.shuffle(boxes.slice(1))], len: 8 }, answers: [word, qs.map((q) => q.a).join(" → ")] };
}

function memory(level: number, unit: number, skill: 0 | 1, r: Rng): Page | null {
  const qs = fill(level, unit, [skill], r, 10, { apart: true, short: true, ok: (q) => (q.text + (q.pic ? "" : q.p ?? "")).length < 60 });
  if (qs.length < 6) return null;
  return { ...M.memory, cut: true, body: { k: "memory", pairs: qs.map((q): [Item, string] => [q, q.a]), lang: "en" }, answers: [] };
}

function board(level: number, unit: number, skills: (0 | 1)[], r: Rng): Page | null {
  const squares = fill(level, unit, skills, r, 18, { short: true, ok: (q) => !q.options || q.options.join("").length < 24 });
  if (squares.length < 14) return null;
  const n = squares.length >= 18 ? 18 : 14;
  return { ...M.board, body: { k: "board", squares: squares.slice(0, n), cols: 4 }, answers: [numbered(squares.slice(0, n)).join("   ")] };
}

function learn(level: number, unit: number, skill: 0 | 1, r: Rng): Page {
  const s = MATHS[level][unit].s[skill];
  const all = fill(level, unit, [skill], r, roomy(level) + 1);
  // The example shows a sum or a picture; a list to put in order explains itself.
  const at = Math.max(0, all.findIndex((q) => !q.tiles && Boolean(q.text || q.pic)));
  const example = all[at], items = fewer(all.filter((_, i) => i !== at));
  return { title: s.t, how: M.learn.how, body: { k: "learn", rule: s.e, example, items, big: level >= 5 }, answers: numbered(items) };
}

function mathsPage(level: number, unit: number, day: number, theme: Theme, r: Rng): Page {
  if (day === 5) return lifePage(level, theme);
  if (level < 2) return prePage(level, unit, day, r);
  const many = level >= 5 ? 10 : 12;
  const set = (title: { title: string; how: string }, list: Item[], items = fewer(list)): Page => ({ ...title, body: { k: "items", items }, answers: numbered(items) });
  const n = level * 24 + unit * 2;
  const s = (x: Page | null, ...others: (() => Page | null)[]): Page => { let p = x; for (const o of others) p ??= o(); return p ?? set(M.mixed, fill(level, unit, [0, 1], r, many)); };
  switch (day) {
    case 1: return learn(level, unit, 0, r);
    case 2: return s(code(level, unit, 0, r, n), () => lines(level, unit, 0, r), () => detective(level, unit, 0, r));
    case 3: return s(board(level, unit, [0], r), () => memory(level, unit, 0, r));
    case 4: return s(detective(level, unit, 0, r), () => lines(level, unit, 0, r));
    case 6: return learn(level, unit, 1, r);
    case 7: return s(memory(level, unit, 1, r), () => board(level, unit, [1], r), () => detective(level, unit, 1, r));
    case 8: return s(trail(level, unit, 1, r, n), () => code(level, unit, 1, r, n + 1), () => lines(level, unit, 1, r), () => detective(level, unit, 1, r));
    case 9: {
      const old = [1, 2].flatMap((b) => fill(...before(level, unit, b), [0, 1], r, 3));
      return set(M.mixed, r.shuffle([...fill(level, unit, [0, 1], r, many - 6), ...old]));
    }
    default: return set(M.check, fill(level, unit, [0, 1], r, many));
  }
}

function lifePage(level: number, theme: Theme): Page {
  const [title, story, facts, ...qs] = theme.life;
  // Pre-primary: title, things needed, steps. From Grade 1: title, story, facts, questions.
  if (level < 2) return { title, how: M.life.title, body: { k: "life", story: "", facts: [], qs: [], steps: cut(facts) }, answers: [] };
  const q = qs.map(cut);
  return { title, how: M.life.how, body: { k: "life", story, facts: cut(facts).map((f): [string, string] => { const [a, b] = f.split("="); return [a, b]; }), qs: q.map((x) => x[0]), steps: [] }, answers: q.map((x, i) => `${i + 1}. ${x[1]}`) };
}

// ---------- English and French ----------

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function wordGrid(words: string[], r: Rng, size: number): { grid: string[][]; placed: string[] } | null {
  const grid: string[][] = Array.from({ length: size }, () => Array<string>(size).fill(""));
  const placed: string[] = [];
  for (const word of [...words].sort((a, b) => b.length - a.length)) {
    const w = word.normalize("NFD").replace(/\p{M}/gu, "").replace("œ", "oe").toUpperCase();
    if (!/^[A-Z]+$/.test(w) || w.length < 3 || w.length > size) continue;
    for (let t = 0; t < 80; t++) {
      const down = r.chance(0.5);
      const x = r.int(0, down ? size - 1 : size - w.length), y = r.int(0, down ? size - w.length : size - 1);
      const cells = [...w].map((c, i) => ({ c, x: down ? x : x + i, y: down ? y + i : y }));
      if (cells.some((p) => grid[p.y][p.x] && grid[p.y][p.x] !== p.c)) continue;
      for (const p of cells) grid[p.y][p.x] = p.c;
      placed.push(word);
      break;
    }
  }
  return placed.length < 4 ? null : { grid: grid.map((row) => row.map((c) => c || LETTERS[r.int(0, 25)])), placed };
}

const parse = (s: string) => { const [q, ...options] = s.split("|"); return { q, options }; };
const sentences = (x: string) => x.split(/\s\/{1,2}\s/).flatMap((l) => l.split(/(?<=[.!?…»”"])\s+(?=[\p{Lu}«“"—])/u)).map((s) => s.trim()).filter(Boolean);

function languagePage(level: number, unit: number, day: number, theme: Theme, r: Rng): Page {
  // English on days 1, 3, 5, 7, 9 and French on the days after them.
  const subject = day % 2 ? "english" : "french";
  const lang: Lang = day % 2 ? "en" : "fr";
  const u = LANGUAGES[subject][level][unit];
  const words = wordsOf(u);
  const pre = level < 2;
  switch (Math.ceil(day / 2)) {
    case 1: return {
      ...(pre ? L.wordsPre : L.words),
      body: { k: "words", words, mixed: mixed(words.map((w) => w.m), r), lang, draw: pre }, answers: pre ? [] : words.map((w) => `${w.w}: ${w.m}`),
    };
    case 2: {
      const gs = u.g.map(parse);
      return { ...(pre ? L.gapsPre : L.gaps), body: { k: "gaps", rule: pre ? "" : u.rule, items: gs.map((g) => ({ s: g.q, options: r.shuffle(g.options) })), own: pre ? "" : L.own[lang], lang }, answers: gs.map((g, i) => `${i + 1}. ${g.options[0]}`) };
    }
    case 3: {
      const qs = u.r.q.map(parse);
      return { ...(pre ? L.storyPre : L.story), body: { k: "story", title: u.r.t, text: u.r.x, qs: qs.map((q) => ({ q: q.q, options: r.shuffle(q.options) })), think: pre ? L.drawStory : L.think[lang], lang, draw: level < 4 }, answers: qs.map((q, i) => `${i + 1}. ${q.options[0]}`) };
    }
    case 4: {
      if (pre) {
        // First letters of the week's words; more from the unit before when there are few.
        const first = (w: string) => w.normalize("NFD")[0].toLowerCase();
        const all = [...words, ...wordsOf(LANGUAGES[subject][level][(unit + 11) % 12])].filter((w) => isPicture(w.m) && canTrace(first(w.w)));
        const rows = [...new Set(all.map((w) => first(w.w)))].slice(0, 3).map((c) => ({ c, words: all.filter((w) => first(w.w) === c).slice(0, 2).map((w) => ({ w: w.w, e: w.m })) }));
        return { ...L.letters, body: { k: "letters", rows, lang }, answers: [] };
      }
      const s = wordGrid(words.map((w) => w.w), r, level < 4 ? 10 : 12);
      const pool = sentences(u.r.x).filter((x) => x.split(" ").length >= 4 && x.split(" ").length <= (level < 4 ? 8 : 13) && !/["«»]/.test(x));
      const js = r.shuffle(pool).slice(0, s ? 3 : 6);
      return { ...L.play, body: { k: "wordplay", grid: s?.grid ?? null, words: s?.placed ?? [], jumbles: js.map((x) => mixed(x.split(" "), r)), lang }, answers: js.map((x, i) => `${i + 1}. ${x}`) };
    }
    default: {
      const [task, starters] = lang === "en" ? theme.we : theme.wf;
      const band = pre || level === 2 ? 0 : level < 6 ? 1 : 2;
      return { ...(pre ? L.drawTell : L.write), body: { k: "write", task, starters: cut(starters), bank: words.map((w) => w.w), check: pre ? [] : [...L.check[lang][band]], lines: pre ? 3 : level < 4 ? 8 : level < 6 ? 12 : 15, draw: level < 3, lang }, answers: [] };
    }
  }
}

// ---------- Discover ----------

const table = (s: string): Table => { const [cols, ...rows] = s.split(";"); return { cols: cut(cols), rows: rows.map((x) => x.split("|").map((c) => c.trim())) }; };
function labPages(lab: Lab): Page[] {
  return [{ title: lab[0], how: D.lab.how, body: { k: "lab", needs: cut(lab[1]).map(bare), steps: cut(lab[2]), table: table(lab[4]), think: lab[3] }, answers: [`${lab[0]}: ${lab[3]}`] }];
}
const bare = (s: string) => s.replace(/^!/, "");

/** Templates to write or colour on, not to cut. */
const FLAT = ["island", "world", "diagram", "plate", "timeline", "scene", "big", "chart", "grid"];

function discoverPages(level: number, unit: number, day: number, t: Theme, r: Rng): Page[] {
  switch (day) {
    case 1: {
      const [title, text, ...qs] = t.fact;
      const q = qs.map(cut);
      return [{ title, how: level < 4 ? D.fact.how : D.fact.older, body: { k: "fact", title, text, qs: q.map((x) => x[0]), draw: level < 4, icon: t.i }, answers: q.map((x, i) => `${i + 1}. ${x[1]}`) }];
    }
    case 2: return labPages(t.lab);
    case 3: {
      const [title, names, list] = t.sort;
      const piles = cut(names);
      const cards = list.split(",").map((c) => { const [w, n] = c.split("="); return { w: w.trim(), n: Number(n) }; });
      return [{ title, how: D.sort.how, cut: level < 5, body: { k: "sort", piles, cards: r.shuffle(cards.map((c) => c.w)), cut: level < 5 }, answers: piles.map((p, i) => `${p}: ${cards.filter((c) => c.n === i).map((c) => c.w).join(", ")}`) }];
    }
    case 4: return [puzzle(level, unit * 2, r)];
    case 5: {
      const [title, needs, steps, tpl] = t.make;
      const at = tpl.indexOf(":");
      const name = at < 0 ? tpl : tpl.slice(0, at);
      return [
        { title, how: D.make.how, body: { k: "make", needs: cut(needs).map(bare), steps: cut(steps), icon: t.i }, answers: [] },
        { title, how: FLAT.includes(name) ? D.mark.how : D.cutout.how, cut: !FLAT.includes(name), body: { k: "template", name, args: at < 0 ? [] : cut(tpl.slice(at + 1)) }, answers: [] },
      ];
    }
    case 6: {
      const [title, list] = t.order;
      const steps = cut(list);
      return [{ title, how: D.order.how, body: { k: "order", steps: mixed(steps, r), icon: t.i }, answers: steps.map((s, i) => `${i + 1}. ${s}`) }];
    }
    case 7: {
      const [title, task, cols, rows] = t.out;
      const c = cut(cols);
      return [{ title, how: D.out.how, body: { k: "out", task, table: { cols: c, rows: rows.split("|").map((x) => [x.trim(), ...Array<string>(c.length - 1).fill("")]) }, icon: t.i }, answers: [] }];
    }
    case 8: return [puzzle(level, unit * 2 + 1, r)];
    case 9: return labPages(t.lab2);
    default: {
      const [title, task, boxes] = t.show;
      return [{ title, how: D.show.how, body: { k: "show", task, boxes: cut(boxes), icon: t.i }, answers: [] }];
    }
  }
}

// ---------- The day ----------

export const hasHour = (level: number) => Boolean(THEMES[level]);
export const themeOf = (level: number, unit: number) => THEMES[level][unit];
const seedOf = (level: number, unit: number, day: number) => 7919 * (level + 1) + 104729 * (unit + 1) + 1299709 * day;

function warmUp(level: number, unit: number, day: number, r: Rng): HourDay["warm"] {
  if (level < 2) return { text: WARM.move[(unit * HOUR_DAYS + day - 1 + level * 7) % WARM.move.length], items: [], answers: [] };
  const seen = new Set<string>();
  const need: Need = { short: true, ok: (q) => !q.options && !q.pic && q.text.includes("?") && q.text.length < 34 && q.a.length < 9 };
  const items: Item[] = [];
  // From one, two and three units back; the level before gives easy ones when a unit has none that are short.
  for (const [l, u] of [before(level, unit, 1), before(level, unit, 2), before(level, unit, 3), [Math.max(2, level - 1), (unit + day) % 12], [Math.max(2, level - 1), (unit + day + 5) % 12], [Math.max(2, level - 1), 1]] as [number, number][]) if (items.length < 8) items.push(...questions(l, u, [0, 1], r, Math.min(3, 8 - items.length), seen, need));
  const out = r.shuffle(items);
  return { text: WARM.sums.t, items: out, answers: [numbered(out).join("   ")] };
}

const ADULT = /^!/;
export function buildDay(level: number, unit: number, day: number): HourDay {
  const theme = themeOf(level, unit);
  const r = rng(seedOf(level, unit, day));
  const maths = mathsPage(level, unit, day, theme, r), lang = languagePage(level, unit, day, theme, r), discover = discoverPages(level, unit, day, theme, r);
  const warm = warmUp(level, unit, day, r);
  const lp = day % 2 ? ("english" as const) : ("french" as const);
  const pages: HourPage[] = [
    { part: "maths", mins: 20, ...maths }, { part: lp, mins: 15, ...lang }, ...discover.map((p): HourPage => ({ part: "discover", mins: 15, ...p })),
  ];
  const raw = day === 2 ? theme.lab : day === 9 ? theme.lab2 : day === 5 ? theme.make : null;
  const life = day === 5 && level < 2 ? cut(theme.life[1]) : [];
  const needs = [...life, ...(raw ? cut(raw[1]) : [])];
  const steps = raw ? cut(raw[2]) : [];
  const usesDice = pages.some((p) => p.body.k === "board");
  // One minute of the language that has no page today.
  const other = day % 2 ? "french" : "english";
  const three = r.shuffle(wordsOf(LANGUAGES[other][level][unit])).slice(0, 3);
  // Long meanings take two lines each, so two words are enough.
  const ow = three.reduce((n, w) => n + w.w.length + w.m.length, 0) > 105 ? three.slice(0, 2) : three;
  return {
    level, unit, day, n: unit * HOUR_DAYS + day, theme: theme.t, icon: theme.i, title: discover[0].title, pages,
    needs: [...new Set([...(usesDice ? ["a dice", "2 buttons"] : []), ...needs.map(bare)])],
    adult: [...needs, ...steps].some((s) => ADULT.test(s)),
    plan: [
      { part: "warm", mins: 5, title: H.warmTitle, how: level < 2 ? warm.text : WARM.sums.h },
      { part: "maths", mins: 20, title: maths.title, how: maths.how === M.life.title ? D.make.how : maths.how },
      { part: lp, mins: 15, title: lang.title, how: lang.how },
      { part: "discover", mins: 15, title: discover[0].title, how: discover[0].how },
      { part: "end", mins: 5, title: H.endTitle, how: H.rate },
    ],
    warm, say: { lang: day % 2 ? "fr" : "en", words: ow.map(({ w, m }) => (isPicture(m) ? `${w} ${m}` : `${w} (${m.replace(/\ufe0f?\u20e3/g, "")})`)) },
    tip: day % 2 ? MATHS[level][unit].tip : LANGUAGES[lp][level][unit].tip,
  };
}

/** The ten days of a unit in short, for the opening page and the list on the site. */
export function unitDays(level: number, unit: number): { day: number; n: number; maths: string; language: string; discover: string; needs: string[] }[] {
  return Array.from({ length: HOUR_DAYS }, (_, i) => {
    const d = buildDay(level, unit, i + 1);
    return { day: i + 1, n: d.n, maths: d.plan[1].title, language: `${H.parts[d.plan[2].part as "english"]}: ${d.plan[2].title}`, discover: d.title, needs: d.needs };
  });
}
