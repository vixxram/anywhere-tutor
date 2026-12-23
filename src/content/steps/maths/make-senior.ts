// Makers of maths questions for Grades 7 to 13: algebra, geometry, calculus, statistics.
// Answers are worked out by the code. x² etc. are written with plain characters.

import { choice, co, fmt, frac, gcd, poly, signed, sup, type, type Maker } from "./make";

const par = (x: number) => (x < 0 ? `(${x})` : String(x));
const nz = (r: { int(a: number, b: number): number }, lo: number, hi: number) => {
  let n = 0;
  while (!n) n = r.int(lo, hi);
  return n;
};
/** (x + a) with the sign written properly. */
const br = (a: number, x = "x", k = 1) => `(${poly([[k, x], [a, ""]])})`;
const xp = (n: number) => (n === 0 ? "" : n === 1 ? "x" : `x${sup(n)}`);
const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
const nCr = (n: number, k: number) => factorial(n) / factorial(k) / factorial(n - k);
/** Whole-number answers are typed; anything else is tapped. */
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [10, 24, 26], [20, 21, 29]];

// ---------- Algebra ----------

export const substitute: Maker = (r) => {
  const a = r.int(2, 9), b = nz(r, -9, 9), x = r.int(2, 10);
  return type(`If x = ${x}, find the value of ${poly([[a, "x"], [b, ""]])}.`, undefined, a * x + b, `${a} × ${x} ${signed(b)} = ${a * x + b}.`);
};
export const substitute2: Maker = (r) => {
  const a = r.int(2, 5), x = r.int(-5, 5) || 3, y = r.int(-6, 6) || 2;
  return type(`If x = ${x} and y = ${y}, find ${a}x² - y.`, undefined, a * x * x - y, `x² = ${x * x}. ${a} × ${x * x} = ${a * x * x}. ${a * x * x} - ${par(y)} = ${a * x * x - y}.`);
};
export const likeTerms: Maker = (r) => {
  const a = r.int(2, 9), b = r.int(1, 9), c = r.int(1, a), d = r.int(1, 9);
  const s = poly([[a - c, "x"], [b + d, "y"]]);
  return choice(r, "Simplify.", `${a}x + ${co(b, "y")} - ${co(c, "x")} + ${co(d, "y")}`, s, [poly([[a + c, "x"], [b + d, "y"]]), poly([[a - c + 1, "x"], [Math.abs(b - d) || 1, "y"]]), `${a - c + b + d}xy`], `x terms: ${a} - ${c} = ${a - c}. y terms: ${b} + ${d} = ${b + d}.`);
};
export const expand1: Maker = (r) => {
  const k = r.int(2, 9), a = r.int(1, 5), b = nz(r, -9, 9);
  return choice(r, "Expand the brackets.", `${k}${br(b, "x", a)}`, poly([[k * a, "x"], [k * b, ""]]), [poly([[k * a, "x"], [b, ""]]), poly([[k + a, "x"], [k * b, ""]]), poly([[k * a, "x"], [-k * b, ""]])], `Multiply both terms by ${k}: ${k} × ${co(a, "x")} and ${k} × ${par(b)}.`);
};
export const expand2: Maker = (r) => {
  const a = nz(r, -8, 8);
  let b = nz(r, -8, 8);
  if (a + b === 0) b += b > 0 ? 1 : -1;
  return choice(r, "Expand and simplify.", `${br(a)}${br(b)}`, poly([[1, "x²"], [a + b, "x"], [a * b, ""]]), [poly([[1, "x²"], [a * b, "x"], [a + b, ""]]), poly([[1, "x²"], [-(a + b), "x"], [a * b, ""]]), poly([[1, "x²"], [a + b, "x"], [-a * b, ""]])], `x² ${signed(a)}x ${signed(b)}x ${signed(a * b)}. Collect the x terms: ${a} + ${par(b)} = ${a + b}.`);
};
export const factorise1: Maker = (r) => {
  const k = r.int(2, 9), a = r.int(1, 5);
  let b = nz(r, -9, 9);
  while (gcd(a, b) !== 1) b = nz(r, -9, 9);
  return choice(r, "Factorise fully.", poly([[k * a, "x"], [k * b, ""]]), `${k}${br(b, "x", a)}`, [`${k}${br(k * b, "x", a)}`, `${k}${br(-b, "x", a)}`, `${a}${br(k * b, "x", k)}`].filter((s) => !s.startsWith("1(")), `${k} divides both terms: ${k * a} ÷ ${k} = ${a} and ${k * b} ÷ ${k} = ${b}.`);
};
export const factorise2: Maker = (r) => {
  const a = nz(r, -9, 9);
  let b = nz(r, -9, 9);
  if (a + b === 0) b += b > 0 ? 1 : -1;
  const [p, q] = a > b ? [a, b] : [b, a], f = (x: number, y: number) => `${br(Math.max(x, y))}${br(Math.min(x, y))}`;
  return choice(r, "Factorise.", poly([[1, "x²"], [a + b, "x"], [a * b, ""]]), f(p, q), [f(-p, -q), f(-p, q), f(p, -q), f(p + 1, q)], `Find two numbers that multiply to ${a * b} and add to ${a + b}: ${p} and ${q}.`);
};
export const diffSquares: Maker = (r) => {
  const a = r.int(2, 12);
  let k = r.int(1, 5);
  if (gcd(a, k) !== 1) k = 1;
  const s = k === 1 ? "x²" : `${k * k}x²`;
  const m = `(${co(k, "x")} + ${a})(${co(k, "x")} - ${a})`;
  return choice(r, "Factorise.", `${s} - ${a * a}`, m, [`(${co(k, "x")} - ${a})(${co(k, "x")} - ${a})`, `(${co(k, "x")} + ${a})(${co(k, "x")} + ${a})`, `(${co(k, "x")} + ${a * a})(${co(k, "x")} - 1)`], `A difference of two squares: a² - b² = (a + b)(a - b), with a = ${co(k, "x")} and b = ${a}.`);
};
export const solve1: Maker = (r) => {
  const x = r.int(2, 15), k = r.int(2, 9), m = r.int(0, 3);
  if (m === 0) return type("Find x.", `x + ${k} = ${x + k}`, x, `Take away ${k} from both sides: x = ${x}.`);
  if (m === 1) return type("Find x.", `x - ${k} = ${x - k}`, x, `Add ${k} to both sides: x = ${x}.`);
  if (m === 2) return type("Find x.", `${k}x = ${k * x}`, x, `Divide both sides by ${k}: x = ${x}.`);
  return type("Find x.", `x ÷ ${k} = ${x}`, x * k, `Multiply both sides by ${k}: x = ${x * k}.`);
};
export const solve2: Maker = (r) => {
  const x = r.int(-6, 12), a = r.int(2, 9), b = nz(r, -15, 15);
  return type("Solve for x.", `${poly([[a, "x"], [b, ""]])} = ${a * x + b}`, x, `${b < 0 ? `Add ${-b} to` : `Take ${b} from`} both sides: ${a}x = ${a * x}. Divide by ${a}: x = ${x}.`);
};
export const solveBoth: Maker = (r) => {
  const x = r.int(-6, 10), c = r.int(1, 5), a = c + r.int(1, 6), b = nz(r, -12, 12), d = a * x + b - c * x;
  return type("Solve for x.", `${poly([[a, "x"], [b, ""]])} = ${poly([[c, "x"], [d, ""]])}`, x, `Take ${co(c, "x")} from both sides: ${poly([[a - c, "x"], [b, ""]])} = ${d}. Then ${co(a - c, "x")} = ${d - b}, so x = ${x}.`);
};
export const inequality: Maker = (r) => {
  const x = r.int(-4, 9), a = r.int(2, 7), b = nz(r, -9, 9), s = r.pick(["<", ">"]), o = s === "<" ? ">" : "<";
  return choice(r, "Solve the inequality.", `${poly([[a, "x"], [b, ""]])} ${s} ${a * x + b}`, `x ${s} ${x}`, [`x ${o} ${x}`, `x ${s} ${x + 1}`, `x ${o} ${x - 1}`], `${co(a, "x")} ${s} ${a * x}. Divide by ${a}; the sign stays the same because ${a} is positive.`);
};
export const simultaneous = (hard: boolean): Maker => (r) => {
  const x = r.int(hard ? -4 : 1, 7), y = nz(r, hard ? -5 : 1, 6), a = r.int(1, hard ? 5 : 3), b = hard ? r.int(2, 4) : 1;
  let c = r.int(1, 4);
  const d = hard ? 3 : -1;
  if (a * d - b * c === 0) c++;
  const want = r.pick(["x", "y"]);
  return type(`Solve the pair of equations. What is ${want}?`, `${poly([[a, "x"], [b, "y"]])} = ${a * x + b * y}   and   ${poly([[c, "x"], [d, "y"]])} = ${c * x + d * y}`, want === "x" ? x : y, `Make the y terms match, then ${hard ? "subtract or add" : "add"} to remove y. This gives x = ${x}, then y = ${y}. Check both equations.`);
};
export const solveQuad: Maker = (r) => {
  const p = nz(r, -8, 8);
  let q = nz(r, -8, 8);
  while (q === p || q === -p) q = nz(r, -8, 8);
  const hi = Math.max(p, q), lo = Math.min(p, q);
  return choice(r, "Solve the equation.", `${poly([[1, "x²"], [-(p + q), "x"], [p * q, ""]])} = 0`, `x = ${hi} or x = ${lo}`, [`x = ${-lo} or x = ${-hi}`, `x = ${hi} or x = ${-lo}`, `x = ${hi + 1} or x = ${lo}`], `Factorise: ${br(-hi)}${br(-lo)} = 0, so x = ${hi} or x = ${lo}.`);
};
export const discriminant: Maker = (r) => {
  const a = r.int(1, 4), b = nz(r, -8, 8), c = nz(r, -5, 5), D = b * b - 4 * a * c;
  if (r.chance(0.5)) return type("Find the discriminant, b² - 4ac.", `${poly([[a, "x²"], [b, "x"], [c, ""]])} = 0`, D, `${par(b)}² - 4 × ${a} × ${par(c)} = ${b * b} ${signed(-4 * a * c)} = ${D}.`);
  return choice(r, "How many real roots does the equation have?", `${poly([[a, "x²"], [b, "x"], [c, ""]])} = 0`, D > 0 ? "2" : D === 0 ? "1" : "0", ["0", "1", "2"], `b² - 4ac = ${D}, which is ${D > 0 ? "positive: 2 roots" : D === 0 ? "zero: 1 repeated root" : "negative: no real roots"}.`);
};
export const completeSquare: Maker = (r) => {
  const p = nz(r, -7, 7), c = nz(r, -10, 20), q = c - p * p;
  const s = (a: number, k: number) => `${br(a)}²${k ? ` ${signed(k)}` : ""}`;
  return choice(r, "Write in the form (x + p)² + q.", poly([[1, "x²"], [2 * p, "x"], [c, ""]]), s(p, q), [s(2 * p, q), s(p, c), s(-p, q), s(p, q + 1)], `Half of ${2 * p} is ${p}. ${br(p)}² gives an extra ${p * p}, so take it away: ${c} - ${p * p} = ${q}.`);
};
export const subjectOf: Maker = (r) => {
  const x = r.pick([
    ["y = 3x + c", "x", "x = (y - c)/3", ["x = y - c/3", "x = 3y - c", "x = (y + c)/3"], "Take c away, then divide everything by 3."],
    ["v = u + at", "t", "t = (v - u)/a", ["t = v - u/a", "t = (v + u)/a", "t = a(v - u)"], "Take u away, then divide by a."],
    ["A = lw", "w", "w = A/l", ["w = Al", "w = l/A", "w = A - l"], "Divide both sides by l."],
    ["P = 2l + 2w", "l", "l = (P - 2w)/2", ["l = P - w", "l = (P + 2w)/2", "l = 2P - 2w"], "Take 2w away, then divide by 2."],
    ["A = πr²", "r", "r = √(A/π)", ["r = A/π", "r = √A/π", "r = A²/π"], "Divide by π, then take the square root."],
    ["V = IR", "R", "R = V/I", ["R = VI", "R = I/V", "R = V - I"], "Divide both sides by I."],
    ["y = x/4 - 5", "x", "x = 4(y + 5)", ["x = 4y + 5", "x = 4(y - 5)", "x = (y + 5)/4"], "Add 5, then multiply everything by 4."],
    ["s = ½at²", "a", "a = 2s/t²", ["a = s/2t²", "a = 2st²", "a = √(2s/t)"], "Multiply by 2, then divide by t²."],
    ["E = mc²", "m", "m = E/c²", ["m = Ec²", "m = E - c²", "m = √(E/c)"], "Divide both sides by c²."],
    ["C = 2πr", "r", "r = C/(2π)", ["r = 2πC", "r = C - 2π", "r = Cπ/2"], "Divide both sides by 2π."],
    ["y = kx²", "x", "x = √(y/k)", ["x = y/k", "x = √y/k", "x = √(ky)"], "Divide by k, then take the square root."],
    ["T = 5(p - q)", "p", "p = T/5 + q", ["p = 5T + q", "p = T/5 - q", "p = (T + q)/5"], "Divide by 5, then add q."],
  ] as [string, string, string, string[], string][]);
  return choice(r, `Make ${x[1]} the subject.`, x[0], x[2], x[3], x[4]);
};
export const algFraction: Maker = (r) => {
  const a = nz(r, -7, 7), k = r.int(2, 6);
  let b = nz(r, -7, 7);
  if (a === b) b = -a;
  return r.chance(0.5)
    ? choice(r, "Simplify.", `${poly([[1, "x²"], [a + b, "x"], [a * b, ""]])} over ${br(a)}`, `${poly([[1, "x"], [b, ""]])}`, [poly([[1, "x"], [a, ""]]), poly([[1, "x"], [-b, ""]]), poly([[1, "x"], [a * b, ""]]), poly([[1, "x"], [a + b, ""]])].filter((s) => s !== poly([[1, "x"], [b, ""]])), `The top is ${br(a)}${br(b)}. Cancel ${br(a)}.`)
    : choice(r, "Simplify.", `x/${k} + x/${k + 1}`, `${2 * k + 1}x/${k * (k + 1)}`, [`2x/${2 * k + 1}`, `${2 * k + 1}x/${2 * k + 1}`, `x/${k * (k + 1)}`], `Common bottom ${k * (k + 1)}: ${k + 1}x + ${k}x = ${2 * k + 1}x.`);
};

