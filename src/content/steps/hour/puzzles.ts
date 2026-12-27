// Puzzle pages made from a seed: mazes, sudoku, hidden pictures, codes. Each has one answer. Server only.
import type { Rng } from "../types";
import type { HourPage, PuzzleBody } from "./types";
import { ICONS, MESSAGES, PICTURES, POLYGONS, PUZZLE_TEXT as T } from "./text";

type Made = { title: string; how: string; body: PuzzleBody; answers: string[] };
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function maze(r: Rng, w: number, h: number): Made {
  const right = Array<boolean>(w * h).fill(false), down = Array<boolean>(w * h).fill(false);
  const seen = new Set([0]);
  const stack = [0];
  const from = new Map<number, number>();
  while (stack.length) {
    const c = stack[stack.length - 1], x = c % w, y = Math.floor(c / w);
    const next = [x > 0 ? c - 1 : -1, x < w - 1 ? c + 1 : -1, y > 0 ? c - w : -1, y < h - 1 ? c + w : -1].filter((n) => n >= 0 && !seen.has(n));
    if (!next.length) { stack.pop(); continue; }
    const n = r.pick(next);
    if (n === c + 1) right[c] = true; else if (n === c - 1) right[n] = true; else if (n === c + w) down[c] = true; else down[n] = true;
    seen.add(n); from.set(n, c); stack.push(n);
  }
  const way = [w * h - 1];
  while (way[0] !== 0) way.unshift(from.get(way[0])!);
  const [a, b] = r.pick(ICONS.pairs);
  return { ...T.maze, body: { k: "maze", w, h, right, down, from: a, to: b, way }, answers: [] };
}

function sudoku(r: Rng, size: 4 | 6, holes: number): Made {
  // Four small squares or two bigger ones, each a little harder.
  const all = range(size === 4 ? 4 : 2).map((k) => square(r, size, holes + k));
  return {
    title: T.sudoku.title, how: T.sudoku.how(size), body: { k: "sudoku", size, bw: size === 4 ? 2 : 3, bh: 2, items: all },
    answers: all.map((q, k) => `${k + 1}. ${range(size).map((y) => q.answer.slice(y * size, y * size + size).join("")).join(" ")}`),
  };
}
function square(r: Rng, size: 4 | 6, holes: number): { given: number[]; answer: number[] } {
  const bw = size === 4 ? 2 : 3, bh = 2;
  const fits = (g: number[], i: number, v: number) => {
    const x = i % size, y = Math.floor(i / size), bx = Math.floor(x / bw) * bw, by = Math.floor(y / bh) * bh;
    for (let k = 0; k < size; k++) if (g[y * size + k] === v || g[k * size + x] === v || g[(by + Math.floor(k / bw)) * size + bx + (k % bw)] === v) return false;
    return true;
  };
  const count = (g: number[], max: number): number => {
    const i = g.indexOf(0);
    if (i < 0) return 1;
    let n = 0;
    for (let v = 1; v <= size && n < max; v++) if (fits(g, i, v)) { g[i] = v; n += count(g, max - n); g[i] = 0; }
    return n;
  };
  const answer = Array<number>(size * size).fill(0);
  const fill = (): boolean => {
    const i = answer.indexOf(0);
    if (i < 0) return true;
    for (const v of r.shuffle(range(size).map((n) => n + 1))) if (fits(answer, i, v)) { answer[i] = v; if (fill()) return true; answer[i] = 0; }
    return false;
  };
  fill();
  const given = [...answer];
  let left = holes;
  for (const i of r.shuffle(range(size * size))) {
    if (!left) break;
    const v = given[i];
    given[i] = 0;
    if (count([...given], 2) === 1) left--; else given[i] = v;
  }
  return { given, answer };
}

/** A hidden picture: each square has a sum (or a number), and the answer says its colour. */
function pixels(r: Rng, i: number, sums: "none" | "add" | "times"): Made {
  const p = PICTURES[i % PICTURES.length];
  const w = p.rows[0].length;
  const cells = p.rows.join("").split("").map((c) => (c === "." ? 0 : Number(c)));
  const answersOf = [[2, 5], [4, 7], [6, 9], [8, 3]];
  const labels = cells.map((c) => {
    if (sums === "none") return String(c + 1);
    const a = r.pick(answersOf[c]);
    if (sums === "add") { const x = r.int(0, a); return r.chance(0.5) ? `${x}+${a - x}` : `${a + x}−${x}`; }
    const m = r.int(2, 9);
    return `${a * m}÷${m}`;
  });
  const colours = ["white (leave it)", ...p.colours];
  const key = colours.map((c, n) => `${sums === "none" ? n + 1 : answersOf[n].join(" or ")} = ${c}`);
  return { title: T.pixels.title, how: sums === "none" ? T.pixels.how : T.pixels.sums, body: { k: "pixels", w, cells, labels, key }, answers: [T.pixels.answer(p.name)] };
}

