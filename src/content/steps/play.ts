// Play and practise: three games made from the unit a child is on, for the tablet. They are
// extra practice: nothing is recorded and the plan does not move. Server only.
import { LANGUAGES, skillUnits } from "./index";
import { buildSheet, pathOf, wordsOf } from "./engine";
import { isPicture } from "./mark";
import { rng, type Lang, type Pic, type Question, type Rng, type StepsSubject } from "./types";

export type PlayCard = { text: string; pic?: Pic; /** What to do with it, when the card alone does not say. */ hint?: string };
export type PlaySet = {
  title: string; lang: Lang;
  /** Memory pairs: a card and its partner. */
  pairs: [PlayCard, string][];
  /** Right or wrong: a card with an answer that is right or not, and the right one. */
  judge: { card: PlayCard; shown: string; right: boolean; a: string }[];
  /** Ten quick questions. */
  quick: Question[];
};

const flat = (s: string) => s.toLowerCase().replace(/\s+/g, "");
const sumText = (col: number[]) => col.map((n, i) => (i === 0 ? String(n) : n < 0 ? `− ${-n}` : `+ ${n}`)).join(" ");
const cardOf = (q: Question): PlayCard => ({ text: q.show ?? (q.col ? sumText(q.col) : q.pic ? "" : q.p), pic: q.pic, ...((q.show || q.pic) && !q.col && q.p.length <= 70 ? { hint: q.p } : {}) });
/** Questions that fit on a small card: something short to read or look at, one short answer. */
const fits = (q: Question) =>
  (q.kind === "type" || q.kind === "beads" || (q.kind === "choice" && Boolean(q.show || q.pic) && !/^Tap\b/.test(q.p))) &&
  !q.hear && !q.flash && q.a.length <= 18 && !isPicture(q.a) && cardOf(q).text.length <= 44 && (q.pic || cardOf(q).text.length > 0);

function skillPool(subject: StepsSubject, level: number, unit: number, r: Rng, n: number): Question[] {
  const [a, b] = skillUnits(subject)![level][unit].s;
  const out: Question[] = [];
  const key = (x: Question) => `${cardOf(x).text}|${JSON.stringify(x.pic ?? "")}`;
  for (let i = 0; i < n * 10 && out.length < n; i++) {
    const q = (i % 2 ? b : a).g(r);
    if (!fits(q) || out.some((x) => key(x) === key(q) || flat(x.a) === flat(q.a))) continue;
    out.push(q);
  }
  return out;
}
/** A believable wrong answer: a near number, or the answer of another card. */
function wrongFor(q: { a: string; options?: string[] }, others: string[], r: Rng): string | null {
  if (q.options) return r.pick(q.options.filter((o) => o !== q.a)) ?? null;
  if (/^-?\d+(\.\d+)?$/.test(q.a)) {
    const a = Number(q.a);
    const near = r.shuffle([1, -1, 2, 10, -10]).map((d) => String(Number((a + d).toFixed(4)))).filter((x) => !(a >= 0 && Number(x) < 0));
    return near[0] ?? null;
  }
  const rest = others.filter((o) => flat(o) !== flat(q.a));
  return rest.length ? r.pick(rest) : null;
}

const playable = (q: Question) => q.kind === "choice" || q.kind === "type" || q.kind === "tiles" || q.kind === "beads";

export function buildPlay(level: number, subject: StepsSubject, unit: number, seed: number): PlaySet {
  const r = rng(seed);
  const path = pathOf(subject);
  const stepOf = (kind: string, skill?: number) => path.findIndex((s) => s.kind === kind && s.units.length === 1 && s.units[0] === unit && (skill === undefined || s.skill === skill));
  if (subject === "english" || subject === "french") {
    const u = LANGUAGES[subject][level][unit];
    const words = wordsOf(u).filter((w, i, all) => all.findIndex((x) => x.w === w.w || x.m === w.m) === i).filter((w) => w.m.length <= 40);
    const six = r.shuffle(words).slice(0, 6);
    const pairs = six.map((w): [PlayCard, string] => [{ text: w.w }, w.m]);
    const judge = r.shuffle(words).slice(0, 8).flatMap((w, i) => {
      const right = i % 2 === 0;
      const shown = right ? w.m : wrongFor({ a: w.m }, words.map((x) => x.m), r);
      return shown ? [{ card: { text: w.w }, shown, right, a: w.m }] : [];
    });
    const quick = r.shuffle([...buildSheet(level, subject, stepOf("words"), seed).questions, ...buildSheet(level, subject, stepOf("grammar"), seed + 1).questions].filter(playable)).slice(0, 10);
    return { title: u.t, lang: subject === "french" ? "fr" : "en", pairs, judge: r.shuffle(judge), quick };
  }
  const pool = skillPool(subject, level, unit, r, 8);
  const pairs = pool.slice(0, 6).map((q): [PlayCard, string] => [cardOf(q), q.a]);
  const judge = pool.flatMap((q, i) => {
    const right = i % 2 === 0;
    const shown = right ? q.a : wrongFor(q, pool.map((x) => x.a), r);
    return shown ? [{ card: cardOf(q), shown, right, a: q.a }] : [];
  });
  const quick = [...buildSheet(level, subject, stepOf("practise", 0), seed).questions, ...buildSheet(level, subject, stepOf("practise", 1), seed + 1).questions].filter(playable);
  return { title: skillUnits(subject)![level][unit].t, lang: "en", pairs, judge: r.shuffle(judge), quick: r.shuffle(quick).slice(0, 10) };
}