// ---------- Indices, surds, standard form, logs ----------

export const indices: Maker = (r) => {
  const a = r.int(2, 9), b = r.int(2, 7), k = r.int(0, 2), base = r.pick(["x", "a", "2", "5"]);
  if (k === 0) return type(`Write as one power of ${base}. What is the power?`, `${base}${sup(a)} × ${base}${sup(b)} = ${base}^?`, a + b, `When multiplying, add the powers: ${a} + ${b} = ${a + b}.`);
  if (k === 1) return type(`Write as one power of ${base}. What is the power?`, `${base}${sup(a + b)} ÷ ${base}${sup(b)} = ${base}^?`, a, `When dividing, subtract the powers: ${a + b} - ${b} = ${a}.`);
  return type(`Write as one power of ${base}. What is the power?`, `(${base}${sup(a)})${sup(b)} = ${base}^?`, a * b, `A power of a power: multiply them, ${a} × ${b} = ${a * b}.`);
};
export const fracIndex: Maker = (r) => {
  const b = r.int(2, 5), n = b <= 3 ? r.int(2, 4) : r.int(2, 3), m = r.int(1, n === 2 ? 3 : 2), N = b ** n, neg = r.chance(0.35);
  if (m === n) return fracIndex(r);
  return type(neg ? "Work out. Write a fraction (like 1/9)." : "Work out.", `${N}^(${neg ? "-" : ""}${m}/${n}) = ?`, neg ? `1/${b ** m}` : b ** m, `${n === 2 ? "√" : `${sup(n)}√`}${N} = ${b}.${m > 1 ? ` ${b}${sup(m)} = ${b ** m}.` : ""}${neg ? ` The minus sign means 1 over it: 1/${b ** m}.` : ""}`, { say: `${N} to the power ${neg ? "minus " : ""}${m} over ${n}` });
};
export const standardForm: Maker = (r) => {
  const m = r.int(11, 99) / 10, p = r.pick([3, 4, 5, 6, -2, -3, -4]), n = Number((m * 10 ** p).toFixed(8));
  const f = (a: number, q: number) => `${fmt(a)} × 10${sup(q)}`;
  return choice(r, "Write in standard form.", p > 0 ? fmt(n) : n.toFixed(-p + (Number.isInteger(m) ? 0 : 1)), f(m, p), [f(m, p + 1), f(m, -p), f(m * 10, p), f(m, p - 1)], `Put the point after the first digit: ${fmt(m)}. It moved ${Math.abs(p)} places, so the power is ${p}.`);
};
export const surd: Maker = (r) => {
  const a = r.int(2, 7), b = r.pick([2, 3, 5, 6, 7, 10]);
  if (r.chance(0.5)) return choice(r, "Simplify the surd.", `√${a * a * b}`, `${a}√${b}`, [`${b}√${a}`, `${a * a}√${b}`, `${a + 1}√${b}`], `${a * a * b} = ${a * a} × ${b}, and √${a * a} = ${a}.`);
  return type("Simplify.", `√${b} × √${b * a * a} = ?`, a * b, `√${b} × √${b * a * a} = √${b * b * a * a} = ${a * b}.`);
};
export const logs: Maker = (r) => {
  const b = r.int(2, 5), n = r.int(1, b === 2 ? 7 : 4), k = r.int(0, 2);
  if (k === 0) return type("Work out.", `log base ${b} of ${b ** n} = ?`, n, `${b}${sup(n)} = ${b ** n}, so the log is ${n}.`);
  if (k === 1) return type("Solve for x.", `${b}ˣ = ${b ** n}`, n, `${b ** n} = ${b}${sup(n)}, so x = ${n}.`, { say: `${b} to the power x equals ${b ** n}. Solve for x.` });
  const p = r.int(2, 9);
  let q = r.int(2, 9);
  if (q === p) q++;
  const plus = r.chance(0.5);
  return plus
    ? choice(r, "Write as one logarithm.", `log ${p} + log ${q}`, `log ${p * q}`, [`log ${p + q}`, `log ${p}/${q}`, `log ${Math.abs(p - q)}`], "Adding logs multiplies the numbers.")
    : choice(r, "Write as one logarithm.", `log ${p * q} - log ${q}`, `log ${p}`, [`log ${p * q - q}`, `log ${p * q * q}`, `log ${q}`], "Subtracting logs divides the numbers.");
};

