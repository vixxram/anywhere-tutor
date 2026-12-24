// Makers of abacus questions. The abacus is the Japanese one (soroban): on each rod one bead
// above the bar is worth 5 and four beads below are worth 1 each. Every move is sorted by the
// rule it needs, so a unit only asks for moves the child has been taught.

import type { Question, Rng } from "../types";

export type Maker = (r: Rng) => Question;

/** What a move needs: 0 beads only, 1 a small friend (makes 5), 2 a big friend (makes 10), 3 both. */
export type Rank = 0 | 1 | 2 | 3;

const digit = (v: number, i: number) => Math.floor(v / 10 ** i) % 10;
/** Adding c on one rod with room for it (d + c <= 9). */
const addIn = (d: number, c: number): Rank => (c < 5 && (d % 5) + c > 4 ? 1 : 0);
/** Taking c from one rod that holds it (d >= c). */
const subIn = (d: number, c: number): Rank => (c < 5 && d % 5 < c ? 1 : 0);

function addAt(v: number, i: number, k: number): Rank {
  const d = digit(v, i);
  if (d + k <= 9) return addIn(d, k);
  const here: Rank = subIn(d, 10 - k) ? 3 : 2;
  return Math.max(here, addAt(v, i + 1, 1)) as Rank;
}
function subAt(v: number, i: number, k: number): Rank {
  const d = digit(v, i);
  if (d >= k) return subIn(d, k);
  const here: Rank = addIn(d, 10 - k) ? 3 : 2;
  return Math.max(here, subAt(v, i + 1, 1)) as Rank;
}
/** The hardest rule needed to add (or take away) a whole number, worked from the left as on a real abacus. */
export function rankOf(cur: number, delta: number): Rank {
  let v = cur, rank: Rank = 0;
  const n = Math.abs(delta);
  for (let i = String(n).length - 1; i >= 0; i--) {
    const k = digit(n, i);
    if (!k) continue;
    rank = Math.max(rank, delta > 0 ? addAt(v, i, k) : subAt(v, i, k)) as Rank;
    v += Math.sign(delta) * k * 10 ** i;
  }
  return rank;
}

/** How a one-digit move is done on the ones rod, in words. */
export function moveWords(cur: number, delta: number): string {
  const k = Math.abs(delta), d = cur % 10, c = 10 - k;
  if (k > 9) return "";
  if (delta > 0) {
    if (d + k <= 9) return addIn(d, k) ? `add 5, take away ${5 - k}` : "";
    return subIn(d, c) ? `add ${5 - c}, take away 5, add 10` : `take away ${c}, add 10`;
  }
  if (d >= k) return subIn(d, k) ? `take away 5, add ${5 - k}` : "";
  return addIn(d, c) ? `take away 10, add 5, take away ${5 - c}` : `take away 10, add ${c}`;
}

export type ChainOpt = {
  rows: number; lo: number; hi: number;
  /** The hardest rule the child already knows: any move up to it may come. */
  base: Rank;
  /** The rule being learnt: it comes at least once, on these amounts and with this sign when given. */
  must?: Rank; ks?: number[]; sign?: 1 | -1;
  /** No taking away. */
  plus?: boolean;
  /** Every number after the first is taken away. */
  minus?: boolean;
  /** The running total never goes above this. */
  cap?: number;
  /** Range of the first number, when it differs. */
  first?: [number, number];
};

