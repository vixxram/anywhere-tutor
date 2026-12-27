// A small spreadsheet for written answers: cells hold text, numbers or formulas such as
// =SUM(B2:B5)*1.2. Pure and safe on both sides; formulas are parsed here, never evaluated as code.

export type Sheet = Record<string, string>;
export const COLS = 8;
export const MAX_ROWS = 60;
export const colName = (c: number) => String.fromCharCode(65 + c);
export const cellKey = (c: number, r: number) => `${colName(c)}${r + 1}`;
const KEY = new RegExp(`^[A-${colName(COLS - 1)}]([1-9]|[1-5]\\d|60)$`);
export const isCell = (k: string) => KEY.test(k);

type Value = number | string | (number | string)[];
class SheetError extends Error {}
const TOKENS = /\s*(?:(\d+(?:\.\d+)?|\.\d+)|"([^"]*)"|(\$?[A-Za-z]\$?\d{1,2})(?::(\$?[A-Za-z]\$?\d{1,2}))?|([A-Za-z]+)(?=\s*\()|(<=|>=|<>|[-+*/^%(),<>=&]))/y;

type Token = { t: "num"; v: number } | { t: "text"; v: string } | { t: "cell"; from: string; to?: string } | { t: "name"; v: string } | { t: "op"; v: string };

function tokenise(src: string): Token[] {
  const out: Token[] = [];
  const re = new RegExp(TOKENS.source, "y");
  const text = src.trimEnd().replaceAll("−", "-").replaceAll("×", "*").replaceAll("÷", "/");
  while (re.lastIndex < text.length) {
    const m = re.exec(text);
    if (!m) throw new SheetError("#NAME?");
    if (m[1] !== undefined) out.push({ t: "num", v: Number(m[1]) });
    else if (m[2] !== undefined) out.push({ t: "text", v: m[2] });
    else if (m[3]) out.push({ t: "cell", from: m[3].replaceAll("$", "").toUpperCase(), to: m[4]?.replaceAll("$", "").toUpperCase() });
    else if (m[5]) out.push({ t: "name", v: m[5].toUpperCase() });
    else out.push({ t: "op", v: m[6] });
  }
  return out;
}

const num = (v: Value): number => {
  const x = Array.isArray(v) ? v[0] : v;
  if (typeof x === "number") return x;
  if (x === undefined || x === "") return 0;
  throw new SheetError("#VALUE!");
};
const numbers = (args: Value[]) => args.flat().filter((x): x is number => typeof x === "number");
const npv = (rate: number, flows: number[]) => flows.reduce((n, f, i) => n + f / (1 + rate) ** (i + 1), 0);

function irr(flows: number[]): number {
  let lo = -0.99, hi = 10;
  const at = (r: number) => npv(r, flows);
  if (at(lo) * at(hi) > 0) throw new SheetError("#NUM!");
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (at(lo) * at(mid) <= 0) hi = mid; else lo = mid;
  }
  return (lo + hi) / 2;
}

const FUNCTIONS: Record<string, (a: Value[]) => number | string> = {
  SUM: (a) => numbers(a).reduce((x, y) => x + y, 0),
  AVERAGE: (a) => { const n = numbers(a); if (!n.length) throw new SheetError("#DIV/0!"); return n.reduce((x, y) => x + y, 0) / n.length; },
  MIN: (a) => Math.min(...numbers(a)),
  MAX: (a) => Math.max(...numbers(a)),
  COUNT: (a) => numbers(a).length,
  ABS: (a) => Math.abs(num(a[0])),
  SQRT: (a) => Math.sqrt(num(a[0])),
  LN: (a) => Math.log(num(a[0])),
  EXP: (a) => Math.exp(num(a[0])),
  POWER: (a) => num(a[0]) ** num(a[1]),
  ROUND: (a) => { const p = 10 ** (a[1] === undefined ? 0 : num(a[1])), n = num(a[0]); return (Math.sign(n) * Math.round(Math.abs(n) * p + 1e-9)) / p; },
  NPV: (a) => npv(num(a[0]), numbers(a.slice(1))),
  IRR: (a) => irr(numbers(a)),
  IF: (a) => { const v = num(a[0]) ? a[1] : (a[2] ?? 0); return (Array.isArray(v) ? v[0] : v) ?? 0; },
};
export const SHEET_FUNCTIONS = Object.keys(FUNCTIONS);

/** A typed cell as a value: 1,200 and (300) and 12% and $5 are numbers. */
export function plain(raw: string): number | string {
  const t = raw.trim();
  if (!t) return "";
  const neg = /^\((.+)\)$/.exec(t);
  const body = (neg ? neg[1] : t).replace(/^([-−]?)\s*[$£€]/, "$1").replaceAll("−", "-").replaceAll(",", "");
  const pc = body.endsWith("%");
  const digits = pc ? body.slice(0, -1) : body;
  if (!/^-?(\d+\.?\d*|\.\d+)$/.test(digits)) return t;
  const n = Number(digits) / (pc ? 100 : 1);
  return neg ? -n : n;
}

function valueOf(sheet: Sheet, key: string, open: Set<string>, done: Map<string, number | string>): number | string {
  const known = done.get(key);
  if (known !== undefined) return known;
  if (!isCell(key)) throw new SheetError("#REF!");
  const raw = sheet[key] ?? "";
  if (!raw.startsWith("=")) return plain(raw);
  if (open.has(key)) throw new SheetError("#LOOP!");
  open.add(key);
  const v = evaluate(raw.slice(1), sheet, open, done);
  open.delete(key);
  done.set(key, v);
  return v;
}