// ---------- Graphs and functions ----------

export const coordinates: Maker = (r) => {
  const a = r.int(-5, 5), b = r.int(-5, 5), c = r.int(1, 6), d = r.int(1, 6), k = r.pick(["right", "left", "up", "down"]);
  const [x, y] = k === "right" ? [a + c, b] : k === "left" ? [a - c, b] : k === "up" ? [a, b + d] : [a, b - d];
  const n = k === "right" || k === "left" ? c : d;
  return choice(r, `Start at (${a}, ${b}) and move ${n} ${k}. Where are you?`, undefined, `(${x}, ${y})`, [`(${y}, ${x})`, `(${2 * a - x}, ${2 * b - y})`, `(${a + (y - b)}, ${b + (x - a)})`], "Right and left change the first number (x). Up and down change the second number (y).");
};
export const gradient: Maker = (r) => {
  const m = nz(r, -5, 5), dx = r.int(1, 5), a = r.int(-4, 4), b = r.int(-6, 6);
  return type(`Find the gradient of the line through (${a}, ${b}) and (${a + dx}, ${b + m * dx}).`, undefined, m, `Change in y ÷ change in x = ${m * dx} ÷ ${dx} = ${m}.`);
};
export const lineEq: Maker = (r) => {
  const m = nz(r, -6, 6);
  let c = nz(r, -8, 8);
  if (c === m) c = -m;
  const k = r.int(0, 2), eq = `y = ${poly([[m, "x"], [c, ""]])}`;
  if (k === 0) return type("What is the gradient of the line?", eq, m, `In y = mx + c, m is the gradient: ${m}.`);
  if (k === 1) return type("Where does the line cross the y-axis? Give y.", eq, c, `In y = mx + c, c is where it crosses the y-axis: ${c}.`);
  return choice(r, `Which line has gradient ${m} and crosses the y-axis at ${c}?`, undefined, eq, [`y = ${poly([[c, "x"], [m, ""]])}`, `y = ${poly([[-m, "x"], [c, ""]])}`, `y = ${poly([[m, "x"], [-c, ""]])}`], `Use y = mx + c with m = ${m} and c = ${c}.`);
};
export const perpendicular: Maker = (r) => {
  const m = r.int(2, 7), neg = r.chance(0.5), par2 = r.chance(0.3), g = neg ? -m : m;
  return choice(r, `A line is ${par2 ? "parallel" : "perpendicular"} to y = ${poly([[g, "x"], [r.int(1, 9), ""]])}. What is its gradient?`, undefined, par2 ? String(g) : neg ? `1/${m}` : `-1/${m}`, [`1/${m}`, `-1/${m}`, String(g), String(-g)], par2 ? "Parallel lines have the same gradient." : `Perpendicular gradients multiply to -1: -1 ÷ ${par(g)}.`);
};
export const midDistance: Maker = (r) => {
  const [p, q, h] = r.pick(TRIPLES.slice(0, 5)), a = r.int(-5, 5), b = r.int(-5, 5);
  if (r.chance(0.5)) return type(`Find the distance between (${a}, ${b}) and (${a + p}, ${b + q}).`, undefined, h, `√(${p}² + ${q}²) = √${h * h} = ${h}.`);
  const c = a + 2 * r.int(1, 5), d = b - 2 * r.int(1, 5);
  return choice(r, `Find the midpoint of (${a}, ${b}) and (${c}, ${d}).`, undefined, `(${(a + c) / 2}, ${(b + d) / 2})`, [`(${c - a}, ${d - b})`, `(${(b + d) / 2}, ${(a + c) / 2})`, `(${(c - a) / 2}, ${(d - b) / 2})`], "Average the x values, then average the y values.");
};
export const functions: Maker = (r) => {
  const a = r.int(2, 6), b = nz(r, -9, 9), x = r.int(-4, 8), c = r.int(1, 5), k = r.int(0, 2), f = poly([[a, "x"], [b, ""]]);
  if (k === 0) return type(`f(x) = ${f}. Find f(${x}).`, undefined, a * x + b, `${a} × ${par(x)} ${signed(b)} = ${a * x + b}.`);
  if (k === 1) return type(`f(x) = ${f} and g(x) = x + ${c}. Find fg(${x}).`, undefined, a * (x + c) + b, `Do g first: g(${x}) = ${x + c}. Then f(${x + c}) = ${a * (x + c) + b}.`);
  return choice(r, "Find the inverse function.", `f(x) = ${f}`, `(x ${b < 0 ? "+" : "-"} ${Math.abs(b)})/${a}`, [`(x ${b < 0 ? "-" : "+"} ${Math.abs(b)})/${a}`, `x/${a} ${b < 0 ? "+" : "-"} ${Math.abs(b)}`, `${a}(x ${b < 0 ? "+" : "-"} ${Math.abs(b)})`], `Undo in reverse order: ${b < 0 ? `add ${-b}` : `take away ${b}`}, then divide by ${a}.`);
};

// ---------- Geometry and trigonometry ----------