/** A sum of several rows that only needs the rules allowed. */
export function chain(r: Rng, o: ChainOpt): number[] {
  const cap = o.cap ?? 10 ** String(o.hi).length * (Math.max(o.base, o.must ?? 0) >= 2 ? 10 : 1) - 1;
  let best: number[] = [];
  for (let attempt = 0; attempt < 300; attempt++) {
    const nums: number[] = [];
    let cur = 0, hit = o.must === undefined;
    for (let i = 0; i < o.rows; i++) {
      let plain: number | null = null, learnt: number | null = null;
      for (let t = 0; t < 40 && (hit ? plain === null && learnt === null : learnt === null); t++) {
        const [lo, hi] = i === 0 && o.first ? o.first : [o.lo, o.hi];
        const k = r.int(lo, hi) * (i > 0 && !o.plus && (o.minus || r.chance(0.45)) ? -1 : 1);
        const next = cur + k;
        if (next < 0 || next > cap || (i > 0 && next === 0)) continue;
        const rank = rankOf(cur, k);
        if (o.must !== undefined && rank === o.must && (!o.sign || Math.sign(k) === o.sign) && (!o.ks || o.ks.includes(Math.abs(k)))) learnt = k;
        else if (rank <= o.base && plain === null) plain = k;
      }
      const k = learnt ?? plain;
      if (k === null) break;
      if (learnt !== null) hit = true;
      nums.push(k);
      cur += k;
    }
    if (nums.length === o.rows && hit) return nums;
    if (nums.length === o.rows && !best.length) best = nums;
  }
  if (best.length) return best;
  // Never reached with the options used in the levels (checked by the content check).
  return Array.from({ length: o.rows }, () => 1);
}

/** Whether a sum uses the rule its options are there to teach. */
export function teaches(col: number[], o: ChainOpt): boolean {
  if (o.must === undefined) return true;
  let cur = 0;
  for (const k of col) {
    if (rankOf(cur, k) === o.must) return true;
    cur += k;
  }
  return false;
}

const total = (col: number[]) => col.reduce((a, b) => a + b, 0);
const signedText = (n: number) => (n < 0 ? `− ${-n}` : `+ ${n}`);
const sumText = (col: number[]) => col.map((n, i) => (i === 0 ? String(n) : signedText(n))).join(" ");
const rodsFor = (n: number, min = 2) => Math.max(min, String(Math.floor(Math.abs(n))).length);

/** The running totals of a sum, with the rule used when a one-digit move needs one. */
export function steps(col: number[]): string {
  let cur = col[0];
  const parts: string[] = [];
  for (const k of col.slice(1)) {
    const words = moveWords(cur, k);
    parts.push(`${cur} ${signedText(k)} = ${cur + k}${words ? ` (${words})` : ""}`);
    cur += k;
  }
  return parts.join(". ") + ".";
}

const ROD_NAMES = ["ones", "tens", "hundreds", "thousands", "ten thousands"];
/** How a number sits on the abacus, rod by rod. */
export function readWords(n: number): string {
  const s = String(n);
  if (s.length === 1) return n === 0 ? "No bead touches the bar: 0." : n < 5 ? `${n} lower bead${n > 1 ? "s" : ""} touch the bar: ${n}.` : n === 5 ? "Only the top bead touches the bar: 5." : `The top bead is 5 and ${n - 5} lower bead${n > 6 ? "s" : ""} make${n > 6 ? "" : "s"} ${n - 5}: 5 + ${n - 5} = ${n}.`;
  return [...s].map((c, i) => `${ROD_NAMES[s.length - 1 - i]} rod: ${c}`).join(", ").replace(/^./, (x) => x.toUpperCase()) + `. The number is ${n}.`;
}

// ---------- Reading and showing numbers ----------

const P = {
  read: "What number does the abacus show?",
  show: "Show this number on the abacus.",
  beads: "Work it out on the abacus.",
  tool: "Work it out. Use the abacus if you need it.",
  head: "Work it out in your head. Picture the beads.",
  flash: "Watch the numbers. Picture the beads and work it out in your head.",
  hear: "Listen. Picture the beads and work it out in your head.",
};

function near(r: Rng, a: number): string[] {
  const out = new Set<string>();
  for (const d of r.shuffle([1, -1, 5, -5, 10, -10, 2, 4, -4])) if (a + d >= 0 && out.size < 3) out.add(String(a + d));
  return [...out];
}

