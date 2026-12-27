// Maths pages for Pre-primary, drawn for paper: count, colour, trace, match. Server only.
import type { Rng } from "../types";
import type { HourPage, Item, PreBody } from "./types";
import { ICONS, PRE_ASK, PRE_TEXT } from "./text";

/**
 * The maths page of days 1-4 and 6-10 of each unit, by level: "kind:argument".
 * Day 5 is the real-life activity of the theme.
 */
const PLAN: string[][] = [
  [
    "numbers:1-2 howmany:3 colourn:3 groupline:3 numbers:2-3 steps:3 odd frames:3 howmany:3",
    "numbers:4-5 howmany:5 colourn:5 groupline:5 frames:5 numcards:5 numbers:3-5 board:5 howmany:5",
    "shapes:circle,square odd pattern:2 colourn:5 shapes:triangle,rectangle howmany:5 pattern:2 groupline:5 shapes:circle,triangle",
    "numbers:1-3 groupline:5 steps:5 colourn:5 numbers:4-5 frames:5 gapsn:5 numcards:5 howmany:5",
    "sizes:big more:more:5 sizes:small groupline:5 more:fewer:5 long howmany:6 more:more:6 sizes:big",
    "odd pattern:2 shapes:square,triangle odd pattern:2 colourn:6 odd pattern:2 more:fewer:6",
    "numbers:6-7 howmany:7 colourn:7 steps:7 groupline:7 frames:7 numcards:7 gapsn:7 howmany:7",
    "numbers:1-2 numbers:3-4 frames:5 numbers:4-5 gapsn:5 numbers:1-3 groupline:6 numbers:2-5 board:7",
    "howmany:10 colourn:10 frames:10 groupline:10 steps:10 numcards:10 more:more:10 howmany:10 board:10",
    "numbers:6-7 numbers:8-9 howmany:10 frames:10 numbers:6-9 gapsn:10 groupline:10 colourn:10 numcards:10",
    "gapsn:5 steps:10 numbers:5-7 gapsn:10 gapsn:10 frames:10 howmany:10 steps:10 board:10",
    "sum:+:4 gapsn:10 sum:+:5 frames:10 sum:+:5 more:more:10 steps:10 sum:+:5 board:10",
  ],
  [
    "howmany:10 groupline:10 numbers:6-9 colourn:10 frames:10 steps:12 numcards:10 more:more:10 howmany:10",
    "numbers:0-3 numbers:4-6 gapsn:10 numbers:7-9 numbers:2-5 gapsn:12 frames:10 steps:15 numbers:6-9",
    "gapsn:10 steps:15 gapsn:10 howmany:12 gapsn:15 numcards:10 more:fewer:10 gapsn:15 board:10",
    "sum:+:6 sum:-:5 gapsn:10 frames:10 sum:-:6 sum:+:8 howmany:12 sum:-:8 board:10",
    "sum:+:5 frames:10 sum:+:5 groupline:10 sum:+:5 pattern:3 sum:+:5 numcards:10 sum:+:5",
    "howmany:15 steps:20 gapsn:15 colourn:12 howmany:20 gapsn:20 steps:20 more:more:12 board:20",
    "shapes:circle,triangle pattern:3 shapes:rectangle,square odd pattern:3 shapes:star,oval pattern:3 odd shapes:rectangle,triangle",
    "sum:-:4 sum:-:5 frames:10 sum:-:5 sum:-:5 sum:+:5 steps:20 sum:-:5 board:10",
    "sum:+:5 frames:5 sum:+:8 numcards:10 sum:+:10 sum:-:5 groupline:10 sum:+:10 sum:+:10",
    "more:more:12 gapsn:15 more:fewer:12 steps:20 more:more:15 groupline:12 gapsn:20 more:fewer:15 board:20",
    "long coins:10 sizes:big coins:10 long coins:15 more:more:12 coins:20 long",
    "steps:20 sum:+:10 gapsn:20 howmany:20 sum:+:10 sum:-:8 board:20 sum:+:12 gapsn:20",
  ],
];
const at = (day: number) => (day < 5 ? day - 1 : day - 2);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

function some<T>(r: Rng, list: T[], n: number): T[] {
  const out: T[] = [];
  while (out.length < n) out.push(...r.shuffle(list));
  return out.slice(0, n);
}
/** Different numbers as far as there are any, the big ones first in the draw. */
const nums = (r: Rng, max: number, n: number) => some(r, range(max > 5 ? Math.max(2, max - 6) : 1, max), n);