function mirror(i: number): Made {
  const p = PICTURES.filter((x) => x.rows.every((l) => l === [...l].reverse().join("")))[i % PICTURES.filter((x) => x.rows.every((l) => l === [...l].reverse().join(""))).length];
  const w = p.rows[0].length;
  return { ...T.mirror, body: { k: "mirror", w, cells: p.rows.join("").split("").map((c) => (c === "." ? 0 : Number(c))) }, answers: [T.pixels.answer(p.name)] };
}

function spy(r: Rng, kinds: number, most: number): Made {
  const es = r.shuffle(r.pick(ICONS.sets)).slice(0, kinds);
  const find = es.map((e) => ({ e, n: r.int(2, most) }));
  const all = r.shuffle(find.flatMap((f) => Array<string>(f.n).fill(f.e)));
  const cols = 7, rows = Math.max(5, Math.ceil(all.length / cols));
  const spots = r.shuffle(range(cols * rows)).slice(0, all.length);
  const icons = all.map((e, k) => ({ e, x: ((spots[k] % cols) + 0.5 + r.int(-12, 12) / 100) / cols, y: (Math.floor(spots[k] / cols) + 0.5 + r.int(-12, 12) / 100) / rows, r: r.int(-25, 25), s: r.int(85, 120) / 100 }));
  return { ...T.spy, body: { k: "spy", icons, find }, answers: [find.map((f) => `${f.e} ${f.n}`).join("   ")] };
}

function dots(i: number, step: number, max: number): Made {
  const fits = POLYGONS.filter((p) => p.pts.length <= max);
  const p = { ...fits[i % fits.length] };
  // More dots for older children: the longest side gets one in its middle until there are enough.
  const gap = (k: number) => { const [a, b] = [p.pts[k], p.pts[(k + 1) % p.pts.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  while (p.pts.length < Math.min(max, 26)) {
    const k = p.pts.reduce((best, _, j) => (gap(j) > gap(best) ? j : best), 0);
    if (gap(k) < 3.4) break;
    const [a, b] = [p.pts[k], p.pts[(k + 1) % p.pts.length]];
    p.pts = [...p.pts.slice(0, k + 1), [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ...p.pts.slice(k + 1)];
  }
  return { title: T.dots.title, how: T.dots.how(step), body: { k: "dots", pts: p.pts, labels: p.pts.map((_, k) => String((k + 1) * step)), name: p.name }, answers: [T.pixels.answer(p.name)] };
}

function robot(r: Rng, w: number, h: number): Made {
  for (;;) {
    const cells = r.shuffle(range(w * h));
    const at = (c: number): [number, number] => [c % w, Math.floor(c / w)];
    const start = r.int(0, w - 1) + (h - 1) * w, goal = r.int(0, w - 1);
    const blocks = cells.filter((c) => c !== start && c !== goal).slice(0, Math.floor(w * h * 0.24));
    const from = new Map<number, [number, string]>([[start, [-1, ""]]]);
    const queue = [start];
    while (queue.length) {
      const c = queue.shift()!;
      const [x, y] = at(c);
      for (const [dx, dy, a] of [[0, -1, "↑"], [1, 0, "→"], [0, 1, "↓"], [-1, 0, "←"]] as const) {
        const n = (y + dy) * w + x + dx;
        if (x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h || blocks.includes(n) || from.has(n)) continue;
        from.set(n, [c, a]); queue.push(n);
      }
    }
    let way = "";
    for (let c = goal; from.has(c) && c !== start; c = from.get(c)![0]) way = from.get(c)![1] + way;
    // A path with some turns in it is a better puzzle.
    if (way.length < h + 1 || way.replace(/(.)\1+/g, "$1").length < 5) continue;
    const [a, b] = r.pick(ICONS.pairs);
    return { ...T.robot, body: { k: "robot", w, h, start: at(start), goal: at(goal), blocks: blocks.map(at), from: a, to: b, way }, answers: [T.robot.answer(way)] };
  }
}

const runs = (line: number[]) => line.join("").split("0").filter(Boolean).map((s) => s.length).join(" ") || "0";
function nonogram(i: number): Made {
  const p = PICTURES[i % PICTURES.length];
  const w = p.rows[0].length;
  const cells = p.rows.join("").split("").map((c) => (c === "." ? 0 : 1));
  const rows = range(p.rows.length).map((y) => runs(cells.slice(y * w, y * w + w)));
  const cols = range(w).map((x) => runs(range(p.rows.length).map((y) => cells[y * w + x])));
  return { ...T.nonogram, body: { k: "nonogram", w, rows, cols, cells }, answers: [T.pixels.answer(p.name)] };
}

function coords(i: number, four: boolean): Made {
  const p = POLYGONS[i % POLYGONS.length];
  const size = four ? 6 : 12;
  // The shapes live on a 24 grid.
  const pts = p.pts.map(([x, y]): [number, number] => [Math.round((x / 24) * 12) - (four ? 6 : 0), 12 - Math.round((y / 24) * 12) - (four ? 6 : 0)]);
  const clean = pts.filter((q, k) => k === 0 || q[0] !== pts[k - 1][0] || q[1] !== pts[k - 1][1]);
  if (clean[0][0] === clean[clean.length - 1][0] && clean[0][1] === clean[clean.length - 1][1]) clean.pop();
  return { title: T.coords.title, how: T.coords.how, body: { k: "coords", size: four ? -size : size, pts: [clean], name: p.name }, answers: [T.pixels.answer(p.name)] };
}

function cipher(r: Rng, i: number): Made {
  const plain = MESSAGES[i % MESSAGES.length].toUpperCase();
  const shift = r.int(2, 9);
  const coded = plain.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + shift) % 26) + 65));
  return { title: T.cipher.title, how: T.cipher.how(shift), body: { k: "cipher", shift, coded, plain }, answers: [plain] };
}

