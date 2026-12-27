// Makers of maths questions. Each returns a maker for a range, so the level files stay
// short. Every answer is worked out by the code, and every question says how it is done.

import type { Pic, Question, Rng } from "../types";

export type Maker = (r: Rng) => Question;

const THINGS = ["🍎", "🐟", "⭐", "🚗", "🌸", "🥭", "🐢", "🎈", "🍌", "🐦"];
const NAMES = ["Asha", "Ryan", "Zara", "Kevin", "Nadia", "Yash", "Chloe", "Imran", "Mei", "Louis"];

/** Tidy number text: no floating-point tails, a proper minus sign is not used so answers can be typed. */
export function fmt(n: number, dp = 6): string {
  return String(Number(n.toFixed(dp)));
}
/** 12500 -> "12 500" as in Mauritian schoolbooks. */
export const big = (n: number) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(n));
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b);
/** A fraction in its simplest form, as text ("3/4", "2"). */
export function frac(n: number, d: number): string {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1;
  return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`;
}
const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", n: "ⁿ" };
export const sup = (n: number | string) => [...String(n)].map((c) => SUP[c] ?? c).join("");
/** "+ 3" or "- 3" for joining terms. */
export const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
/** A coefficient with its letter: 1x -> "x", -1x -> "-x". */
export const co = (n: number, x: string) => (n === 1 ? x : n === -1 ? `-${x}` : `${n}${x}`);
/** "3x² - 2x + 5" from [[3,"x²"],[-2,"x"],[5,""]], dropping zero terms. */
export function poly(terms: [number, string][]): string {
  const t = terms.filter(([n]) => n !== 0);
  if (!t.length) return "0";
  return t.map(([n, x], i) => {
    const mag = x && Math.abs(n) === 1 ? x : `${fmt(Math.abs(n))}${x}`;
    return i === 0 ? (n < 0 ? `-${mag}` : mag) : n < 0 ? ` - ${mag}` : ` + ${mag}`;
  }).join("");
}

/** Key in the answer. */
export function type(p: string, show: string | undefined, a: number | string, how: string, more: Partial<Question> = {}): Question {
  return { p, show, kind: "type", a: typeof a === "number" ? fmt(a) : a, how, ...more };
}
/** Tap the answer. Wrong answers that equal the right one, or repeat, are dropped. */
export function choice(r: Rng, p: string, show: string | undefined, a: number | string, wrong: (number | string)[], how: string, more: Partial<Question> = {}): Question {
  const right = typeof a === "number" ? fmt(a) : a;
  const others = [...new Set(wrong.map((w) => (typeof w === "number" ? fmt(w) : w)))].filter((w) => w !== right).slice(0, 3);
  return { p, show, kind: "choice", a: right, options: r.shuffle([right, ...others]), how, ...more };
}
/** Three believable wrong numbers near the right one. */
export function near(r: Rng, a: number, min = 0, step = 1): number[] {
  const out: number[] = [];
  for (const d of r.shuffle([1, -1, 2, -2, 3])) if (a + d * step >= min) out.push(a + d * step);
  return out.slice(0, 3);
}

// ---------- Early years ----------

export const count = (lo: number, hi: number): Maker => (r) => {
  const n = r.int(lo, hi);
  return choice(r, "How many can you count?", undefined, n, near(r, n, 1), `Touch each one and count: ${Array.from({ length: n }, (_, i) => i + 1).join(", ")}.`, { pic: { k: "count", e: r.pick(THINGS), n } });
};
export const groupOf = (lo: number, hi: number): Maker => (r) => {
  const n = r.int(lo, hi);
  const e = r.pick(THINGS);
  const opts = [n, ...near(r, n, 1).slice(0, 2)];
  return choice(r, `Tap the group of ${n}.`, undefined, e.repeat(n), opts.slice(1).map((k) => e.repeat(k)), `Count each group. The one with ${n} is right.`, { say: `Tap the group of ${n}.` });
};
export const numeral = (lo: number, hi: number): Maker => (r) => {
  const n = r.int(lo, hi);
  return choice(r, "Listen. Tap the number you hear.", undefined, n, near(r, n, 0), `This is ${n}.`, { hear: { text: String(n), lang: "en" } });
};
export const trace = (glyphs: string[]): Maker => (r) => {
  const g = r.pick(glyphs);
  return { p: `Trace the ${/\d/.test(g) ? "number" : "letter"} ${g} with your finger.`, show: g, kind: "trace", a: g, how: `Start at the top and go slowly. That is ${g}.` };
};
export const COLOURS: [string, string][] = [["red", "🟥"], ["blue", "🟦"], ["green", "🟩"], ["yellow", "🟨"], ["orange", "🟧"], ["purple", "🟪"], ["brown", "🟫"], ["black", "⬛"]];
export const colour: Maker = (r) => {
  const [c, ...o] = r.shuffle(COLOURS);
  return choice(r, `Tap ${c[0]}.`, undefined, c[1], o.slice(0, 2).map((x) => x[1]), `This one is ${c[0]}.`);
};
const SHAPES: Record<string, number> = { circle: 0, triangle: 3, square: 4, rectangle: 4, pentagon: 5, hexagon: 6, octagon: 8 };
export const shape = (names: string[]): Maker => (r) => {
  const [s, ...o] = r.shuffle(names);
  const n = SHAPES[s];
  return choice(r, "What shape is this?", undefined, s, o, n ? `It has ${n} straight sides${s === "square" ? ", all the same length" : s === "rectangle" ? ", two long and two short" : ""}, so it is a ${s}.` : "It is round, with no corners: a circle.", { pic: { k: "shape", s } });
};
export const sides = (names: string[]): Maker => (r) => {
  const s = r.pick(names);
  return type("How many sides does this shape have?", undefined, SHAPES[s], `Go round the shape and count: this ${s} has ${SHAPES[s]} sides.`, { pic: { k: "shape", s } });
};
const BIG_SMALL: [string, string, string][] = [["🐘", "🐭", "animal"], ["🐋", "🐟", "sea animal"], ["🚌", "🚲", "thing on the road"], ["🌳", "🌸", "plant"], ["🏠", "🔑", "thing"], ["🐄", "🐝", "animal"], ["🚢", "⚽", "thing"], ["🦒", "🐸", "animal"]];
export const bigSmall: Maker = (r) => {
  const [b, s, what] = r.pick(BIG_SMALL);
  const bigger = r.chance(0.5);
  return choice(r, `Tap the ${bigger ? "big" : "small"} ${what}.`, undefined, bigger ? b : s, [bigger ? s : b], `In real life ${b} is much bigger than ${s}.`, { say: `Tap the ${bigger ? "big" : "small"} ${what}.` });
};
export const moreFewer = (hi: number): Maker => (r) => {
  const a = r.int(1, hi - 1), b = r.int(a + 1, hi), e = r.pick(THINGS), more = r.chance(0.5);
  return choice(r, `Tap the group with ${more ? "more" : "fewer"}.`, undefined, e.repeat(more ? b : a), [e.repeat(more ? a : b)], `${b} is more than ${a}.`, { say: `Tap the group with ${more ? "more" : "fewer"}.` });
};
export const oddOne: Maker = (r) => {
  const [a, b] = r.shuffle(THINGS);
  const at = r.int(0, 3);
  return choice(r, "Which one is different?", Array.from({ length: 4 }, (_, i) => (i === at ? b : a)).join(" "), b, [a], "Three are the same and one is different.", { say: "Which one is different?" });
};
export const pattern = (kind: "AB" | "ABB" | "ABC"): Maker => (r) => {
  const [a, b, c] = r.shuffle(["🔴", "🔵", "🟡", "🟢", "🟣"]);
  const unit = kind === "AB" ? [a, b] : kind === "ABB" ? [a, b, b] : [a, b, c];
  const len = unit.length * 2 + r.int(0, unit.length - 1);
  const at = (i: number) => unit[i % unit.length];
  return choice(r, "What comes next in the pattern?", `${Array.from({ length: len }, (_, i) => at(i)).join(" ")} ❓`, at(len), [a, b, c], `The part that repeats is ${unit.join(" ")}.`, { say: "What comes next in the pattern?" });
};
export const next = (lo: number, hi: number, step = 1): Maker => (r) => {
  const s = lo + step * r.int(0, Math.max(0, Math.floor((hi - lo) / step) - 3));
  const a = s + 3 * step;
  return type("What number comes next?", `${s}, ${s + step}, ${s + 2 * step}, ?`, a, step === 1 ? `Count on by one: ${s + 2}, ${a}.` : `Each number is ${Math.abs(step)} ${step < 0 ? "less" : "more"}: ${s + 2 * step} ${step < 0 ? "-" : "+"} ${Math.abs(step)} = ${a}.`);
};
export const before = (lo: number, hi: number): Maker => (r) => {
  const n = r.int(lo + 1, hi);
  return type(`Which number comes just before ${n}?`, `? , ${n}`, n - 1, `Count back one from ${n}: ${n - 1}.`);
};
export const between = (lo: number, hi: number): Maker => (r) => {
  const n = r.int(lo + 1, hi - 1);
  return type("Which number goes in the middle?", `${n - 1}, ? , ${n + 1}`, n, `Count: ${n - 1}, ${n}, ${n + 1}.`);
};
export const countBack = (hi: number): Maker => (r) => {
  const s = r.int(4, hi);
  return type("Count back. What comes next?", `${s}, ${s - 1}, ${s - 2}, ?`, s - 3, `Counting back takes one away each time: ${s - 2} - 1 = ${s - 3}.`);
};
export const picAdd = (total: number): Maker => (r) => {
  const a = r.int(1, total - 1), b = r.int(1, total - a), e = r.pick(THINGS);
  return type("How many altogether?", `${a} + ${b} = ?`, a + b, `Count them all: ${a} and ${b} more makes ${a + b}.`, { pic: { k: "groups", e, n: [a, b], op: "+" } });
};
export const picSub = (total: number): Maker => (r) => {
  const a = r.int(2, total), b = r.int(1, a - 1);
  return type("How many are left?", `${a} - ${b} = ?`, a - b, `Start with ${a}. ${b} are crossed out. ${a - b} are left.`, { pic: { k: "cross", e: r.pick(THINGS), n: a, off: b } });
};
export const plusN = (hi: number, ns: number[]): Maker => (r) => {
  const b = r.pick(ns), a = r.int(1, hi - b);
  return type("Add.", `${a} + ${b} = ?`, a + b, `Start at ${a} and count on ${b}: ${Array.from({ length: b }, (_, i) => a + i + 1).join(", ")}.`);
};
export const minusN = (hi: number, ns: number[]): Maker => (r) => {
  const b = r.pick(ns), a = r.int(b + 1, hi);
  return type("Take away.", `${a} - ${b} = ?`, a - b, `Start at ${a} and count back ${b}: ${Array.from({ length: b }, (_, i) => a - i - 1).join(", ")}.`);
};

// ---------- Number ----------

export const compare = (lo: number, hi: number): Maker => (r) => {
  const a = r.int(lo, hi);
  let b = r.int(lo, hi);
  if (a === b) b = a === hi ? a - 1 : a + 1;
  const most = r.chance(0.5);
  const right = most ? Math.max(a, b) : Math.min(a, b);
  return choice(r, `Which number is ${most ? "bigger" : "smaller"}?`, undefined, right, [a, b], `Compare the digits from the left. ${Math.max(a, b)} is bigger than ${Math.min(a, b)}.`);
};
export const order = (lo: number, hi: number): Maker => (r) => {
  const set = new Set<number>();
  while (set.size < 4) set.add(r.int(lo, hi));
  const s = [...set].sort((a, b) => a - b).map(String);
  return { p: "Put the numbers in order, smallest first.", kind: "tiles", tiles: r.shuffle(s), a: s.join(" "), join: " ", how: `Find the smallest each time: ${s.join(", ")}.` };
};
const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands"];
export const placeValue = (digits: number): Maker => (r) => {
  const ds = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, digits);
  const n = Number(ds.join("")), i = r.int(0, digits - 1);
  const pow = digits - 1 - i, val = ds[i] * 10 ** pow;
  if (r.chance(0.5)) return choice(r, `In ${big(n)}, what is the digit ${ds[i]} worth?`, big(n), big(val), [0, 1, 2, 3].filter((p) => p !== pow).map((p) => big(ds[i] * 10 ** p)), `The ${ds[i]} is in the ${PLACES[pow]} place, so it is worth ${big(val)}.`);
  return type(`Which digit is in the ${PLACES[pow]} place?`, big(n), ds[i], `Count the places from the right: ones, tens, hundreds... The ${PLACES[pow]} digit is ${ds[i]}.`);
};
export const tensOnes = (hi: number): Maker => (r) => {
  const n = r.int(11, hi), t = Math.floor(n / 10), o = n % 10;
  return type("What number is this?", `${t} ${t === 1 ? "ten" : "tens"} and ${o} ${o === 1 ? "one" : "ones"}`, n, `${t} tens is ${t * 10}. ${t * 10} + ${o} = ${n}.`);
};
export const round = (max: number, to: number[]): Maker => (r) => {
  const t = r.pick(to);
  let n = r.int(t + 1, max);
  if (n % t === 0) n++;
  const down = Math.floor(n / t) * t, a = n % t >= t / 2 ? down + t : down;
  return type(`Round to the nearest ${big(t)}.`, big(n), a, `${big(n)} is between ${big(down)} and ${big(down + t)}. It is ${n % t >= t / 2 ? "halfway or more, so round up" : "less than halfway, so round down"} to ${big(a)}.`);
};
export const evenOdd = (hi: number): Maker => (r) => {
  const n = r.int(2, hi), even = n % 2 === 0;
  return choice(r, "Is this number even or odd?", String(n), even ? "even" : "odd", [even ? "odd" : "even"], `Look at the last digit: ${n % 10}. ${even ? "0, 2, 4, 6 and 8 are even." : "1, 3, 5, 7 and 9 are odd."}`);
};

const colHow = (a: number, b: number, op: "+" | "-") =>
  op === "+"
    ? a < 20 && b < 20 && a % 10 + (b % 10) >= 10 && a < 10 ? `Make ten first: ${a} + ${10 - a} = 10, then add the other ${b - (10 - a)}: ${a + b}.` : a >= 10 || b >= 10 ? `Add the ones first, then the tens${a > 99 || b > 99 ? ", then the hundreds" : ""}. ${a % 10 + (b % 10) >= 10 ? "Carry one ten. " : ""}${a} + ${b} = ${a + b}.` : `Start at ${Math.max(a, b)} and count on ${Math.min(a, b)}: ${a + b}.`
    : a >= 20 ? `Take away the ones first, then the tens${a > 99 ? ", then the hundreds" : ""}. ${a % 10 < b % 10 ? "There are not enough ones, so borrow a ten. " : ""}Check: ${a - b} + ${b} = ${a}.` : `Think: ${b} and how many more makes ${a}? ${a - b}, because ${b} + ${a - b} = ${a}.`;
/** Addition. carry: true needs carrying in the ones, false never carries, undefined either. */
export const add = (loA: number, hiA: number, loB: number, hiB: number, o: { carry?: boolean; max?: number } = {}): Maker => (r) => {
  for (let i = 0; ; i++) {
    const a = r.int(loA, hiA), b = r.int(loB, hiB);
    const c = [1, 10, 100].some((p) => (Math.floor(a / p) % 10) + (Math.floor(b / p) % 10) >= 10);
    if (i < 200 && ((o.carry !== undefined && c !== o.carry) || (o.max && a + b > o.max))) continue;
    return type("Add.", `${big(a)} + ${big(b)} = ?`, a + b, colHow(a, b, "+"));
  }
};
export const sub = (loA: number, hiA: number, loB: number, hiB: number, o: { borrow?: boolean } = {}): Maker => (r) => {
  for (let i = 0; ; i++) {
    const a = r.int(loA, hiA), b = r.int(loB, Math.min(hiB, a));
    const c = [1, 10, 100].some((p) => Math.floor(a / p) % 10 < Math.floor(b / p) % 10);
    if (i < 200 && (a - b < 1 || (o.borrow !== undefined && c !== o.borrow))) continue;
    return type("Take away.", `${big(a)} - ${big(b)} = ?`, a - b, colHow(a, b, "-"));
  }
};
export const addTens = (r: Rng): Question => {
  const b = 10 * r.int(1, 6), a = r.int(11, 99 - b);
  return type("Add the tens.", `${a} + ${b} = ?`, a + b, `The ones stay the same. Add the tens: ${Math.floor(a / 10)} tens + ${b / 10} tens = ${Math.floor(a / 10) + b / 10} tens.`);
};
export const subTens = (r: Rng): Question => {
  const a = r.int(31, 99), b = 10 * r.int(1, Math.floor(a / 10) - 1);
  return type("Take away the tens.", `${a} - ${b} = ?`, a - b, `The ones stay the same. Take away the tens: ${Math.floor(a / 10)} tens - ${b / 10} tens = ${Math.floor(a / 10) - b / 10} tens.`);
};
export const bond = (total: number): Maker => (r) => {
  const a = r.int(0, total);
  return type(`What goes with ${a} to make ${total}?`, `${a} + ? = ${total}`, total - a, `${a} and ${total - a} make ${total}.`);
};
export const doubles = (hi: number): Maker => (r) => {
  const a = r.int(1, hi);
  return type("Double it.", `${a} + ${a} = ?`, 2 * a, `Double ${a} is ${2 * a}.`);
};
export const missing = (hi: number): Maker => (r) => {
  const a = r.int(2, hi - 2), b = r.int(1, hi - a), t = a + b;
  return r.chance(0.5)
    ? type("Find the missing number.", `${a} + ? = ${t}`, b, `${t} - ${a} = ${b}.`)
    : type("Find the missing number.", `${t} - ? = ${a}`, b, `${t} - ${a} = ${b}.`);
};
export const addThree = (hi: number): Maker => (r) => {
  const a = r.int(1, hi), b = r.int(1, hi), c = r.int(1, hi);
  return type("Add the three numbers.", `${a} + ${b} + ${c} = ?`, a + b + c, `Add two first: ${a} + ${b} = ${a + b}. Then ${a + b} + ${c} = ${a + b + c}.`);
};
export const times = (tables: number[], hi = 10): Maker => (r) => {
  const t = r.pick(tables), n = r.int(1, hi);
  const [x, y] = r.chance(0.5) ? [t, n] : [n, t];
  return type("Multiply.", `${x} × ${y} = ?`, t * n, n > 1 ? `${n} groups of ${t}: ${t} × ${n - 1} = ${t * (n - 1)}, and one more ${t} makes ${t * n}.` : `One group of ${t} is just ${t}.`);
};
export const divide = (tables: number[], hi = 10): Maker => (r) => {
  const t = r.pick(tables), n = r.int(1, hi);
  return type("Divide.", `${t * n} ÷ ${t} = ?`, n, `Think: ${t} times what makes ${t * n}? ${t} × ${n} = ${t * n}, so the answer is ${n}.`);
};
export const share = (by: number[], hi: number): Maker => (r) => {
  const b = r.pick(by), n = r.int(1, hi);
  return type(`Share ${b * n} sweets equally between ${b} children. How many each?`, `${b * n} ÷ ${b} = ?`, n, `Give one each until none are left. ${b} × ${n} = ${b * n}, so each child gets ${n}.`);
};
export const mult = (loA: number, hiA: number, loB: number, hiB: number): Maker => (r) => {
  const a = r.int(loA, hiA), b = r.int(loB, hiB);
  const how = b < 10
    ? `Split ${a}: ${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b} and ${a % 10} × ${b} = ${(a % 10) * b}. Together: ${a * b}.`
    : `${a} × ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10} and ${a} × ${b % 10} = ${a * (b % 10)}. Add them: ${a * b}.`;
  return type("Multiply.", `${a} × ${b} = ?`, a * b, how);
};
export const divExact = (loQ: number, hiQ: number, loB: number, hiB: number): Maker => (r) => {
  const q = r.int(loQ, hiQ), b = r.int(loB, hiB);
  return type("Divide.", `${big(q * b)} ÷ ${b} = ?`, q, `Work from the left, one digit at a time. Check: ${q} × ${b} = ${big(q * b)}.`);
};
export const divRem = (loQ: number, hiQ: number, loB: number, hiB: number): Maker => (r) => {
  const q = r.int(loQ, hiQ), b = r.int(loB, hiB), rem = r.int(1, b - 1), n = q * b + rem;
  return type(`${n} ÷ ${b} is ${q} remainder what?`, `${n} ÷ ${b} = ${q} r ?`, rem, `${q} × ${b} = ${q * b}. ${n} - ${q * b} = ${rem} left over.`);
};
export const story = (kind: "add" | "sub" | "mul" | "div" | "two", hi: number): Maker => (r) => {
  const who = r.pick(NAMES), [, plural] = r.pick([["mango", "mangoes"], ["sticker", "stickers"], ["shell", "shells"], ["marble", "marbles"], ["book", "books"], ["lychee", "lychees"]] as const);
  if (kind === "add") {
    const a = r.int(2, hi - 2), b = r.int(1, hi - a);
    return type(`${who} has ${a} ${plural} and gets ${b} more. How many now?`, undefined, a + b, `"More" means add: ${a} + ${b} = ${a + b}.`);
  }
  if (kind === "sub") {
    const a = r.int(4, hi), b = r.int(1, a - 2);
    return type(`${who} has ${a} ${plural} and gives away ${b}. How many are left?`, undefined, a - b, `Giving away means take away: ${a} - ${b} = ${a - b}.`);
  }
  if (kind === "mul") {
    const a = r.int(2, 10), b = r.int(3, hi);
    return type(`There are ${a} boxes with ${b} ${plural} in each. How many ${plural} altogether?`, undefined, a * b, `${a} groups of ${b}: ${a} × ${b} = ${a * b}.`);
  }
  if (kind === "div") {
    const a = r.int(2, 9), b = r.int(2, hi);
    return type(`${who} packs ${a * b} ${plural} equally into ${a} bags. How many in each bag?`, undefined, b, `Sharing equally means divide: ${a * b} ÷ ${a} = ${b}.`);
  }
  const n = r.int(2, 6), c = r.int(3, hi), pay = Math.ceil((n * c + 1) / 50) * 50;
  return type(`${who} buys ${n} pens at Rs ${c} each and pays with Rs ${pay}. How much change, in rupees?`, undefined, pay - n * c, `Step 1: ${n} × ${c} = Rs ${n * c}. Step 2: ${pay} - ${n * c} = Rs ${pay - n * c}.`);
};
export const mix = (...makers: Maker[]): Maker => (r) => r.pick(makers)(r);

// ---------- Measures, time, money, shape ----------

const timeText = (h: number, m: number) => `${h}:${String(m).padStart(2, "0")}`;
export const clock = (mins: number[]): Maker => (r) => {
  const h = r.int(1, 12), m = r.pick(mins), nh = (h % 12) + 1, ph = ((h + 10) % 12) + 1;
  const words = m === 0 ? `The long hand is on 12 and the short hand is on ${h}: ${h} o'clock.` : m === 30 ? `The long hand is on 6, so it is half past. The short hand has just passed ${h}: half past ${h}.` : `The long hand points to ${m / 5}: count in fives to get ${m} minutes. The short hand is past ${h}.`;
  return choice(r, "What time is it?", undefined, timeText(h, m), [timeText(nh, m), timeText(ph, m), timeText(h, (m + (m === 0 ? 30 : 60 - 2 * m || 15) + 60) % 60)], words, { pic: { k: "clock", h, m } });
};
export const duration = (r: Rng): Question => {
  const h = r.int(8, 15), m = 5 * r.int(0, 11), d = 5 * r.int(3, 20), end = h * 60 + m + d;
  return type(`A lesson starts at ${timeText(h, m)} and ends at ${timeText(Math.floor(end / 60), end % 60)}. How many minutes long is it?`, undefined, d, `Count on from ${timeText(h, m)} to the next hour, then to ${timeText(Math.floor(end / 60), end % 60)}: ${d} minutes.`);
};
export const coins = (vals: number[], n: number): Maker => (r) => {
  const c = Array.from({ length: r.int(2, n) }, () => r.pick(vals)).sort((a, b) => b - a), t = c.reduce((x, y) => x + y, 0);
  return type("How many rupees altogether?", c.map((v) => `Rs ${v}`).join(" + "), t, `Start with the biggest and count on: ${c.join(" + ")} = ${t} rupees.`);
};
export const change = (r: Rng): Question => {
  const pay = r.pick([20, 25, 50, 100]), cost = r.int(3, pay - 1);
  return type(`A toy costs Rs ${cost}. You pay Rs ${pay}. How much change, in rupees?`, undefined, pay - cost, `Count up from ${cost} to ${pay}: ${pay} - ${cost} = ${pay - cost}.`);
};
export const measureWords: Maker = (r) => {
  const [q, a, b] = r.pick([["Which is longer?", "a bus 🚌", "a pencil ✏️"], ["Which is heavier?", "a cow 🐄", "a chicken 🐔"], ["Which is taller?", "a tree 🌳", "a flower 🌷"], ["Which is shorter?", "a spoon 🥄", "a ladder 🪜"], ["Which is lighter?", "a feather 🪶", "a brick 🧱"], ["Which holds more water?", "a bucket 🪣", "a cup ☕"], ["Which is longer?", "a snake 🐍", "a worm 🪱"], ["Which is heavier?", "a car 🚗", "a ball ⚽"]] as const);
  return choice(r, q, undefined, a, [b], `Picture them side by side: ${a} is the answer.`);
};
export const convert = (sets: [string, string, number][]): Maker => (r) => {
  const [bigU, smallU, k] = r.pick(sets), n = r.int(2, 12), one = bigU.replace(/([a-z]{3,})s$/, "$1");
  return r.chance(0.5)
    ? type(`How many ${smallU} are there in ${n} ${bigU}?`, `${n} ${bigU} = ? ${smallU}`, n * k, `1 ${one} = ${k} ${smallU}, so ${n} × ${k} = ${n * k}.`)
    : type(`How many ${bigU} are there in ${big(n * k)} ${smallU}?`, `${big(n * k)} ${smallU} = ? ${bigU}`, n, `${k} ${smallU} = 1 ${one}, so ${big(n * k)} ÷ ${k} = ${n}.`);
};
export const perimeter = (hi: number): Maker => (r) => {
  const w = r.int(3, hi), h = r.int(2, w);
  return type("Find the perimeter (the distance all the way round), in cm.", undefined, 2 * (w + h), `Add all four sides: ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)} cm.`, { pic: { k: "rect", w: `${w} cm`, h: `${h} cm` } });
};
export const area = (hi: number): Maker => (r) => {
  const w = r.int(3, hi), h = r.int(2, w);
  return type("Find the area (the space inside), in cm².", undefined, w * h, `Area = length × width = ${w} × ${h} = ${w * h} cm².`, { pic: { k: "rect", w: `${w} cm`, h: `${h} cm` } });
};
export const missingSide = (r: Rng): Question => {
  const w = r.int(4, 12), h = r.int(2, 9);
  return type(`A rectangle has area ${w * h} cm² and length ${w} cm. What is its width, in cm?`, undefined, h, `Width = area ÷ length = ${w * h} ÷ ${w} = ${h} cm.`);
};
export const angleKind = (r: Rng): Question => {
  const a = r.pick([20, 35, 50, 75, 85, 90, 100, 120, 145, 170, 180, 200, 270, 310]);
  const k = a < 90 ? "acute" : a === 90 ? "right angle" : a < 180 ? "obtuse" : a === 180 ? "straight line" : "reflex";
  return choice(r, `What kind of angle is ${a}°?`, `${a}°`, k, ["acute", "right angle", "obtuse", "reflex"].filter((x) => x !== k), "Less than 90° is acute, 90° is a right angle, between 90° and 180° is obtuse, 180° is a straight line, more than 180° is reflex.");
};
export const angleSum = (total: number, parts: number, what: string): Maker => (r) => {
  const p: number[] = [];
  let left = total;
  for (let i = 0; i < parts - 1; i++) {
    const v = 5 * r.int(5, Math.max(6, Math.floor((left - 25 * (parts - 1 - i)) / 5 / (parts - 1 - i))));
    p.push(v);
    left -= v;
  }
  return type(`${what} One is missing. The others are ${p.map((x) => `${x}°`).join(", ")}. Find the missing angle in degrees.`, undefined, left, `They add up to ${total}°. ${total} - ${p.join(" - ")} = ${left}°.`);
};
export const volume = (hi: number): Maker => (r) => {
  const a = r.int(2, hi), b = r.int(2, hi), c = r.int(2, hi);
  return type(`A box is ${a} cm long, ${b} cm wide and ${c} cm high. Find its volume in cm³.`, undefined, a * b * c, `Volume = length × width × height = ${a} × ${b} × ${c} = ${a * b * c} cm³.`);
};
export const areaTriangle = (r: Rng): Question => {
  const b = 2 * r.int(2, 10), h = r.int(3, 12);
  return type(`A triangle has base ${b} cm and height ${h} cm. Find its area in cm².`, undefined, (b * h) / 2, `Area = base × height ÷ 2 = ${b} × ${h} ÷ 2 = ${(b * h) / 2} cm².`);
};
export const compositeArea = (r: Rng): Question => {
  const a = r.int(5, 12), b = r.int(4, 10), c = r.int(2, a - 2), d = r.int(2, 6);
  return type(`An L shape is made of a ${a} cm by ${b} cm rectangle and a ${c} cm by ${d} cm rectangle joined together. Find its area in cm².`, undefined, a * b + c * d, `Add the two parts: ${a} × ${b} = ${a * b} and ${c} × ${d} = ${c * d}. Total ${a * b + c * d} cm².`);
};
export const barChart = (hi: number, step = 1): Maker => (r) => {
  const labels = r.pick([["Mango", "Banana", "Apple", "Lychee"], ["Football", "Running", "Swimming", "Tennis"], ["Dog", "Cat", "Fish", "Bird"]]);
  const v = r.shuffle(Array.from({ length: Math.floor(hi / step) }, (_, i) => (i + 1) * step)).slice(0, 4);
  const pic: Pic = { k: "bars", labels, values: v };
  const k = r.int(0, 2), i = r.int(0, 3), j = (i + r.int(1, 3)) % 4;
  if (k === 0) return type(`How many children chose ${labels[i]}?`, undefined, v[i], `Read across from the top of the ${labels[i]} bar: ${v[i]}.`, { pic });
  if (k === 1) return type(`How many children chose ${labels[i]} and ${labels[j]} together?`, undefined, v[i] + v[j], `${v[i]} + ${v[j]} = ${v[i] + v[j]}.`, { pic });
  const m = v.indexOf(Math.max(...v));
  return choice(r, "Which one did most children choose?", undefined, labels[m], labels, `The tallest bar is ${labels[m]}.`, { pic });
};