export const anglesParallel: Maker = (r) => {
  const a = 5 * r.int(6, 30), [n, same] = r.pick([["alternate", true], ["corresponding", true], ["co-interior", false], ["vertically opposite", true]] as [string, boolean][]);
  if (a === 90) return anglesParallel(r);
  return type(`${n === "vertically opposite" ? "Two lines cross" : "A line crosses two parallel lines"}. One angle is ${a}°. How many degrees is its ${n} angle?`, undefined, same ? a : 180 - a, same ? `${n[0].toUpperCase()}${n.slice(1)} angles are equal.` : `Co-interior angles add up to 180°: 180 - ${a} = ${180 - a}.`);
};
export const polygon: Maker = (r) => {
  const n = r.pick([5, 6, 8, 9, 10, 12]), k = r.int(0, 2);
  if (k === 0) return type(`Find the sum of the interior angles of a shape with ${n} sides, in degrees.`, undefined, (n - 2) * 180, `(${n} - 2) × 180 = ${(n - 2) * 180}°.`);
  if (k === 1) return type(`Find one exterior angle of a regular shape with ${n} sides, in degrees.`, undefined, 360 / n, `360 ÷ ${n} = ${360 / n}°.`);
  return type(`Find one interior angle of a regular shape with ${n} sides, in degrees.`, undefined, 180 - 360 / n, `Exterior angle = 360 ÷ ${n} = ${360 / n}. Interior = 180 - ${360 / n} = ${180 - 360 / n}°.`);
};
export const pythagoras: Maker = (r) => {
  const [a, b, c] = r.pick(TRIPLES);
  return r.chance(0.5)
    ? type(`A right-angled triangle has short sides ${a} cm and ${b} cm. Find the longest side, in cm.`, undefined, c, `${a}² + ${b}² = ${a * a + b * b}. √${c * c} = ${c} cm.`)
    : type(`A right-angled triangle has longest side ${c} cm and another side ${a} cm. Find the third side, in cm.`, undefined, b, `${c}² - ${a}² = ${c * c - a * a}. √${b * b} = ${b} cm.`);
};
export const trigRatio: Maker = (r) => {
  const [a, b, c] = r.pick(TRIPLES), k = r.pick(["sin", "cos", "tan"]);
  const v = k === "sin" ? [a, c] : k === "cos" ? [b, c] : [a, b];
  return choice(r, `In a right-angled triangle, the side opposite angle A is ${a}, the adjacent side is ${b} and the hypotenuse is ${c}. Find ${k} A.`, undefined, `${v[0]}/${v[1]}`, [`${a}/${c}`, `${b}/${c}`, `${a}/${b}`, `${c}/${a}`], "sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent.");
};
export const trigExact: Maker = (r) => {
  const t = r.pick([["sin 30°", "1/2"], ["cos 60°", "1/2"], ["tan 45°", "1"], ["sin 60°", "√3/2"], ["cos 30°", "√3/2"], ["sin 45°", "√2/2"], ["cos 45°", "√2/2"], ["tan 60°", "√3"], ["sin 90°", "1"], ["cos 0°", "1"], ["cos 90°", "0"], ["tan 30°", "√3/3"], ["cos 180°", "-1"], ["sin 150°", "1/2"], ["cos 120°", "-1/2"]]);
  return choice(r, "Give the exact value.", t[0], t[1], r.shuffle(["1/2", "√3/2", "√2/2", "1", "0", "√3", "-1/2", "√3/3"]), "Use the 30-60-90 triangle (sides 1, √3, 2) and the 45-45-90 triangle (sides 1, 1, √2).");
};
export const sineCosineRule: Maker = (r) => {
  const a = r.int(3, 9), b = r.int(3, 9), k = r.int(0, 2);
  if (k === 0) return type(`Two sides of a triangle are ${a} cm and ${2 * b} cm, with 30° between them. Find the area, in cm².`, undefined, (a * b) / 2, `Area = ½ab sin C = ½ × ${a} × ${2 * b} × ½ = ${(a * b) / 2}.`);
  if (k === 1) return type(`Two sides of a triangle are ${a} cm and ${b} cm, with 60° between them. Find the SQUARE of the third side.`, undefined, a * a + b * b - a * b, `c² = a² + b² - 2ab cos C = ${a * a} + ${b * b} - 2 × ${a} × ${b} × ½ = ${a * a + b * b - a * b}.`);
  return type(`In triangle ABC, angle A = 30°, a = ${a} cm and angle B = 90°. Find b, in cm.`, undefined, 2 * a, `a/sin A = b/sin B: b = ${a} × 1 ÷ ½ = ${2 * a}.`);
};
export const circleParts: Maker = (r) => {
  const rad = r.int(2, 12), k = r.int(0, 2);
  if (k === 0) return choice(r, `A circle has radius ${rad} cm. Find its circumference.`, undefined, `${2 * rad}π cm`, [`${rad}π cm`, `${rad * rad}π cm`, `${4 * rad}π cm`], `Circumference = 2πr = 2 × π × ${rad}.`);
  if (k === 1) return choice(r, `A circle has radius ${rad} cm. Find its area.`, undefined, `${rad * rad}π cm²`, [`${2 * rad}π cm²`, `${2 * rad * rad}π cm²`, `${rad}π cm²`], `Area = πr² = π × ${rad} × ${rad}.`);
  return type(`A circle has diameter ${2 * rad} cm. What is its radius, in cm?`, undefined, rad, "The radius is half the diameter.");
};
export const sector: Maker = (r) => {
  const rad = r.int(1, 5) * 6, d = r.pick([30, 60, 90, 120]), len = (2 * rad * d) / 360, ar = (rad * rad * d) / 360;
  return r.chance(0.5)
    ? choice(r, `Find the arc length of a sector with radius ${rad} cm and angle ${d}°.`, undefined, `${len}π cm`, [`${ar}π cm`, `${len * 2}π cm`, `${rad}π cm`, `${len + 1}π cm`], `${d}/360 × 2π × ${rad} = ${len}π.`)
    : choice(r, `Find the area of a sector with radius ${rad} cm and angle ${d}°.`, undefined, `${ar}π cm²`, [`${len}π cm²`, `${ar * 2}π cm²`, `${rad * rad}π cm²`, `${ar + 1}π cm²`], `${d}/360 × π × ${rad}² = ${ar}π.`);
};
export const radians: Maker = (r) => {
  const t = r.pick([[30, "π/6"], [45, "π/4"], [60, "π/3"], [90, "π/2"], [120, "2π/3"], [135, "3π/4"], [150, "5π/6"], [180, "π"], [270, "3π/2"], [360, "2π"]] as [number, string][]);
  if (r.chance(0.35)) {
    const rad = r.int(2, 12), th = r.int(1, 5) / 2;
    return r.chance(0.5) ? type(`A sector has radius ${rad} cm and angle ${th} radians. Find the arc length in cm.`, undefined, rad * th, `s = rθ = ${rad} × ${th} = ${rad * th}.`) : type(`A sector has radius ${rad} cm and angle ${th} radians. Find the area in cm².`, undefined, (rad * rad * th) / 2, `A = ½r²θ = ½ × ${rad * rad} × ${th} = ${(rad * rad * th) / 2}.`);
  }
  return choice(r, "Change to radians.", `${t[0]}°`, t[1], r.shuffle(["π/6", "π/4", "π/3", "π/2", "2π/3", "3π/4", "π", "2π"]), `180° = π, so ${t[0]}° = ${t[0]}π/180 = ${t[1]}.`);
};
export const cylinder: Maker = (r) => {
  const a = r.int(2, 9), h = r.int(2, 12);
  return r.chance(0.5)
    ? choice(r, `Find the volume of a cylinder with radius ${a} cm and height ${h} cm.`, undefined, `${a * a * h}π cm³`, [`${2 * a * h}π cm³`, `${a * h}π cm³`, `${a * a * h * 2}π cm³`], `V = πr²h = π × ${a * a} × ${h} = ${a * a * h}π.`)
    : type(`A prism has a cross-section of area ${a * 3} cm² and length ${h} cm. Find its volume in cm³.`, undefined, a * 3 * h, `Volume = area of cross-section × length = ${a * 3} × ${h} = ${a * 3 * h}.`);
};
export const similar: Maker = (r) => {
  const a = r.int(2, 6), b = r.int(3, 9), k = r.int(2, 5), m = r.int(0, 2);
  if (m === 0) return type(`Two triangles are similar. Sides ${a} cm and ${b} cm in the small one match ${a * k} cm and x cm in the big one. Find x.`, undefined, b * k, `Scale factor = ${a * k} ÷ ${a} = ${k}. x = ${b} × ${k} = ${b * k}.`);
  if (m === 1) return type(`Two similar shapes have lengths in the ratio 1 : ${k}. The small one has area ${b} cm². Find the area of the big one, in cm².`, undefined, b * k * k, `Areas scale by ${k}² = ${k * k}: ${b} × ${k * k} = ${b * k * k}.`);
  return type(`Two similar solids have lengths in the ratio 1 : ${k}. The small one has volume ${b} cm³. Find the volume of the big one, in cm³.`, undefined, b * k ** 3, `Volumes scale by ${k}³ = ${k ** 3}: ${b} × ${k ** 3} = ${b * k ** 3}.`);
};
export const bearing: Maker = (r) => {
  const b = 5 * r.int(2, 70), t = (x: number) => String(x).padStart(3, "0");
  const back = (b + 180) % 360;
  return choice(r, `The bearing of B from A is ${t(b)}°. What is the bearing of A from B?`, undefined, `${t(back)}°`, [`${t((360 - b) % 360)}°`, `${t((b + 90) % 360)}°`, `${t(b)}°`], `Add or take away 180°: ${back}°, written with three figures.`);
};
export const circleTheorem: Maker = (r) => {
  const a = 5 * r.int(5, 16), k = r.int(0, 3);
  if (k === 0) return type(`An angle at the circumference is ${a}°. How many degrees is the angle at the centre on the same arc?`, undefined, 2 * a, `The angle at the centre is twice the angle at the circumference: ${2 * a}°.`);
  if (k === 1) return type(`Two opposite angles of a cyclic quadrilateral: one is ${a}°. How many degrees is the other?`, undefined, 180 - a, `Opposite angles add up to 180°: ${180 - a}°.`);
  if (k === 2) return type(`AB is a diameter and C is on the circle. Angle CAB is ${a}°. How many degrees is angle ABC?`, undefined, 90 - a > 0 ? 90 - a : 0, "The angle in a semicircle is 90°, so the other two add up to 90°.");
  return type(`Two angles stand on the same arc at the circumference. One is ${a}°. How many degrees is the other?`, undefined, a, "Angles in the same segment are equal.");
};
export const vectors: Maker = (r) => {
  const a = r.int(-6, 6), b = r.int(-6, 6), c = r.int(-6, 6), d = r.int(-6, 6), k = r.int(2, 4), m = r.int(0, 1);
  if (m === 0) return choice(r, `a = (${a}, ${b}) and b = (${c}, ${d}). Find ${k}a + b.`, undefined, `(${k * a + c}, ${k * b + d})`, [`(${a + c}, ${b + d})`, `(${k * (a + c)}, ${k * (b + d)})`, `(${k * a - c}, ${k * b - d})`, `(${k * a + c + 1}, ${k * b + d})`], `${k}a = (${k * a}, ${k * b}). Add b to each part.`);
  const [p, q, h] = r.pick(TRIPLES);
  return type(`Find the length (magnitude) of the vector (${p}, ${-q}).`, undefined, h, `√(${p}² + ${q}²) = √${h * h} = ${h}.`);
};
export const dot: Maker = (r) => {
  const v = Array.from({ length: 6 }, () => r.int(-5, 5)), n = v[0] * v[3] + v[1] * v[4] + v[2] * v[5];
  return type(`Find the scalar product a · b, where a = (${v[0]}, ${v[1]}, ${v[2]}) and b = (${v[3]}, ${v[4]}, ${v[5]}).`, undefined, n, `Multiply matching parts and add: ${par(v[0] * v[3])} + ${par(v[1] * v[4])} + ${par(v[2] * v[5])} = ${n}.${n === 0 ? " Zero means they are perpendicular." : ""}`);
};
export const sets: Maker = (r) => {
  const all = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), both = all.slice(0, 2), A = [...both, ...all.slice(2, 4)].sort(), B = [...both, ...all.slice(4, 6)].sort();
  const u = r.chance(0.5), s = (x: number[]) => `{${[...x].sort().join(", ")}}`, U = [...new Set([...A, ...B])];
  return choice(r, `A = ${s(A)} and B = ${s(B)}. Find A ${u ? "∪" : "∩"} B.`, undefined, u ? s(U) : s(both), [u ? s(both) : s(U), s(all.slice(2, 4)), s(all.slice(4, 6))], u ? "∪ (union) means in A or B or both." : "∩ (intersection) means in both A and B.", { say: `Find A ${u ? "union" : "intersection"} B.` });
};
export const variation: Maker = (r) => {
  const k = r.int(2, 9), a = r.int(2, 6);
  let b = r.int(2, 9);
  if (a === b) b++;
  const m = r.int(0, 2);
  if (m === 0) return type(`y is directly proportional to x. y = ${k * a} when x = ${a}. Find y when x = ${b}.`, undefined, k * b, `y = kx, k = ${k * a} ÷ ${a} = ${k}. y = ${k} × ${b} = ${k * b}.`);
  if (m === 1) return type(`y is inversely proportional to x. y = ${k * b} when x = ${a}. Find y when x = ${b}.`, undefined, k * a, `y = k/x, k = ${k * b} × ${a} = ${k * b * a}. y = ${k * a * b} ÷ ${b} = ${k * a}.`);
  return type(`y is proportional to x². y = ${k * a * a} when x = ${a}. Find y when x = ${b}.`, undefined, k * b * b, `y = kx², k = ${k * a * a} ÷ ${a * a} = ${k}. y = ${k} × ${b * b} = ${k * b * b}.`);
};
export const twoEvents: Maker = (r) => {
  const a = r.int(2, 6), b = r.int(2, 6), t = a + b, rep = r.chance(0.5), N = rep ? a * a : a * (a - 1), D = rep ? t * t : t * (t - 1);
  return type(`A bag has ${a} red and ${b} green balls. Two are taken ${rep ? "one after the other, putting the first back" : "without putting the first back"}. Find the probability that both are red. (Fraction in simplest form.)`, undefined, frac(N, D), `${a}/${t} × ${rep ? a : a - 1}/${rep ? t : t - 1} = ${N}/${D}${frac(N, D) !== `${N}/${D}` ? ` = ${frac(N, D)}` : ""}.`);
};
export const freqMean: Maker = (r) => {
  const x = [1, 2, 3, 4], f = x.map(() => r.int(1, 6)), n = f.reduce((a, b) => a + b, 0), s = x.reduce((a, v, i) => a + v * f[i], 0);
  if (s % n && (s * 10) % n) return freqMean(r);
  return type("The table shows scores and how many children got each. Find the mean score.", `score 1, 2, 3, 4 → children ${f.join(", ")}`, s / n, `Total = ${x.map((v, i) => `${v}×${f[i]}`).join(" + ")} = ${s}. Children = ${n}. ${s} ÷ ${n} = ${fmt(s / n)}.`);
};