function evaluate(src: string, sheet: Sheet, open: Set<string>, done: Map<string, number | string>): number | string {
  const tokens = tokenise(src);
  let i = 0;
  const op = (...v: string[]) => { const t = tokens[i]; if (t?.t === "op" && v.includes(t.v)) { i++; return t.v; } return null; };
  const need = (v: string) => { if (!op(v)) throw new SheetError("#ERROR!"); };
  const compare = (): Value => {
    let left = join();
    for (let o = op("<=", ">=", "<>", "<", ">", "="); o; o = op("<=", ">=", "<>", "<", ">", "=")) {
      const right = join(), a = Array.isArray(left) ? left[0] : left, b = Array.isArray(right) ? right[0] : right;
      left = Number(o === "=" ? a === b : o === "<>" ? a !== b : o === "<" ? a < b : o === ">" ? a > b : o === "<=" ? a <= b : a >= b);
    }
    return left;
  };
  const join = (): Value => {
    let left = add();
    while (op("&")) left = `${left}${add()}`;
    return left;
  };
  const add = (): Value => {
    let left = times();
    for (let o = op("+", "-"); o; o = op("+", "-")) left = o === "+" ? num(left) + num(times()) : num(left) - num(times());
    return left;
  };
  const times = (): Value => {
    let left = unary();
    for (let o = op("*", "/"); o; o = op("*", "/")) {
      const right = num(unary());
      if (o === "/" && right === 0) throw new SheetError("#DIV/0!");
      left = o === "*" ? num(left) * right : num(left) / right;
    }
    return left;
  };
  const unary = (): Value => (op("-") ? -num(unary()) : op("+") ? num(unary()) : power());
  const power = (): Value => {
    const base = percent();
    return op("^") ? num(base) ** num(unary()) : base;
  };
  const percent = (): Value => {
    let v = atom();
    while (op("%")) v = num(v) / 100;
    return v;
  };
  const atom = (): Value => {
    const t = tokens[i++];
    if (!t) throw new SheetError("#ERROR!");
    if (t.t === "num" || t.t === "text") return t.v;
    if (t.t === "cell") {
      if (!t.to) return valueOf(sheet, t.from, open, done);
      const [a, b] = [t.from, t.to], out: (number | string)[] = [];
      if (!isCell(a) || !isCell(b)) throw new SheetError("#REF!");
      const cs = [a, b].map((k) => k.charCodeAt(0) - 65).sort((x, y) => x - y), rs = [a, b].map((k) => Number(k.slice(1)) - 1).sort((x, y) => x - y);
      for (let r = rs[0]; r <= rs[1]; r++) for (let c = cs[0]; c <= cs[1]; c++) out.push(valueOf(sheet, cellKey(c, r), open, done));
      return out;
    }
    if (t.t === "name") {
      const f = FUNCTIONS[t.v];
      if (!f) throw new SheetError("#NAME?");
      need("(");
      const args: Value[] = [];
      if (!op(")")) {
        do args.push(compare()); while (op(","));
        need(")");
      }
      return f(args);
    }
    if (t.v === "(") { const v = compare(); need(")"); return v; }
    throw new SheetError("#ERROR!");
  };
  const v = compare();
  if (i < tokens.length) throw new SheetError("#ERROR!");
  const one = Array.isArray(v) ? v[0] : v;
  if (typeof one === "number" && !Number.isFinite(one)) throw new SheetError("#NUM!");
  return one ?? 0;
}

/** What each filled cell shows. */
export function results(sheet: Sheet): Record<string, { text: string; number: boolean; error: boolean }> {
  const done = new Map<string, number | string>();
  return Object.fromEntries(Object.entries(sheet).filter(([k, v]) => isCell(k) && v !== "").map(([k, raw]) => {
    if (!raw.startsWith("=")) return [k, { text: raw, number: typeof plain(raw) === "number", error: false }];
    try {
      const v = valueOf(sheet, k, new Set(), done);
      return [k, { text: typeof v === "number" ? v.toLocaleString("en-GB", { maximumFractionDigits: Math.abs(v) < 1 ? 4 : 2 }) : v, number: typeof v === "number", error: false }];
    } catch (e) {
      return [k, { text: e instanceof SheetError ? e.message : "#ERROR!", number: false, error: true }];
    }
  }));
}

/** The used part of a sheet as rows of shown values, for reading and printing. */
export function filled(sheet: Sheet): { row: number; cells: { text: string; number: boolean; formula: string | null }[] }[] {
  const shown = results(sheet), keys = Object.keys(shown);
  if (!keys.length) return [];
  const lastRow = Math.max(...keys.map((k) => Number(k.slice(1)))), lastCol = Math.max(...keys.map((k) => k.charCodeAt(0) - 65));
  return Array.from({ length: lastRow }, (_, r) => ({
    row: r + 1,
    cells: Array.from({ length: lastCol + 1 }, (_, c) => { const k = cellKey(c, r); return { text: shown[k]?.text ?? "", number: shown[k]?.number ?? false, formula: sheet[k]?.startsWith("=") ? sheet[k] : null }; }),
  }));
}