// ---------- Fractions, decimals, percentages ----------

export const fracPic = (dens: number[]): Maker => (r) => {
  const d = r.pick(dens), n = r.int(1, d - 1);
  return choice(r, "What fraction is coloured?", undefined, `${n}/${d}`, [`${d - n}/${d}`, `${n}/${d + 1}`, `1/${d + 2}`, `${n}/${d + 3}`], `${d} equal parts and ${n} coloured: ${n}/${d}.`, { pic: { k: "frac", n, d } });
};
export const fracOf = (dens: number[], hi: number, unit = false): Maker => (r) => {
  const d = r.pick(dens), n = unit ? 1 : r.int(1, d - 1), q = r.int(1, hi);
  return type(`Find ${n}/${d} of ${d * q}.`, `${n}/${d} of ${d * q} = ?`, n * q, `${d * q} ÷ ${d} = ${q}${n > 1 ? `, then × ${n} = ${n * q}` : ""}.`);
};
export const fracCompare = (r: Rng): Question => {
  const d = r.int(3, 10), a = r.int(1, d - 1);
  let b = r.int(1, d - 1);
  if (a === b) b = a === d - 1 ? a - 1 || a + 1 : a + 1;
  if (r.chance(0.5) || b === d) {
    const e = d + r.int(1, 5);
    return choice(r, "Which fraction is bigger?", undefined, `1/${d}`, [`1/${e}`], `Cutting into fewer pieces makes bigger pieces, so 1/${d} is bigger than 1/${e}.`);
  }
  return choice(r, "Which fraction is bigger?", undefined, `${Math.max(a, b)}/${d}`, [`${Math.min(a, b)}/${d}`], `The pieces are the same size (${d} parts), so more pieces is bigger.`);
};
export const equivalent = (r: Rng): Question => {
  const d = r.int(2, 9), n = r.int(1, d - 1), k = r.int(2, 6);
  return type("Find the missing number.", `${n}/${d} = ?/${d * k}`, n * k, `${d} × ${k} = ${d * k}, so do the same to the top: ${n} × ${k} = ${n * k}.`);
};
const lowest = (r: Rng, hi: number): [number, number] => {
  for (;;) {
    const d = r.int(2, hi), n = r.int(1, d - 1);
    if (gcd(n, d) === 1) return [n, d];
  }
};
export const simplify = (r: Rng): Question => {
  const [n, d] = lowest(r, 9), k = r.int(2, 8);
  return type("Write in simplest form (like 3/4).", `${n * k}/${d * k}`, `${n}/${d}`, `Divide top and bottom by ${k}: ${n}/${d}.`);
};
export const fracSame = (r: Rng): Question => {
  const d = r.int(5, 12), a = r.int(2, d - 2), b = r.int(1, d - a - 1), plus = r.chance(0.5);
  const n = plus ? a + b : a > b ? a - b : b - a || 1, x = plus ? a : Math.max(a, b), y = plus ? b : Math.min(a, b);
  if (!plus && a === b) return fracSame(r);
  return type(`${plus ? "Add" : "Subtract"} the fractions (write like 3/7).`, `${x}/${d} ${plus ? "+" : "-"} ${y}/${d} = ?`, `${n}/${d}`, `The bottom stays ${d}. ${plus ? "Add" : "Subtract"} the tops: ${n}/${d}.`, { alt: [frac(n, d)] });
};
export const mixed = (r: Rng): Question => {
  const [n, d] = lowest(r, 8), w = r.int(1, 5);
  return r.chance(0.5)
    ? type("Write as a top-heavy fraction (like 7/3).", `${w} ${n}/${d}`, `${w * d + n}/${d}`, `${w} × ${d} + ${n} = ${w * d + n}, over ${d}.`)
    : choice(r, "Write as a mixed number.", `${w * d + n}/${d}`, `${w} ${n}/${d}`, [`${w + 1} ${n}/${d}`, `${n} ${w}/${d}`, `${w} ${n + 1}/${d}`], `${w * d + n} ÷ ${d} = ${w} remainder ${n}: ${w} ${n}/${d}.`);
};
export const fracUnlike = (r: Rng): Question => {
  const [a, b] = lowest(r, 6);
  let [c, d] = lowest(r, 8);
  while (d === b) [c, d] = lowest(r, 8);
  const plus = r.chance(0.6) || a * d === c * b, L = lcm(b, d);
  let x = a * (L / b), y = c * (L / d), l = `${a}/${b}`, m = `${c}/${d}`;
  if (!plus && x < y) [x, y, l, m] = [y, x, m, l];
  const n = plus ? x + y : x - y;
  return type(`${plus ? "Add" : "Subtract"}. Write in simplest form (like 5/6).`, `${l} ${plus ? "+" : "-"} ${m} = ?`, frac(n, L), `Use the same bottom, ${L}: ${x}/${L} ${plus ? "+" : "-"} ${y}/${L} = ${n}/${L}${frac(n, L) !== `${n}/${L}` ? ` = ${frac(n, L)}` : ""}.`);
};
export const fracMul = (r: Rng): Question => {
  const [a, b] = lowest(r, 7), [c, d] = lowest(r, 7);
  return type("Multiply. Write in simplest form.", `${a}/${b} × ${c}/${d} = ?`, frac(a * c, b * d), `Tops: ${a} × ${c} = ${a * c}. Bottoms: ${b} × ${d} = ${b * d}. Simplify: ${frac(a * c, b * d)}.`);
};
export const fracDiv = (r: Rng): Question => {
  const [a, b] = lowest(r, 7), [c, d] = lowest(r, 7);
  return type("Divide. Write in simplest form.", `${a}/${b} ÷ ${c}/${d} = ?`, frac(a * d, b * c), `Turn the second fraction over and multiply: ${a}/${b} × ${d}/${c} = ${a * d}/${b * c} = ${frac(a * d, b * c)}.`);
};
export const decimalPlace = (dp: number): Maker => (r) => {
  const k = 10 ** dp, n = r.int(1, k - 1), w = r.int(0, 9);
  return r.chance(0.5)
    ? type("Write as a decimal.", `${w ? `${w} and ` : ""}${n}/${k}`, fmt(w + n / k), `${n} ${dp === 1 ? "tenths" : "hundredths"} is ${fmt(n / k)}${w ? `, plus ${w} is ${fmt(w + n / k)}` : ""}.`)
    : (() => {
        const a = r.int(1, 9 * k) / k;
        let b = r.int(1, 90) / 10;
        if (a === b) b += 0.1;
        const m = Math.max(a, b);
        return choice(r, "Which is bigger?", undefined, fmt(m), [fmt(Math.min(a, b))], "Compare the whole numbers first, then the tenths, then the hundredths.");
      })();
};
export const decAdd = (dp: number): Maker => (r) => {
  const k = 10 ** dp, a = r.int(k + 1, 20 * k), b = r.int(1, a - 1), plus = r.chance(0.5);
  return type(plus ? "Add." : "Take away.", `${fmt(a / k)} ${plus ? "+" : "-"} ${fmt(b / k)} = ?`, fmt((plus ? a + b : a - b) / k), "Line up the decimal points, then work from the right as usual.");
};
export const powTen = (r: Rng): Question => {
  const m = r.chance(0.5), n = r.int(11, 999) / (m ? r.pick([10, 100]) : r.pick([1, 10])), k = r.pick([10, 100]);
  return type(m ? "Multiply." : "Divide.", `${fmt(n)} ${m ? "×" : "÷"} ${k} = ?`, fmt(m ? n * k : n / k), `Move every digit ${k === 10 ? "one place" : "two places"} to the ${m ? "left (bigger)" : "right (smaller)"}.`);
};
export const decMul = (dpA: number, dpB: number): Maker => (r) => {
  const a = r.int(11, 99), b = r.int(2, dpB ? 19 : 9), k = 10 ** (dpA + dpB);
  return type("Multiply.", `${fmt(a / 10 ** dpA)} × ${fmt(b / 10 ** dpB)} = ?`, fmt((a * b) / k), `Ignore the points: ${a} × ${b} = ${a * b}. Then put back ${dpA + dpB} decimal ${dpA + dpB === 1 ? "place" : "places"}: ${fmt((a * b) / k)}.`);
};
export const decDiv = (byDec: boolean): Maker => (r) => {
  const q = r.int(11, 99), b = r.int(2, 9);
  return byDec
    ? type("Divide.", `${fmt((q * b) / 100)} ÷ ${fmt(b / 10)} = ?`, fmt(q / 10), `Multiply both by 10: ${fmt((q * b) / 10)} ÷ ${b} = ${fmt(q / 10)}.`)
    : type("Divide.", `${fmt((q * b) / 10)} ÷ ${b} = ?`, fmt(q / 10), `Divide as usual and keep the point in line. Check: ${fmt(q / 10)} × ${b} = ${fmt((q * b) / 10)}.`);
};
const FDP: [string, string, string][] = [["1/2", "0.5", "50%"], ["1/4", "0.25", "25%"], ["3/4", "0.75", "75%"], ["1/5", "0.2", "20%"], ["2/5", "0.4", "40%"], ["3/5", "0.6", "60%"], ["4/5", "0.8", "80%"], ["1/10", "0.1", "10%"], ["3/10", "0.3", "30%"], ["7/10", "0.7", "70%"], ["9/10", "0.9", "90%"], ["1/20", "0.05", "5%"], ["1/8", "0.125", "12.5%"]];
export const fdp = (r: Rng): Question => {
  const x = r.pick(FDP), [i, j] = r.shuffle([0, 1, 2]);
  const names = ["fraction", "decimal", "percentage"];
  return choice(r, `Which ${names[j]} is the same as ${x[i]}?`, x[i], x[j], r.shuffle(FDP.filter((y) => y !== x)).slice(0, 3).map((y) => y[j]), `${x[0]} = ${x[1]} = ${x[2]}. Per cent means out of 100.`);
};
export const percentOf = (ps: number[], hi: number): Maker => (r) => {
  const p = r.pick(ps), g = 100 / gcd(p, 100), n = g * r.int(1, Math.max(1, Math.floor(hi / g)));
  return type(`Find ${p}% of ${n}.`, undefined, (p * n) / 100, `1% is ${fmt(n / 100)}, so ${p}% is ${fmt(n / 100)} × ${p} = ${fmt((p * n) / 100)}.`);
};
export const percentChange = (r: Rng): Question => {
  const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), n = 20 * r.int(2, 40), up = r.chance(0.5), d = (p * n) / 100;
  return type(`A price of Rs ${n} ${up ? "goes up" : "is reduced"} by ${p}%. What is the new price in rupees?`, undefined, up ? n + d : n - d, `${p}% of ${n} is ${fmt(d)}. ${n} ${up ? "+" : "-"} ${fmt(d)} = ${fmt(up ? n + d : n - d)}.`);
};
export const reversePercent = (r: Rng): Question => {
  const p = r.pick([10, 20, 25, 50]), n = 20 * r.int(2, 30), up = r.chance(0.5), k = up ? 100 + p : 100 - p, now = (n * k) / 100;
  return type(`After ${up ? "an increase" : "a discount"} of ${p}%, a price is Rs ${fmt(now)}. What was it before, in rupees?`, undefined, n, `Rs ${fmt(now)} is ${k}% of the old price. ${fmt(now)} ÷ ${k} × 100 = ${n}.`);
};
export const profit = (r: Rng): Question => {
  const c = 20 * r.int(2, 25), p = r.pick([5, 10, 15, 20, 25, 50]), g = (c * p) / 100, up = r.chance(0.6);
  return type(`A shop buys a bag for Rs ${c} and sells it for Rs ${fmt(up ? c + g : c - g)}. What is the ${up ? "profit" : "loss"} as a percentage of the cost?`, undefined, p, `${up ? "Profit" : "Loss"} = Rs ${fmt(g)}. ${fmt(g)} ÷ ${c} × 100 = ${p}%.`, { alt: [`${p}%`] });
};
export const interest = (compound: boolean): Maker => (r) => {
  const P = 1000 * r.int(1, 9), R = r.pick(compound ? [5, 10, 20] : [2, 3, 4, 5, 6, 8]), T = compound ? 2 : r.int(2, 5);
  const I = compound ? P * (1 + R / 100) ** T : (P * R * T) / 100;
  return compound
    ? type(`Rs ${P} is invested at ${R}% compound interest a year. What is it worth after ${T} years, in rupees?`, undefined, fmt(I, 2), `${P} × ${fmt(1 + R / 100)}${sup(T)} = ${fmt(I, 2)}.`)
    : type(`Find the simple interest on Rs ${P} at ${R}% a year for ${T} years, in rupees.`, undefined, I, `I = P × R × T ÷ 100 = ${P} × ${R} × ${T} ÷ 100 = ${I}.`);
};

