// Turns a Prof Lakaz maths skill into a question with four options, always the same one for a seed.
import { MATHS } from "@/content/steps/index";
import { isPicture, isRight } from "@/content/steps/mark";
import { rng, type Question, type Rng } from "@/content/steps/types";

export type SkillRef = [level: number, unit: number, skill: 0 | 1];
export const skillOf = ([l, u, s]: SkillRef) => MATHS[l][u].s[s];

const NUMBER = /^(\D*?)(-?\d{1,3}(?: \d{3})+|-?\d+(?:\.\d+)?)(\D*)$/;
const spaced = (n: string) => n.replace(/\B(?=(\d{3})+$)/g, " ");
/** The value of "3/4", "1 1/2", "0.5" or "12", so two forms of one number are never both offered. */
function value(s: string): number | null {
  const t = s.replace(/−/g, "-").trim();
  const m = /^(-?)(?:(\d+) )?(\d+)\/(\d+)$/.exec(t);
  if (m) return (m[1] ? -1 : 1) * (Number(m[2] ?? 0) + Number(m[3]) / Number(m[4]));
  return /^-?\d+(\.\d+)?$/.test(t.replace(/ /g, "")) ? Number(t.replace(/ /g, "")) : null;
}
const shape = (s: string) => s.replace(/\d+/g, "0");

/** Three believable wrong answers: slips on the number, then answers to other questions of the skill. */
function wrongFor(q: Question, make: (r: Rng) => Question, r: Rng): string[] {
  const out: string[] = [];
  const add = (c: string) => {
    const v = value(c), a = value(q.a);
    if (out.length < 3 && c && c !== q.a && !out.includes(c) && !isRight(q, c) && !(v !== null && a !== null && Math.abs(v - a) < 1e-9) && !out.some((o) => value(o) !== null && value(o) === v)) out.push(c);
  };
  const m = NUMBER.exec(q.a);
  if (m) {
    const [, before, digits, after] = m;
    const bare = digits.replace(/ /g, "");
    const n = Number(bare), places = bare.split(".")[1]?.length ?? 0, unit = 10 ** -places;
    const size = Math.abs(n) / unit;
    const slips = [unit, -unit, 2 * unit, ...(size >= 12 ? [10 * unit, -10 * unit] : [-2 * unit, 3 * unit]), ...(size >= 100 ? [100 * unit, -100 * unit] : [])].map((d) => n + d);
    if (places) slips.push(n * 10, n / 10);
    if (/^\d\d$/.test(bare) && bare[0] !== bare[1] && bare[1] !== "0") slips.push(Number(bare[1] + bare[0]));
    if (/[-−]/.test(`${q.show ?? ""}${q.p}`) && n !== 0) slips.push(-n);
    for (const s of r.shuffle(slips)) {
      if (n >= 0 && s < 0 && s !== -n) continue;
      const t = String(Number(s.toFixed(places + 1)));
      add(`${before}${digits.includes(" ") ? spaced(t) : t}${after}`);
    }
  }
  // The same kind of answer first ("3/4" beside "5/8"), then any answer of the skill.
  const others = Array.from({ length: 40 }, () => make(r)).filter((x) => x.kind === q.kind && x.p === q.p).map((x) => x.a);
  for (const c of others) if (shape(c) === shape(q.a)) add(c);
  for (const c of others) add(c);
  return out;
}

export type Made = { q: string; show?: string; pic?: Question["pic"]; options: string[]; why: string };
const usable = (q: Question) => (q.kind === "choice" || q.kind === "type") && !q.hear && !q.flash && !q.col && q.a.length <= 60;

/** A question from a skill, options[0] the right one. Null for skills done only by hand (tracing, building). */
export function makeFrom(ref: SkillRef, seed: number): Made | null {
  const skill = skillOf(ref);
  const r = rng(seed);
  for (let t = 0; t < 30; t++) {
    const q = skill.g(r);
    if (!usable(q)) continue;
    const wrong = q.kind === "choice" ? q.options!.filter((o) => o !== q.a) : wrongFor(q, skill.g, r);
    if (wrong.length < (q.kind === "choice" ? 1 : 2)) continue;
    return { q: q.p, show: q.show, pic: q.pic, options: [q.a, ...wrong], why: q.how };
  }
  return null;
}
const works = new Map<string, boolean>();
export function canMake(ref: SkillRef): boolean {
  const k = ref.join(".");
  if (!works.has(k)) works.set(k, [1, 2, 3].every((s) => makeFrom(ref, s * 7919) !== null));
  return works.get(k)!;
}

/** Two worked examples for the board. */
export function examplesOf(ref: SkillRef): Question[] {
  const skill = skillOf(ref);
  const r = rng(41 + ref[0] * 100 + ref[1] * 10 + ref[2]);
  const out: Question[] = [];
  for (let t = 0; t < 30 && out.length < 2; t++) {
    const q = skill.g(r);
    if (q.kind !== "trace" && q.kind !== "match" && !q.hear && !out.some((x) => x.p === q.p && x.show === q.show && x.a === q.a)) out.push(q);
  }
  return out;
}
export { isPicture };