// ---------- Series, counting ----------

export const apTerm: Maker = (r) => {
  const a = r.int(-5, 12), d = nz(r, -5, 8), n = r.int(8, 30);
  if (r.chance(0.5)) return type(`An arithmetic series has first term ${a} and common difference ${d}. Find term ${n}.`, undefined, a + (n - 1) * d, `a + (n - 1)d = ${a} + ${n - 1} × ${par(d)} = ${a + (n - 1) * d}.`);
  return type(`An arithmetic series has first term ${a} and common difference ${d}. Find the sum of the first ${n} terms.`, undefined, (n / 2) * (2 * a + (n - 1) * d), `n/2 × [2a + (n - 1)d] = ${n}/2 × ${2 * a + (n - 1) * d} = ${(n / 2) * (2 * a + (n - 1) * d)}.`);
};
export const gpTerm: Maker = (r) => {
  const a = r.int(1, 6), q = r.int(2, 4), n = r.int(4, 6);
  if (r.chance(0.5)) return type(`A geometric series has first term ${a} and common ratio ${q}. Find term ${n}.`, undefined, a * q ** (n - 1), `ar${sup("n")}⁻¹ = ${a} × ${q}${sup(n - 1)} = ${a * q ** (n - 1)}.`);
  const k = r.int(2, 5), A = k * r.int(2, 9), top = r.int(1, k - 1);
  if (gcd(top, k) !== 1 || (A * k) % (k - top)) return gpTerm(r);
  return type(`A geometric series has first term ${A} and common ratio ${top}/${k}. Find its sum to infinity.`, undefined, (A * k) / (k - top), `S = a ÷ (1 - r) = ${A} ÷ ${frac(k - top, k)} = ${(A * k) / (k - top)}.`);
};
export const permComb: Maker = (r) => {
  const n = r.int(5, 9), k = r.int(2, 4);
  return r.chance(0.5)
    ? type(`In how many ways can ${k} students be chosen from ${n}? (Order does not matter.)`, undefined, nCr(n, k), `${n}C${k} = ${nCr(n, k)}.`)
    : type(`In how many ways can ${k} of ${n} different books be arranged in a row?`, undefined, factorial(n) / factorial(n - k), `${n}P${k} = ${Array.from({ length: k }, (_, i) => n - i).join(" × ")} = ${factorial(n) / factorial(n - k)}.`);
};
export const binomialCoef: Maker = (r) => {
  const n = r.int(3, 6), k = r.int(1, n - 1), a = r.int(1, 3);
  return type(`Find the coefficient of ${xp(k)} in the expansion of (1 + ${co(a, "x")})${sup(n)}.`, undefined, nCr(n, k) * a ** k, `${n}C${k} × ${a}${sup(k)} = ${nCr(n, k)} × ${a ** k} = ${nCr(n, k) * a ** k}.`);
};