// ---------- Factors, ratio, averages, data ----------

const isPrime = (n: number) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, i) => i + 1).slice(1).every((k) => n % k);
export const factorMultiple = (r: Rng): Question => {
  const a = r.int(3, 9), b = r.int(3, 9), n = a * b;
  if (r.chance(0.5)) return choice(r, `Which number is a factor of ${n}?`, undefined, a, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((k) => n % k).slice(0, 5).sort(() => 0).slice(r.int(0, 1), 4), `A factor divides exactly: ${n} ÷ ${a} = ${b}.`);
  return choice(r, `Which number is a multiple of ${a}?`, undefined, n, [n + 1, n - 1, n + a + 1].filter((k) => k % a), `${a} × ${b} = ${n}, so ${n} is in the ${a} times table.`);
};
export const prime = (r: Rng): Question => {
  const ps = Array.from({ length: 58 }, (_, i) => i + 2).filter(isPrime), p = r.pick(ps);
  const cs = r.shuffle([4, 6, 8, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 55, 57]).slice(0, 3);
  return choice(r, "Which of these is a prime number?", undefined, p, cs, `${p} can only be divided exactly by 1 and itself.`);
};
export const hcfLcm = (k: number): Maker => (r) => {
  const g = r.int(2, k), [a, b] = r.shuffle(r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6], [1, 4]]));
  const x = g * a, y = g * b;
  return r.chance(0.5)
    ? type(`Find the highest common factor (HCF) of ${x} and ${y}.`, undefined, g, `${g} is the biggest number that divides both: ${x} = ${g} × ${a}, ${y} = ${g} × ${b}.`)
    : type(`Find the lowest common multiple (LCM) of ${x} and ${y}.`, undefined, lcm(x, y), `List the multiples of ${Math.max(x, y)} until ${Math.min(x, y)} divides one: ${lcm(x, y)}.`);
};
export const primeFactors = (r: Rng): Question => {
  const f = Array.from({ length: r.int(3, 4) }, () => r.pick([2, 2, 3, 3, 5, 7])).sort((a, b) => a - b), n = f.reduce((a, b) => a * b, 1);
  const s = f.join(" × ");
  const alt = [f.slice(0, -1).concat(f[f.length - 1] + 2), [f[0] + 1, ...f.slice(1)], [2, ...f]].map((x) => x.join(" × "));
  return choice(r, `Write ${n} as a product of prime factors.`, String(n), s, alt, `Keep dividing by the smallest prime that fits: ${n} = ${s}.`);
};
export const bodmas = (r: Rng): Question => {
  const a = r.int(2, 12), b = r.int(2, 9), c = r.int(2, 9), k = r.int(0, 3);
  if (k === 0) return type("Work out. Multiply before you add.", `${a} + ${b} × ${c} = ?`, a + b * c, `${b} × ${c} = ${b * c} first, then ${a} + ${b * c} = ${a + b * c}.`);
  if (k === 1) return type("Work out. Brackets first.", `(${a} + ${b}) × ${c} = ?`, (a + b) * c, `${a} + ${b} = ${a + b}, then × ${c} = ${(a + b) * c}.`);
  if (k === 2) return type("Work out. Divide before you take away.", `${a + c} - ${b * c} ÷ ${b} = ?`, a, `${b * c} ÷ ${b} = ${c}, then ${a + c} - ${c} = ${a}.`);
  return type("Work out. Powers come before multiplying.", `${b} × ${c}² = ?`, b * c * c, `${c}² = ${c * c}, then ${b} × ${c * c} = ${b * c * c}.`);
};
export const powers = (r: Rng): Question => {
  const k = r.int(0, 2), n = r.int(2, 12), m = r.int(2, 5);
  if (k === 0) return type("Square the number.", `${n}² = ?`, n * n, `${n} × ${n} = ${n * n}.`);
  if (k === 1) return type("Cube the number.", `${m}³ = ?`, m ** 3, `${m} × ${m} × ${m} = ${m ** 3}.`);
  return type("Find the square root.", `√${n * n} = ?`, n, `${n} × ${n} = ${n * n}.`);
};
export const ratioSimplify = (r: Rng): Question => {
  const [a, b] = lowest(r, 9), k = r.int(2, 9);
  return choice(r, "Write the ratio in simplest form.", `${a * k} : ${b * k}`, `${a} : ${b}`, [`${b} : ${a}`, `${a + 1} : ${b}`, `${a} : ${b + 1}`], `Divide both sides by ${k}.`);
};
export const ratioShare = (r: Rng): Question => {
  const [a, b] = lowest(r, 7), k = r.int(2, 20);
  return type(`Rs ${(a + b) * k} is shared in the ratio ${a} : ${b}. How many rupees is the bigger share?`, undefined, b * k, `${a} + ${b} = ${a + b} parts. One part = ${k}. Bigger share = ${b} × ${k} = ${b * k}.`);
};
export const proportion = (r: Rng): Question => {
  const n = r.int(2, 8), u = r.int(3, 25);
  let m = r.int(2, 12);
  if (m === n) m++;
  return type(`${n} notebooks cost Rs ${n * u}. How much do ${m} notebooks cost, in rupees?`, undefined, m * u, `One notebook: ${n * u} ÷ ${n} = ${u}. Then ${m} × ${u} = ${m * u}.`);
};
export const speed = (r: Rng): Question => {
  const s = 5 * r.int(4, 18), t = r.int(2, 5), k = r.int(0, 2);
  if (k === 0) return type(`A car goes ${s * t} km in ${t} hours. Find its average speed in km/h.`, undefined, s, `Speed = distance ÷ time = ${s * t} ÷ ${t} = ${s} km/h.`);
  if (k === 1) return type(`A bus travels at ${s} km/h for ${t} hours. How far does it go, in km?`, undefined, s * t, `Distance = speed × time = ${s} × ${t} = ${s * t} km.`);
  return type(`How many hours does it take to go ${s * t} km at ${s} km/h?`, undefined, t, `Time = distance ÷ speed = ${s * t} ÷ ${s} = ${t} hours.`);
};
export const mean = (n: number, hi: number): Maker => (r) => {
  const v = Array.from({ length: n - 1 }, () => r.int(1, hi)), s = v.reduce((a, b) => a + b, 0);
  const last = n - (s % n) + n * r.int(0, 1);
  v.push(last);
  const m = (s + last) / n;
  return type("Find the average (mean).", v.join(", "), m, `Add them: ${s + last}. Divide by how many there are: ${s + last} ÷ ${n} = ${m}.`);
};
export const medianMode = (r: Rng): Question => {
  const base = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 14, 15]).slice(0, 4), rep = r.pick(base), v = r.shuffle([...base, rep]), s = [...v].sort((a, b) => a - b);
  const k = r.int(0, 2);
  if (k === 0) return type("Find the median (the middle value).", v.join(", "), s[2], `In order: ${s.join(", ")}. The middle one is ${s[2]}.`);
  if (k === 1) return type("Find the mode (the most common value).", v.join(", "), rep, `${rep} appears twice; the others only once.`);
  return type("Find the range.", v.join(", "), s[4] - s[0], `Biggest - smallest = ${s[4]} - ${s[0]} = ${s[4] - s[0]}.`);
};
export const probability = (r: Rng): Question => {
  const a = r.int(1, 7), b = r.int(1, 7), not = r.chance(0.3);
  return type(`A bag has ${a} red and ${b} blue balls. One is taken without looking. What is the probability it is ${not ? "not " : ""}red? (Write a fraction in simplest form.)`, undefined, frac(not ? b : a, a + b), `${not ? b : a} of the ${a + b} balls ${not ? "are not" : "are"} red: ${not ? b : a}/${a + b}${frac(not ? b : a, a + b) !== `${not ? b : a}/${a + b}` ? ` = ${frac(not ? b : a, a + b)}` : ""}.`);
};
export const sequence = (r: Rng): Question => {
  const a = r.int(1, 12), d = r.int(2, 9), down = r.chance(0.3), s = down ? a + 6 * d : a, e = down ? -d : d;
  return type("What comes next?", `${s}, ${s + e}, ${s + 2 * e}, ${s + 3 * e}, ?`, s + 4 * e, `${down ? "Subtract" : "Add"} ${d} each time: ${s + 3 * e} ${down ? "-" : "+"} ${d} = ${s + 4 * e}.`);
};
export const nthTerm = (r: Rng): Question => {
  const d = r.int(2, 9), c = r.int(-5, 8), n = r.int(10, 50);
  const t = poly([[d, "n"], [c, ""]]);
  if (r.chance(0.5)) return type(`The nth term is ${t}. Find term number ${n}.`, undefined, d * n + c, `Put n = ${n}: ${d} × ${n} ${signed(c)} = ${d * n + c}.`);
  return choice(r, "Find the nth term.", `${[1, 2, 3, 4].map((k) => d * k + c).join(", ")}, ...`, t, [poly([[d, "n"], [c + d, ""]]), poly([[d + 1, "n"], [c - 1, ""]]), poly([[1, "n"], [d, ""]])], `It goes up in ${d}s, so it starts ${d}n. The first term is ${d + c}, so the rule is ${t}.`);
};
export const negatives = (r: Rng): Question => {
  const a = r.int(-9, 9), b = r.int(2, 12), plus = r.chance(0.5);
  return type("Work out.", `${a} ${plus ? "+" : "-"} ${b} = ?`, plus ? a + b : a - b, `On a number line start at ${a} and move ${b} to the ${plus ? "right" : "left"}: ${plus ? a + b : a - b}.`);
};
export const intMul = (r: Rng): Question => {
  const a = r.pick([-1, 1]) * r.int(2, 12), b = -r.int(2, 12);
  const par = (x: number) => (x < 0 ? `(${x})` : String(x));
  return r.chance(0.5)
    ? type("Multiply.", `${par(a)} × ${par(b)} = ?`, a * b, `${a < 0 ? "Two minus signs make a plus" : "One minus sign makes the answer negative"}: ${a * b}.`)
    : type("Divide.", `${par(a * b)} ÷ ${par(b)} = ?`, a, `Same signs give a plus, different signs give a minus: ${a}.`);
};
export const intSub = (r: Rng): Question => {
  const a = r.int(-10, 10), b = -r.int(2, 12);
  return type("Work out.", `${a} - (${b}) = ?`, a - b, `Taking away a negative is adding: ${a} + ${-b} = ${a - b}.`);
};