/** Number pyramids: each brick is the sum of the two below it. */
function pyramids(r: Rng, top: number, negative: boolean): Made {
  const items = range(4).map((k) => {
    const base = range(4).map(() => r.int(negative ? -top : 1, top));
    const rows = [base];
    while (rows[0].length > 1) rows.unshift(rows[0].slice(1).map((v, x) => v + rows[0][x]));
    const full = rows.flat();
    // Rows start at 0, 1, 3, 6. These sets are always enough to find every brick, in order.
    const keep = [[6, 7, 8, 9], [3, 7, 4, 5], [1, 3, 8, 5], [0, 1, 3, 7]][k];
    return { full, given: full.map((v, x) => (keep.includes(x) ? v : null)) };
  });
  return { ...T.pyramids, body: { k: "pyramids", items }, answers: items.map((p, k) => `${k + 1}. ${p.full.join(", ")}`) };
}

function magic(r: Rng, big: boolean): Made {
  const items = range(4).map((k) => {
    let s = [2, 7, 6, 9, 5, 1, 4, 3, 8];
    if (r.chance(0.5)) s = [0, 3, 6, 1, 4, 7, 2, 5, 8].map((x) => s[x]);
    if (r.chance(0.5)) s = [2, 1, 0, 5, 4, 3, 8, 7, 6].map((x) => s[x]);
    const m = big ? r.int(1, 4) : 1, add = big ? r.int(-6, 12) : k * r.int(1, 3);
    const full = s.map((v) => v * m + add);
    const keep = r.pick([[0, 1, 2, 4], [0, 4, 8, 1], [0, 2, 4, 3], [2, 4, 6, 5]]);
    return { full, sum: full[0] + full[1] + full[2], given: full.map((v, x) => (keep.includes(x) ? v : null)) };
  });
  return { ...T.magic, body: { k: "magic", items }, answers: items.map((p, k) => `${k + 1}. ${range(3).map((y) => p.full.slice(y * 3, y * 3 + 3).join(" ")).join(" / ")}`) };
}

/** 24 puzzles a grade: `i` counts them, so no kind comes twice in a row. */
export function puzzle(level: number, i: number, r: Rng): Pick<HourPage, "title" | "how" | "body" | "answers"> {
  const t = Math.floor(i / 8);
  const pre: (() => Made)[] = [
    () => maze(r, 5 + level + t, 6 + level + t), () => spy(r, 3 + level, 4 + level + t), () => dots(i, 1, 10 + level * 5), () => pixels(r, t * 3 + level, "none"),
    () => maze(r, 6 + level + t, 7 + level + t), () => mirror(t + level), () => spy(r, 4 + level, 5 + level + t), () => dots(i + 1, 1, 12 + level * 5),
  ];
  const low: (() => Made)[] = [
    () => sudoku(r, 4, 6 + t + level), () => pixels(r, t + level * 3, level < 4 ? "add" : "times"), () => maze(r, 10 + t + level, 13 + t + level), () => dots(i, level === 2 ? 2 : level === 3 ? 5 : 4, 40),
    () => robot(r, 6, 7 + t), () => mirror(t * 2 + level), () => sudoku(r, level === 2 ? 4 : 6, level === 2 ? 8 + t : 12 + t * 2), () => (level === 2 ? spy(r, 6, 7 + t) : pyramids(r, level === 3 ? 6 : 12, false)),
  ];
  const high: (() => Made)[] = [
    () => sudoku(r, 6, 16 + t * 2), () => coords(t + level, level >= 7), () => cipher(r, t * 2 + (level - 5) * 6), () => nonogram(t + level * 2),
    () => magic(r, level >= 6), () => maze(r, 16 + level, 20 + level), () => pyramids(r, level * 4, level >= 8), () => (t === 1 ? robot(r, 8, 9) : cipher(r, t * 2 + 1 + (level - 5) * 6)),
  ];
  return (level < 2 ? pre : level < 5 ? low : high)[i % 8]();
}