/** Read the number on a picture of the abacus. */
export const read = (lo: number, hi: number, rods = 2): Maker => (r) => {
  const n = r.int(lo, hi);
  const base = { p: P.read, pic: { k: "abacus" as const, n, rods: rodsFor(n, rods) }, a: String(n), how: readWords(n) };
  return r.chance(0.4) ? { ...base, kind: "choice", options: r.shuffle([String(n), ...near(r, n)]) } : { ...base, kind: "type" };
};
/** Set a number on the abacus on the screen. */
export const show = (lo: number, hi: number, rods = 2): Maker => (r) => {
  const n = r.int(lo, hi);
  return { p: P.show, show: String(n), kind: "beads", rods: rodsFor(n, rods), a: String(n), how: readWords(n) };
};

// ---------- Friends ----------

/** The partner that makes 5 (small friend) or 10 (big friend). */
export const friend = (of: 5 | 10): Maker => (r) => {
  const n = r.int(1, of - 1), a = of - n;
  const name = of === 5 ? "small friend" : "big friend";
  const how = `${n} + ${a} = ${of}, so the ${name} of ${n} is ${a}.`;
  const wrong = r.shuffle(Array.from({ length: of - 1 }, (_, i) => i + 1).filter((x) => x !== a)).slice(0, 3).map(String);
  if (r.chance(0.5)) return { p: `Which number is the ${name} of ${n}?`, kind: "choice", options: r.shuffle([String(a), ...wrong]), a: String(a), how };
  return { p: `Fill the gap to make ${of}.`, show: `${n} + ___ = ${of}`, kind: "type", a: String(a), how };
};

// ---------- Sums ----------

export type Mode = "beads" | "tool" | "head" | "flash" | "hear";
const hearText = (col: number[]) => col.map((n, i) => (i === 0 ? String(n) : `${n < 0 ? "minus" : "plus"} ${Math.abs(n)}`)).join(", ");

/** A sum from a chain, asked in one of five ways. `ms` is the time each flashed number stays. */
export const sum = (o: ChainOpt, mode: Mode = "beads", ms = 1500): Maker => (r) => {
  const col = chain(r, o);
  const a = total(col);
  const rods = rodsFor(Math.max(...col.map((_, i) => total(col.slice(0, i + 1)))));
  const how = `${steps(col)} The answer is ${a}.`;
  const line = col.length <= 2 ? { show: `${sumText(col)} = ?` } : { col };
  switch (mode) {
    case "beads": return { p: P.beads, ...line, kind: "beads", rods, a: String(a), how };
    case "tool": return { p: P.tool, ...line, kind: "type", tool: true, rods, a: String(a), how };
    case "head": return { p: P.head, ...line, kind: "type", a: String(a), how };
    case "flash": return { p: P.flash, col, flash: ms, kind: "type", a: String(a), how: `The numbers were ${sumText(col)}. ${how}` };
    case "hear": return { p: P.hear, kind: "type", a: String(a), hear: { text: hearText(col), lang: "en" }, how: `The sum was ${sumText(col)}. ${how}` };
  }
};

/** Sums with tenths or hundredths: the same beads, with one rod chosen as the ones rod. */
export const decimals = (o: ChainOpt, dp: 1 | 2, mode: "tool" | "head" = "tool"): Maker => (r) => {
  const whole = chain(r, o);
  const f = 10 ** dp;
  const col = whole.map((n) => n / f);
  const a = total(whole) / f;
  const txt = (n: number) => n.toFixed(dp);
  const shown = col.map((n, i) => (i === 0 ? txt(n) : `${n < 0 ? "−" : "+"} ${txt(Math.abs(n))}`)).join(" ");
  const how = `Keep the decimal points in line and work as with whole numbers: ${sumText(whole)} = ${total(whole)}, so the answer is ${txt(a)}.`;
  return { p: mode === "tool" ? P.tool : P.head, show: `${shown} = ?`, kind: "type", ...(mode === "tool" ? { tool: true, rods: rodsFor(total(whole), 4) } : {}), a: String(Number(a.toFixed(dp))), alt: [txt(a)], how };
};