// ---------- Calculus ----------

export const diffPower: Maker = (r) => {
  const a = r.int(2, 6), n = r.int(3, 6), b = nz(r, -9, 9), c = nz(r, -9, 9);
  return choice(r, "Differentiate.", `y = ${poly([[a, xp(n)], [b, "x"], [c, ""]])}`, poly([[a * n, xp(n - 1)], [b, ""]]), [poly([[a * n, xp(n)], [b, ""]]), poly([[a, xp(n - 1)], [b, ""]]), poly([[a * n, xp(n - 1)], [b, "x"]])], `Multiply by the power, then take one off the power: ${a} × ${n} = ${a * n}. The number on its own disappears.`);
};
export const gradientAt: Maker = (r) => {
  const a = r.int(1, 5), b = nz(r, -9, 9), x = r.int(-3, 4);
  return type(`Find the gradient of y = ${poly([[a, "x²"], [b, "x"]])} at x = ${x}.`, undefined, 2 * a * x + b, `dy/dx = ${poly([[2 * a, "x"], [b, ""]])}. At x = ${x}: ${2 * a * x + b}.`);
};
export const stationary: Maker = (r) => {
  const a = nz(r, -3, 3), h = nz(r, -6, 6), c = r.int(-9, 9), eq = poly([[a, "x²"], [-2 * a * h, "x"], [c, ""]]);
  return r.chance(0.6)
    ? type(`Find the x-coordinate of the stationary point of y = ${eq}.`, undefined, h, `dy/dx = ${poly([[2 * a, "x"], [-2 * a * h, ""]])} = 0, so x = ${h}.`)
    : choice(r, `Is the stationary point of y = ${eq} a maximum or a minimum?`, undefined, a > 0 ? "minimum" : "maximum", ["minimum", "maximum"], `The second derivative is ${2 * a}, which is ${a > 0 ? "positive: a minimum" : "negative: a maximum"}.`);
};
export const integrate: Maker = (r) => {
  const n = r.int(1, 4), k = r.int(1, 5), b = nz(r, -8, 8), A = k * (n + 1);
  return choice(r, "Integrate.", `∫ (${poly([[A, xp(n)], [b, ""]])}) dx`, `${poly([[k, xp(n + 1)], [b, "x"]])} + c`, [`${poly([[A, xp(n + 1)], [b, "x"]])} + c`, `${poly([[A * n, xp(n - 1)]])} + c`, `${poly([[k, xp(n)], [b, "x"]])} + c`], `Add one to the power, then divide by the new power: ${A} ÷ ${n + 1} = ${k}. Do not forget + c.`);
};
export const definite: Maker = (r) => {
  const k = r.int(1, 3), b = r.int(0, 5), lo = r.int(0, 2), hi = lo + r.int(1, 3), F = (x: number) => k * x ** 3 + b * x;
  return type("Work out the definite integral.", `∫ from ${lo} to ${hi} of (${poly([[3 * k, "x²"], [b, ""]])}) dx`, F(hi) - F(lo), `Integrate: ${poly([[k, "x³"], [b, "x"]])}. At ${hi}: ${F(hi)}. At ${lo}: ${F(lo)}. Subtract: ${F(hi) - F(lo)}.`);
};
export const chain: Maker = (r) => {
  const a = r.int(2, 5), b = nz(r, -7, 7), n = r.int(3, 6);
  return choice(r, "Differentiate.", `y = ${br(b, "x", a)}${sup(n)}`, `${a * n}${br(b, "x", a)}${sup(n - 1)}`, [`${n}${br(b, "x", a)}${sup(n - 1)}`, `${a * n}${br(b, "x", a)}${sup(n)}`, `${a}${br(b, "x", a)}${sup(n - 1)}`], `Bring down the power and multiply by the derivative of the bracket (${a}): ${n} × ${a} = ${a * n}.`);
};
export const tangent: Maker = (r) => {
  const a = r.int(1, 3), x = nz(r, -3, 4), c = r.int(-5, 5), y = a * x * x + c, m = 2 * a * x, k = y - m * x;
  return choice(r, `Find the tangent to y = ${poly([[a, "x²"], [c, ""]])} at x = ${x}.`, undefined, `y = ${poly([[m, "x"], [k, ""]])}`, [`y = ${poly([[m, "x"], [y, ""]])}`, `y = ${poly([[-m, "x"], [k, ""]])}`, `y = ${poly([[2 * a, "x"], [k, ""]])}`, `y = ${poly([[m, "x"], [k + 1, ""]])}`], `At x = ${x}, y = ${y} and the gradient is ${m}. y - ${par(y)} = ${m}(x - ${par(x)}) gives y = ${poly([[m, "x"], [k, ""]])}.`);
};
export const kinematics: Maker = (r) => {
  const u = r.int(0, 12), a = r.int(1, 6), t = r.int(2, 8), k = r.int(0, 2);
  if (k === 0) return type(`A car starts at ${u} m/s and accelerates at ${a} m/s² for ${t} s. Find its final speed in m/s.`, undefined, u + a * t, `v = u + at = ${u} + ${a} × ${t} = ${u + a * t}.`);
  if (k === 1) return type(`A car starts at ${u} m/s and accelerates at ${2 * a} m/s² for ${t} s. How far does it go, in metres?`, undefined, u * t + a * t * t, `s = ut + ½at² = ${u * t} + ${a * t * t} = ${u * t + a * t * t}.`);
  return type(`A particle has displacement s = ${poly([[a, "t²"], [u, "t"]])} metres. Find its velocity at t = ${t}, in m/s.`, undefined, 2 * a * t + u, `v = ds/dt = ${poly([[2 * a, "t"], [u, ""]])}. At t = ${t}: ${2 * a * t + u}.`);
};
export const newton: Maker = (r) => {
  const m = r.int(2, 12), a = r.int(2, 9), f = r.int(1, 15);
  return r.chance(0.5)
    ? type(`A ${m} kg box is pulled with ${m * a + f} N against a friction of ${f} N. Find its acceleration in m/s².`, undefined, a, `Resultant = ${m * a} N. a = F ÷ m = ${m * a} ÷ ${m} = ${a}.`)
    : type(`What resultant force, in newtons, gives a ${m} kg mass an acceleration of ${a} m/s²?`, undefined, m * a, `F = ma = ${m} × ${a} = ${m * a} N.`);
};
export const expectation: Maker = (r) => {
  const p = r.pick([[2, 3, 5], [1, 4, 5], [3, 3, 4], [2, 2, 6], [4, 1, 5], [5, 3, 2]]), x = [r.int(0, 2), r.int(3, 5), r.int(6, 9)], e = x.reduce((s, v, i) => s + v * p[i], 0) / 10;
  return type("X has the probability table below. Find E(X).", `X: ${x.join(", ")} → P: ${p.map((v) => v / 10).join(", ")}`, e, `Multiply each value by its probability and add: ${x.map((v, i) => `${v}×${p[i] / 10}`).join(" + ")} = ${fmt(e)}.`);
};
export const binomialDist: Maker = (r) => {
  const n = 5 * r.int(2, 20), p = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]);
  return r.chance(0.5)
    ? type(`X ~ B(${n}, ${p}). Find the mean of X.`, undefined, n * p, `Mean = np = ${n} × ${p} = ${fmt(n * p)}.`)
    : type(`X ~ B(${n}, ${p}). Find the variance of X.`, undefined, n * p * (1 - p), `Variance = np(1 - p) = ${n} × ${p} × ${fmt(1 - p)} = ${fmt(n * p * (1 - p))}.`);
};
export const normalZ: Maker = (r) => {
  const mu = r.int(20, 80), sd = r.int(2, 10), z = r.pick([-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2]);
  return type(`X is normal with mean ${mu} and standard deviation ${sd}. Find the z-value of X = ${fmt(mu + z * sd)}.`, undefined, z, `z = (x - mean) ÷ sd = ${fmt(z * sd)} ÷ ${sd} = ${z}.`);
};
export const trigIdentity: Maker = (r) => {
  const t = r.pick([
    ["sin²θ + cos²θ", "1", ["0", "tan θ", "2"], "This is the main identity: sin²θ + cos²θ = 1."],
    ["sin θ / cos θ", "tan θ", ["cot θ", "1", "sec θ"], "By definition tan θ = sin θ / cos θ."],
    ["1 - cos²θ", "sin²θ", ["cos²θ", "tan²θ", "1"], "Rearrange sin²θ + cos²θ = 1."],
    ["1 + tan²θ", "sec²θ", ["cosec²θ", "sin²θ", "cot²θ"], "Divide sin²θ + cos²θ = 1 by cos²θ."],
    ["2 sin θ cos θ", "sin 2θ", ["cos 2θ", "sin²θ", "tan 2θ"], "The double angle formula for sine."],
    ["cos²θ - sin²θ", "cos 2θ", ["sin 2θ", "1", "tan 2θ"], "The double angle formula for cosine."],
    ["1 + cot²θ", "cosec²θ", ["sec²θ", "tan²θ", "cos²θ"], "Divide sin²θ + cos²θ = 1 by sin²θ."],
    ["1 - 2sin²θ", "cos 2θ", ["sin 2θ", "2cos²θ", "0"], "Use cos 2θ = cos²θ - sin²θ and cos²θ = 1 - sin²θ."],
    ["(1 - sin θ)(1 + sin θ)", "cos²θ", ["sin²θ", "1", "2cos θ"], "Expand to 1 - sin²θ, which is cos²θ."],
    ["tan θ cos θ", "sin θ", ["cos θ", "1", "sec θ"], "tan θ = sin θ/cos θ, and cos θ cancels."],
    ["2cos²θ - 1", "cos 2θ", ["sin 2θ", "sin²θ", "1"], "Use cos 2θ = cos²θ - sin²θ and sin²θ = 1 - cos²θ."],
    ["1 / cos θ", "sec θ", ["cosec θ", "cot θ", "sin θ"], "sec is short for one over cos."],
  ] as [string, string, string[], string][]);
  return choice(r, "Which is the same?", t[0], t[1], t[2], t[3]);
};
export const trigSolve: Maker = (r) => {
  const t = r.pick([["sin x = 1/2", 30, 150], ["cos x = 1/2", 60, 300], ["tan x = 1", 45, 225], ["sin x = -1/2", 210, 330], ["cos x = -1/2", 120, 240], ["tan x = -1", 135, 315], ["sin x = √3/2", 60, 120], ["cos x = √3/2", 30, 330]] as [string, number, number][]);
  return choice(r, "Solve for 0° ≤ x ≤ 360°.", t[0], `${t[1]}° and ${t[2]}°`, [`${t[1]}° and ${(t[1] + 90) % 360}°`, `${t[1]}° only`, `${(t[1] + 60) % 360}° and ${(t[2] + 45) % 360}°`], `The two angles in one turn are ${t[1]}° and ${t[2]}°.`);
};
export const diffRules: Maker = (r) => {
  const a = r.int(2, 6), n = r.int(2, 5);
  const t = r.pick([
    [`y = e${sup("")}^(${a}x)`, `${a}e^(${a}x)`, [`e^(${a}x)`, `${a}xe^(${a}x)`, `e^(${a}x)/${a}`], `The derivative of e^(kx) is ke^(kx).`],
    [`y = ln(${a}x)`, "1/x", [`${a}/x`, `1/(${a}x)`, `${a} ln x`], `ln(${a}x) = ln ${a} + ln x, and ln ${a} is just a number.`],
    [`y = sin(${a}x)`, `${a}cos(${a}x)`, [`-${a}cos(${a}x)`, `cos(${a}x)`, `${a}sin(${a}x)`], "sin becomes cos; multiply by the derivative of the inside."],
    [`y = cos(${a}x)`, `-${a}sin(${a}x)`, [`${a}sin(${a}x)`, `-sin(${a}x)`, `-${a}cos(${a}x)`], "cos becomes -sin; multiply by the derivative of the inside."],
    [`y = ${xp(n)}eˣ`, `eˣ(${xp(n)} + ${n}${xp(n - 1)})`, [`${n}${xp(n - 1)}eˣ`, `eˣ(${xp(n)} - ${n}${xp(n - 1)})`, `${xp(n)}eˣ`], "Product rule: first × derivative of second + second × derivative of first."],
    [`y = ${xp(n)} ln x`, `${n}${xp(n - 1)} ln x + ${xp(n - 1)}`, [`${n}${xp(n - 1)}/x`, `${n}${xp(n - 1)} ln x`, `${xp(n - 1)}`], `Product rule: ${n}${xp(n - 1)} × ln x, plus ${xp(n)} × 1/x = ${xp(n - 1)}.`],
  ] as [string, string, string[], string][]);
  return choice(r, "Differentiate.", t[0], t[1], t[2], t[3]);
};
export const quotient: Maker = (r) => {
  const a = r.int(1, 9), k = r.int(2, 5);
  return r.chance(0.5)
    ? choice(r, "Differentiate.", `y = x/(x + ${a})`, `${a}/(x + ${a})²`, [`1/(x + ${a})²`, `-${a}/(x + ${a})²`, `(2x + ${a})/(x + ${a})²`].filter((s) => s !== `${a}/(x + ${a})²`), `Quotient rule: [(x + ${a}) - x] over (x + ${a})² = ${a}/(x + ${a})².`)
    : choice(r, "Differentiate.", `y = ${k}/(x + ${a})`, `-${k}/(x + ${a})²`, [`${k}/(x + ${a})²`, `${k} ln(x + ${a})`, `-${k}/(x + ${a})`], `Write it as ${k}(x + ${a})⁻¹ and bring down the power.`);
};
export const intRules: Maker = (r) => {
  const a = r.int(2, 7);
  const t = r.pick([
    [`∫ e^(${a}x) dx`, `e^(${a}x)/${a} + c`, [`${a}e^(${a}x) + c`, `e^(${a}x) + c`, `e^(${a + 1}x)/${a + 1} + c`], "Divide by the number in front of x."],
    [`∫ ${a}/x dx`, `${a} ln|x| + c`, [`ln|x|/${a} + c`, `-${a}/x² + c`, `${a}x + c`], "The integral of 1/x is ln|x|."],
    [`∫ cos(${a}x) dx`, `sin(${a}x)/${a} + c`, [`-sin(${a}x)/${a} + c`, `${a}sin(${a}x) + c`, `sin(${a}x) + c`], "cos integrates to sin; divide by the number in front of x."],
    [`∫ sin(${a}x) dx`, `-cos(${a}x)/${a} + c`, [`cos(${a}x)/${a} + c`, `-${a}cos(${a}x) + c`, `-cos(${a}x) + c`], "sin integrates to -cos; divide by the number in front of x."],
    [`∫ 1/(x + ${a}) dx`, `ln|x + ${a}| + c`, [`-1/(x + ${a})² + c`, `ln|x| + ${a} + c`, `${a} ln|x| + c`], "One over a bracket integrates to ln of the bracket."],
    [`∫ (x + ${a})³ dx`, `(x + ${a})⁴/4 + c`, [`3(x + ${a})² + c`, `(x + ${a})⁴ + c`, `(x + ${a})³/3 + c`], "Add one to the power and divide by the new power."],
  ] as [string, string, string[], string][]);
  return choice(r, "Integrate.", t[0], t[1], t[2], t[3]);
};
export const partial: Maker = (r) => {
  const a = r.int(1, 6);
  let b = nz(r, -6, 6);
  if (a === -b || a === b) b = a + 1;
  const A = nz(r, -4, 5), B = nz(r, -4, 5), q = r.pick(["A", "B"]);
  return type(`${poly([[A + B, "x"], [A * b + B * a, ""]])} over ${br(a)}${br(b)} is written as A/${br(a)} + B/${br(b)}. Find ${q}.`, undefined, q === "A" ? A : B, `${q === "A" ? `Put x = ${-a}` : `Put x = ${-b}`} to remove the other letter: ${q} = ${q === "A" ? A : B}.`);
};
export const byParts: Maker = (r) => {
  const a = r.int(2, 5);
  const t = r.pick([
    ["∫ xeˣ dx", "xeˣ - eˣ + c", ["xeˣ + eˣ + c", "x²eˣ/2 + c", "eˣ + c"], "u = x, dv = eˣ dx: xeˣ - ∫ eˣ dx."],
    ["∫ x cos x dx", "x sin x + cos x + c", ["x sin x - cos x + c", "-x sin x + cos x + c", "x² sin x/2 + c"], "u = x, dv = cos x dx: x sin x - ∫ sin x dx."],
    ["∫ x sin x dx", "-x cos x + sin x + c", ["x cos x + sin x + c", "-x cos x - sin x + c", "-x² cos x/2 + c"], "u = x, dv = sin x dx: -x cos x + ∫ cos x dx."],
    ["∫ ln x dx", "x ln x - x + c", ["1/x + c", "x ln x + x + c", "ln x - x + c"], "Write it as 1 × ln x, with u = ln x."],
    [`∫ xe^(${a}x) dx`, `xe^(${a}x)/${a} - e^(${a}x)/${a * a} + c`, [`xe^(${a}x)/${a} + e^(${a}x)/${a * a} + c`, `xe^(${a}x) - e^(${a}x) + c`, `x²e^(${a}x)/2 + c`], `u = x, dv = e^(${a}x) dx, so v = e^(${a}x)/${a}.`],
    [`∫ ${a}x ln x dx`, `${a}x² ln x/2 - ${a}x²/4 + c`, [`${a}x² ln x/2 + ${a}x²/4 + c`, `${a} ln x + c`, `${a}x² ln x - ${a}x² + c`], "u = ln x, because it gets simpler when you differentiate it."],
  ] as [string, string, string[], string][]);
  return choice(r, "Integrate by parts.", t[0], t[1], t[2], t[3]);
};
const cx = (a: number, b: number) => (b === 0 ? String(a) : a === 0 ? co(b, "i") : poly([[a, ""], [b, "i"]]));
export const complexAdd: Maker = (r) => {
  const a = r.int(-6, 6), b = nz(r, -6, 6), c = r.int(-6, 6), d = nz(r, -6, 6), mul = r.chance(0.6);
  const z = `(${cx(a, b)})`, w = `(${cx(c, d)})`;
  return mul
    ? choice(r, "Multiply the complex numbers.", `${z}${w}`, cx(a * c - b * d, a * d + b * c), [cx(a * c + b * d, a * d + b * c), cx(a * c - b * d, a * d - b * c), cx(a * c, b * d), cx(a * c - b * d + 1, a * d + b * c)], `Expand and use i² = -1: real part ${a * c} - ${par(b * d)}, imaginary part ${a * d} + ${par(b * c)}.`)
    : choice(r, "Add the complex numbers.", `${z} + ${w}`, cx(a + c, b + d), [cx(a - c, b - d), cx(a + d, b + c), cx(a + c, b + d + 1), cx(a + c + 1, b + d)], "Add the real parts, then the imaginary parts.");
};
export const complexMod: Maker = (r) => {
  const [p, q, h] = r.pick(TRIPLES), s = r.pick([-1, 1]);
  return r.chance(0.6)
    ? type(`Find the modulus of ${cx(p, s * q)}.`, undefined, h, `√(${p}² + ${q}²) = ${h}.`)
    : type(`Find (${cx(p, q)})(${cx(p, -q)}).`, undefined, h * h, `A number times its conjugate is the modulus squared: ${p * p} + ${q * q} = ${h * h}.`);
};
export const diffEq: Maker = (r) => {
  const a = r.int(2, 6), k = r.int(2, 5);
  const t = r.pick([
    [`dy/dx = ${2 * a}x`, `y = ${a}x² + c`, [`y = ${2 * a}x² + c`, `y = ${2 * a} + c`, `y = ${a}x + c`], "Integrate both sides."],
    [`dy/dx = ${k}y`, `y = Ae^(${k}x)`, [`y = ${k}x + A`, `y = Ae^x`, `y = e^(x/${k}) + A`], `Separate: 1/y dy = ${k} dx, so ln|y| = ${k}x + c.`],
    [`dy/dx = -${k}y`, `y = Ae^(-${k}x)`, [`y = Ae^(${k}x)`, `y = -${k}x + A`, `y = A - e^(${k}x)`], "The minus sign means decay."],
    ["dy/dx = y/x", "y = Ax", ["y = Ae^x", "y = x + A", "y = A/x"], "Separate: 1/y dy = 1/x dx, so ln|y| = ln|x| + c."],
    ["dy/dx = x/y", "y² = x² + c", ["y = x + c", "y² = 2x + c", "y = Ae^x"], "Separate: y dy = x dx."],
    [`dy/dx = ${3 * k}x²y`, `y = Ae^(${k}x³)`, [`y = ${k}x³ + A`, `y = Ae^(${3 * k}x²)`, `y = Ae^(${3 * k}x³)`], `Separate: 1/y dy = ${3 * k}x² dx.`],
  ] as [string, string, string[], string][]);
  return choice(r, "Find the general solution.", t[0], t[1], t[2], t[3]);
};
export const iterate: Maker = (r) => {
  const a = r.int(2, 9), b = r.int(1, 9), x = r.int(1, 6);
  const one = (x + a) / 2, two = (one + a) / 2;
  return r.chance(0.5)
    ? type(`Use xₙ₊₁ = (xₙ + ${a})/2 with x₀ = ${x}. Find x₂.`, undefined, two, `x₁ = ${fmt(one)}, then x₂ = (${fmt(one)} + ${a})/2 = ${fmt(two)}.`)
    : (() => {
        const f = (v: number) => v ** 3 + v - (b * 5 + 3), k = [1, 2, 3].find((v) => f(v) < 0 && f(v + 1) > 0) ?? 1;
        if (!(f(k) < 0 && f(k + 1) > 0)) return iterate(r);
        return choice(r, `f(x) = x³ + x - ${b * 5 + 3} has one root. Between which whole numbers is it?`, undefined, `${k} and ${k + 1}`, [`${k + 1} and ${k + 2}`, `${k - 1} and ${k}`, `${k + 2} and ${k + 3}`], `f(${k}) = ${f(k)} and f(${k + 1}) = ${f(k + 1)}: the sign changes, so the root is between them.`);
      })();
};
export const poisson: Maker = (r) => {
  const m = r.int(2, 9), t = r.int(2, 6), k = r.int(0, 2);
  if (k === 0) return type(`Calls arrive at a mean rate of ${m} an hour (Poisson). What is the mean number in ${t} hours?`, undefined, m * t, `The mean scales with time: ${m} × ${t} = ${m * t}.`);
  if (k === 1) return type(`X ~ Po(${m}). What is the variance of X?`, undefined, m, "For a Poisson distribution the variance equals the mean.");
  return choice(r, `X ~ Po(${m}). Which is P(X = 0)?`, undefined, `e^(-${m})`, [`${m}e^(-${m})`, `1 - e^(-${m})`, `e^(${m})`], `P(X = 0) = e^(-${m}) × ${m}⁰/0! = e^(-${m}).`);
};
export const parametric: Maker = (r) => {
  const a = r.int(1, 4), b = r.int(1, 5), t = nz(r, 1, 5);
  return r.chance(0.5)
    ? type(`x = ${co(a, "t")} and y = ${poly([[a * b, "t²"]])}. Find dy/dx when t = ${t}.`, undefined, 2 * b * t, `dy/dt = ${2 * a * b}t and dx/dt = ${a}. dy/dx = ${2 * b}t = ${2 * b * t}.`)
    : choice(r, "Find dy/dx.", `x² + y² = ${(a + b) ** 2}`, "-x/y", ["x/y", "-y/x", "-2x"], "Differentiate each term: 2x + 2y dy/dx = 0, so dy/dx = -x/y.");
};