function make(code: string, r: Rng): { key: string; body: PreBody; answers: string[]; how?: string } {
  const [kind, a, b] = code.split(":");
  const max = Number(b ?? a) || 5;
  const icons = r.shuffle(ICONS.count);
  const line = (xs: (string | number)[]) => [xs.map((x, i) => `${i + 1}. ${x}`).join("   ")];
  switch (kind) {
    case "numbers": {
      const [f, t] = a.split("-").map(Number);
      return { key: kind, body: { k: "numbers", rows: range(f, t).slice(0, 4).map((n, i) => ({ n, e: icons[i] })) }, answers: [] };
    }
    case "howmany": {
      const rows = nums(r, max, max > 12 ? 4 : 5).map((n, i) => ({ e: icons[i], n, options: range(Math.max(0, n - r.int(0, 2)), n + 3).slice(0, 3) })).map((q) => ({ ...q, options: q.options.includes(q.n) ? q.options : [q.n, q.n + 1, q.n + 2] }));
      return { key: kind, body: { k: "howmany", rows }, answers: line(rows.map((q) => q.n)) };
    }
    case "colourn": return { key: kind, body: { k: "colourn", rows: nums(r, Math.min(max, 10), 5).map((n, i) => ({ e: icons[i], n, of: Math.min(10, Math.max(n + r.int(1, 3), 5)) })) }, answers: [] };
    case "frames": return { key: kind, body: { k: "frames", nums: some(r, range(1, max), 4) }, answers: [] };
    case "groupline": {
      const left = r.shuffle(range(max > 5 ? max - 6 : 1, max)).slice(0, max < 5 ? 3 : 5).map((n, i) => ({ e: icons[i], n }));
      let right = r.shuffle(left.map((x) => x.n));
      while (right.every((n, i) => n === left[i].n)) right = r.shuffle(right);
      return { key: kind, body: { k: "groupline", left, right }, answers: [] };
    }
    case "odd": {
      const rows = range(0, 5).map(() => { const set = r.pick(ICONS.sets), [x, y] = r.shuffle(set), p = r.int(0, 4); return range(0, 4).map((k) => (k === p ? y : x)); });
      return { key: kind, body: { k: "odd", rows }, answers: line(rows.map((q) => q.find((e) => q.filter((z) => z === e).length === 1)!)) };
    }
    case "pattern": {
      const size = Number(a);
      const types = size === 2 ? ["AB", "AB", "AAB", "AB", "ABB"] : ["ABC", "AAB", "ABB", "ABC", "AABB"];
      const rows = types.map((t) => { const [x, y, z] = r.shuffle(["●", "■", "▲", "★", "◆"]); const f = (c: string) => (c === "A" ? x : c === "B" ? y : z); const all = [...t.repeat(4)].map(f); const n = Math.max(t.length * 2, 5) + 1; return { seen: all.slice(0, n), next: all.slice(n, n + 2) }; });
      return { key: kind, body: { k: "pattern", rows }, answers: line(rows.map((q) => q.next.join(" "))) };
    }
    case "sizes": return { key: kind, body: { k: "sizes", ask: PRE_ASK[a as "big"], rows: icons.slice(0, 6).map((e) => ({ e, big: r.chance(0.5) })) }, answers: [], how: PRE_ASK[a as "big"] };
    case "more": {
      const rows = range(0, 4).map((i) => { const x = r.int(2, max - 1); let y = r.int(1, max); while (y === x) y = r.int(1, max); return { e: icons[i], a: x, b: y }; });
      return { key: kind, body: { k: "more", ask: PRE_ASK[a as "more"], rows }, answers: line(rows.map((q) => (a === "more" ? Math.max(q.a, q.b) : Math.min(q.a, q.b)))), how: `${PRE_ASK[a as "more"]} ${PRE_TEXT.more.how}` };
    }
    case "shapes": return { key: kind, body: { k: "shapes", shapes: a.split(",") }, answers: [] };
    case "steps": {
      // A path through the squares, up to five wide, then other numbers around it.
      // A short count is repeated until the path is long enough to be a path.
      const w = max <= 5 ? 4 : 5, h = max <= 5 ? 4 : max <= 10 ? 5 : 6, len = max <= 5 ? max * Math.ceil(9 / max) : max;
      for (;;) {
        const way = [r.int(0, w - 1)];
        while (way.length < len) {
          const c = way[way.length - 1], x = c % w;
          const next = [x > 0 ? c - 1 : -1, x < w - 1 ? c + 1 : -1, c - w, c + w].filter((n) => n >= 0 && n < w * h && !way.includes(n));
          if (!next.length) break;
          way.push(r.pick(next));
        }
        if (way.length < len) continue;
        const cells = range(0, w * h - 1).map((c) => (way.includes(c) ? (way.indexOf(c) % max) + 1 : 0));
        const near = (c: number) => [c % w > 0 ? c - 1 : -1, c % w < w - 1 ? c + 1 : -1, c - w, c + w].filter((n) => n >= 0 && n < w * h);
        // The path never passes beside a stone that would also be right, and a wrong stone never continues it.
        if (len > max && way.some((c, i) => near(c).some((n) => n !== way[i + 1] && cells[n] === (cells[c] % max) + 1))) continue;
        const full = cells.map((v, c) => { if (v) return v; const ban = near(c).filter((n) => cells[n]).map((n) => (cells[n] % max) + 1); const fit = range(2, max).filter((n) => !ban.includes(n)); return fit.length ? r.pick(fit) : 0; });
        return { key: kind, body: { k: "steps", w, cells: full, last: max, start: way[0], again: len > max }, answers: [] };
      }
    }
    case "gapsn": {
      const rows = range(0, 5).map((i) => { const s = r.int(max > 12 ? 5 : max > 5 ? 1 : 1, Math.max(1, max - 4)); const row: (number | null)[] = range(s, s + Math.min(4, max - 1)); row[i < 2 ? row.length - 1 : r.int(1, row.length - 1)] = null; return row; });
      return { key: kind, body: { k: "gapsn", rows }, answers: line(rows.map((q) => { const i = q.indexOf(null); return (q[i - 1] ?? 0) + 1; })) };
    }
    case "sum": {
      const rows = range(0, 4).map((i) => { const t = r.int(3, max), x = r.int(1, t - 1); return a === "+" ? { e: icons[i], a: x, b: t - x } : { e: icons[i], a: t, b: r.int(1, Math.min(t - 1, 5)) }; });
      return { key: a === "+" ? "sumadd" : "sumsub", body: { k: "sum", op: a as "+", rows }, answers: line(rows.map((q) => (a === "+" ? q.a + q.b : q.a - q.b))) };
    }
    case "numcards": return { key: kind, body: { k: "numcards", nums: range(Math.max(1, max - 7), max), e: icons[0] }, answers: [] };
    case "long": return { key: kind, body: { k: "long", ask: PRE_ASK.long, rows: range(0, 3).map((i) => ({ e: icons[i], len: r.shuffle([35, 60, 90]) })) }, answers: [], how: PRE_ASK.long };
    case "coins": {
      const rows = range(0, 4).map(() => { const out = [r.pick(max > 10 ? [10, 5] : [5, 1])]; while (out.length < 5) { const c = r.pick([1, 1, 5]); if (out.reduce((x, y) => x + y, c) > max) break; out.push(c); } return out.sort((x, y) => y - x); });
      return { key: kind, body: { k: "coins", rows }, answers: line(rows.map((q) => `Rs ${q.reduce((x, y) => x + y, 0)}`)) };
    }
    default: throw new Error(`Unknown page: ${code}`);
  }
}

export function prePage(level: number, unit: number, day: number, r: Rng): Pick<HourPage, "title" | "how" | "body" | "answers" | "cut"> {
  const code = PLAN[level][unit].split(" ")[at(day)];
  if (code.startsWith("board")) {
    const max = Number(code.split(":")[1]);
    const icons = r.shuffle(ICONS.count);
    const does = r.shuffle(["Clap 3 times", "Hop once", "Say your name", "Touch your nose", "Make a silly face", "Turn round", "Sing a line", "Roll again"]);
    const squares: Item[] = range(1, 14).map((i) => (i % 4 === 0 ? { text: does[i / 4 - 1 + (i % 3)] ?? does[0], a: "" } : i % 4 === 2 ? { text: `What comes after ${r.int(1, max - 1)}?`, a: "" } : { text: "", pic: { k: "count", e: icons[i % icons.length], n: r.int(1, Math.min(max, 9)) }, a: "" }));
    return { ...PRE_TEXT.board, body: { k: "board", squares, cols: 4 }, answers: [] };
  }
  const m = make(code, r);
  return { title: PRE_TEXT[m.key].title, how: m.how ?? PRE_TEXT[m.key].how, body: m.body, answers: m.answers, cut: m.body.k === "numcards" };
}