// ---------- Times and divide ----------

const range = (digits: number): [number, number] => [digits === 1 ? 2 : 10 ** (digits - 1) + 1, 10 ** digits - 1];
const parts = (n: number) => [...String(n)].map((c, i, all) => Number(c) * 10 ** (all.length - 1 - i)).filter(Boolean);

/** A times table fact, asked fast. */
export const table = (lo: number, hi: number): Maker => (r) => {
  const a = r.int(lo, hi), b = r.int(2, 9);
  const [x, y] = r.chance(0.5) ? [a, b] : [b, a];
  return { p: "Say the answer as fast as you can.", show: `${x} × ${y} = ?`, kind: "type", a: String(a * b), how: `${x} × ${y} = ${a * b}. Tables must come without thinking before multiplying on the abacus.` };
};
/** Multiply: each digit of the first number by the second, added in its place. */
export const times = (da: number, db: number, mode: "tool" | "head" = "tool"): Maker => (r) => {
  const a = r.int(...range(da)), b = r.int(...range(db));
  const bits = parts(a).flatMap((x) => parts(b).map((y) => `${x} × ${y} = ${x * y}`));
  const how = bits.length > 1 ? `${bits.join(", ")}. Add them: ${a * b}.` : `${a} × ${b} = ${a * b}.`;
  return { p: mode === "tool" ? P.tool : P.head, show: `${a} × ${b} = ?`, kind: "type", ...(mode === "tool" ? { tool: true, rods: rodsFor(a * b, 4) } : {}), a: String(a * b), how };
};
/** Divide with nothing left over. */
export const divide = (dq: number, dd: number, mode: "tool" | "head" = "tool"): Maker => (r) => {
  const d = r.int(...range(dd)), q = r.int(...range(dq));
  const n = d * q;
  const bits: string[] = [];
  let rem = 0;
  for (const c of String(n)) {
    const cur = rem * 10 + Number(c);
    rem = cur % d;
    if (cur >= d) bits.push(`${cur} ÷ ${d} = ${Math.floor(cur / d)}${rem ? `, ${rem} left over` : ""}`);
    else if (bits.length) bits.push(`${cur} ÷ ${d} = 0${rem ? `, ${rem} left over` : ""}`);
  }
  const how = `${bits.length > 1 ? `Work from the left. ${bits.join(". ")}. ` : ""}The answer is ${q}. Check: ${q} × ${d} = ${n}.`;
  return { p: mode === "tool" ? P.tool : P.head, show: `${n} ÷ ${d} = ?`, kind: "type", ...(mode === "tool" ? { tool: true, rods: rodsFor(n, 4) } : {}), a: String(q), how };
};
/** A decimal times a whole number. */
export const timesDecimal = (): Maker => (r) => {
  const a = r.int(11, 99), b = r.int(2, 9);
  const x = (a / 10).toFixed(1);
  return { p: P.tool, show: `${x} × ${b} = ?`, kind: "type", tool: true, rods: 4, a: String(Number(((a * b) / 10).toFixed(1))), alt: [((a * b) / 10).toFixed(1)], how: `Forget the point: ${a} × ${b} = ${a * b}. Put the point back, one place from the right: ${((a * b) / 10).toFixed(1)}.` };
};
/** A decimal divided by a whole number. */
export const divideDecimal = (): Maker => (r) => {
  const d = r.int(2, 9), q = r.int(11, 99);
  const n = ((d * q) / 10).toFixed(1);
  return { p: P.tool, show: `${n} ÷ ${d} = ?`, kind: "type", tool: true, rods: 4, a: String(Number((q / 10).toFixed(1))), alt: [(q / 10).toFixed(1)], how: `Forget the point: ${d * q} ÷ ${d} = ${q}. Put the point back, one place from the right: ${(q / 10).toFixed(1)}.` };
};

/** Makers used in turn, so a sheet mixes the ways of asking. */
export const mixed = (...makers: Maker[]): Maker => (r) => r.pick(makers)(r);
