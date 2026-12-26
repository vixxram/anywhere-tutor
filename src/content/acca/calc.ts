// Calculation questions whose numbers change every time. Each maker takes a seed and returns the same
// question for the same seed, so the server can check an answer without trusting the browser.
// Wrong options are the results of common mistakes. Keys are stored with results: never rename one.

export type Made = { q: string; /** options[0] is right. */ options: string[]; why: string };
type Rng = { /** A whole number from a to b, in steps. */ int: (a: number, b: number, step?: number) => number; pick: <T>(items: readonly T[]) => T };

function rng(seed: number): Rng {
  let s = seed >>> 0;
  const next = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (a: number, b: number, step = 1) => a + step * Math.floor(next() * (Math.floor((b - a) / step) + 1));
  return { int, pick: (items) => items[int(0, items.length - 1)] };
}

const group = (n: number, dp = 0) => Math.abs(n).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
const cash = (sign: string, dp = 0) => (n: number) => `${n < 0 && Number(Math.abs(n).toFixed(dp)) !== 0 ? "−" : ""}${sign}${group(n, dp)}`;
const usd = cash("$");
const usd2 = cash("$", 2);
const gbp = cash("£");
const pct = (n: number) => `${n.toFixed(1)}%`;
const num = (unit: string, dp = 0) => (n: number) => `${group(n, dp)}${unit ? ` ${unit}` : ""}`;
const usdM = (n: number) => `$${group(n, 1)}m`;

/** Four different options: the right one first, then the common mistakes, topped up with near misses. */
function made(q: string, right: number, wrong: number[], fmt: (n: number) => string, why: string): Made {
  const options = [fmt(right)];
  for (const w of [...wrong, right * 1.1, right * 0.9, right * 1.25, right * 0.75, right * 1.5]) {
    const o = Number.isFinite(w) ? fmt(w) : options[0];
    if (options.length < 4 && !options.includes(o)) options.push(o);
  }
  return { q, options, why };
}
/** Favourable or adverse amounts: the wrong options include the right amount with the wrong direction. */
const variance = (q: string, v: number, wrong: number[], why: string): Made => made(q, v, [-v, ...wrong], (n) => `$${group(n)} ${n >= 0 ? "favourable" : "adverse"}`, why);
const annuity = (r: number, n: number) => (1 - (1 + r) ** -n) / r;
const r3 = (n: number) => Math.round(n * 1000) / 1000;

const MAKERS: Record<string, (r: Rng) => Made> = {
  // ---------- Financial Accounting ----------
  "fa.c1~tax": (r) => {
    const s = r.int(20, 90, 5) * 1000, p = r.int(6, 14) * 1200;
    return made(`In a quarter a business made sales of $${group(s)} before sales tax and purchases of $${group(p)} including sales tax. The rate is 20%. How much sales tax is payable?`, s * 0.2 - p / 6, [s * 0.2 - p * 0.2, s / 6 - p / 6, s * 0.2], usd, `Output tax ${usd(s * 0.2)} less input tax ${usd(p)} × 20/120 = ${usd(p / 6)}.`);
  },
  "fa.c2~fifo": (r) => {
    const a = r.int(100, 300, 50), b = r.int(100, 300, 50), p1 = r.int(4, 12), p2 = p1 + r.int(1, 4), sold = a - r.int(20, 80, 10);
    const left = a + b - sold, right = (a - sold) * p1 + b * p2;
    return made(`A shop had no opening inventory. It bought ${a} units at $${p1} and then ${b} units at $${p2}, and sold ${sold} units. What is closing inventory using FIFO?`, right, [left * ((a * p1 + b * p2) / (a + b)), left * p2, left * p1], usd, `First in, first out: ${a - sold} units at $${p1} and ${b} units at $${p2} are left.`);
  },
  "fa.c3~line": (r) => {
    const life = r.pick([4, 5, 8, 10]), residual = r.int(2, 8) * 1000, d = r.int(2, 9) * 1000, cost = d * life + residual;
    return made(`A machine costs $${group(cost)}, has a residual value of $${group(residual)} and a useful life of ${life} years. What is the straight-line depreciation each year?`, d, [cost / life, (cost + residual) / life, cost / life - residual], usd, `(${usd(cost)} − ${usd(residual)}) ÷ ${life}.`);
  },
  "fa.c3~reduce": (r) => {
    const cost = r.int(10, 80, 5) * 1000, rate = r.pick([10, 20, 25, 40]) / 100;
    return made(`A van costing $${group(cost)} is depreciated at ${rate * 100}% a year on the reducing balance. What is the depreciation charge in year 2?`, cost * (1 - rate) * rate, [cost * rate, cost * (1 - rate) ** 2, cost * rate * rate], usd, `Carrying amount after year 1 is ${usd(cost * (1 - rate))}; × ${rate * 100}%.`);
  },
  "fa.c3~sale": (r) => {
    const cost = r.int(20, 60, 5) * 1000, dep = Math.round(cost * r.pick([0.4, 0.5, 0.6])), diff = r.pick([-3000, -2000, -1500, 1500, 2000, 2500]), got = cost - dep + diff;
    const f = (n: number) => `$${group(n)} ${n >= 0 ? "profit" : "loss"}`;
    return made(`A machine that cost $${group(cost)} has accumulated depreciation of $${group(dep)}. It is sold for $${group(got)}. What is the profit or loss on disposal?`, diff, [-diff, got - cost, got - dep], f, `Proceeds ${usd(got)} less carrying amount ${usd(cost - dep)}.`);
  },
  "fa.c4~accrual": (r) => {
    const paid = r.int(8, 30) * 1000, open = r.int(3, 12) * 100, close = open + r.pick([-200, 300, 400, 500]);
    return made(`Electricity paid in the year was $${group(paid)}. The accrual was $${group(open)} at the start and $${group(close)} at the end of the year. What is the expense?`, paid - open + close, [paid + open - close, paid + open + close, paid], usd, `Paid ${usd(paid)} − opening accrual ${usd(open)} + closing accrual ${usd(close)}.`);
  },
  "fa.c4~allow": (r) => {
    const rec = r.int(60, 200, 10) * 1000, w = r.int(2, 8) * 500, p = r.pick([2, 3, 5]), open = r.int(10, 30) * 100, allow = ((rec - w) * p) / 100;
    return made(`Receivables are $${group(rec)}. A debt of $${group(w)} must be written off, and an allowance of ${p}% of the rest is needed. The allowance brought forward is $${group(open)}. What is the total charge to profit or loss?`, w + allow - open, [w + allow, allow - open, w + (rec * p) / 100 - open], (n) => (n < 0 ? `$${group(n)} credit` : usd(n)), `Written off ${usd(w)}, plus the change in the allowance from ${usd(open)} to ${usd(allow)}.`);
  },
  "fa.g1~goodwill": (r) => {
    const paid = r.int(400, 900, 20) * 1000, nci = r.int(60, 160, 10) * 1000, na = paid + nci - r.int(50, 200, 10) * 1000;
    return made(`P pays $${group(paid)} for 80% of S. The non-controlling interest has a fair value of $${group(nci)} and S's net assets have a fair value of $${group(na)}. What is goodwill?`, paid + nci - na, [paid - na * 0.8, paid - nci - na * 0.8, paid + nci - na * 0.8], usd, `${usd(paid)} + ${usd(nci)} − ${usd(na)}.`);
  },
  "fa.h1~days": (r) => {
    const days = r.int(30, 80, 5), sales = r.int(4, 20) * 73000, rec = (sales * days) / 365;
    return made(`Credit sales are $${group(sales)} and receivables are $${group(rec)}. What is the receivables collection period?`, days, [sales / rec, days * 1.2, days * 0.8], num("days"), `${usd(rec)} ÷ ${usd(sales)} × 365.`);
  },
  // ---------- Management Accounting ----------
  "ma.a2~highlow": (r) => {
    const v = r.int(3, 12), fixed = r.int(8, 40) * 1000, lo = r.int(2, 5) * 1000, hi = lo + r.int(2, 6) * 1000, at = lo + 1000;
    return made(`Total cost was $${group(fixed + v * lo)} at ${group(lo)} units and $${group(fixed + v * hi)} at ${group(hi)} units. Using the high-low method, what is the total cost at ${group(at)} units?`, fixed + v * at, [(at * (fixed + v * hi)) / hi, (at * (fixed + v * lo)) / lo, v * at], usd, `Variable cost is $${v} a unit and fixed cost is ${usd(fixed)}.`);
  },
  "ma.b1~eoq": (r) => {
    const q = r.int(2, 9) * 100, h = r.pick([2, 4, 5, 8]), o = r.pick([20, 25, 40, 50]), d = (q * q * h) / (2 * o);
    return made(`Annual demand is ${group(d)} units, the cost of placing an order is $${o}, and holding one unit for a year costs $${h}. What is the economic order quantity?`, q, [q / Math.SQRT2, q * Math.SQRT2, q * 2], num("units"), `√(2 × ${o} × ${group(d)} ÷ ${h}).`);
  },
  "ma.b2~absorb": (r) => {
    const h = r.int(5, 15) * 1000, rate = r.int(4, 12), ah = h + r.pick([-600, -400, 500, 800]), actual = h * rate + r.pick([-3050, 2250, 4750, 5350]);
    const f = (n: number) => `$${group(n)} ${n >= 0 ? "over-absorbed" : "under-absorbed"}`;
    return made(`Budgeted overheads are $${group(h * rate)} for ${group(h)} labour hours. Actual overheads were $${group(actual)} and actual hours were ${group(ah)}. By how much were overheads over- or under-absorbed?`, ah * rate - actual, [actual - ah * rate, h * rate - actual, (ah - h) * rate], f, `Absorbed ${group(ah)} × $${rate} = ${usd(ah * rate)}, against actual ${usd(actual)}.`);
  },
  "ma.b3~profit": (r) => {
    const made_ = r.int(6, 12) * 1000, diff = r.pick([-800, -500, 400, 600, 1000]), f = r.int(3, 9), m = r.int(40, 90, 5) * 1000;
    return made(`Marginal costing profit is $${group(m)}. Production was ${group(made_)} units and sales were ${group(made_ - diff)} units. Fixed production overhead is $${f} a unit. What is absorption costing profit?`, m + diff * f, [m - diff * f, m, m + made_ * f], usd, `Inventory ${diff > 0 ? "rose" : "fell"} by ${group(Math.abs(diff))} units, so absorption profit is ${diff > 0 ? "higher" : "lower"} by ${usd(Math.abs(diff * f))}.`);
  },
  "ma.b4~process": (r) => {
    const units = r.int(1, 5) * 1000, loss = r.pick([5, 10, 20]) / 100, scrap = r.pick([1, 2, 3]), per = r.int(6, 15), good = units * (1 - loss), cost = per * good + units * loss * scrap;
    return made(`A process has input of ${group(units)} units costing $${group(cost)} in total. Normal loss is ${loss * 100}% and is sold for $${scrap} a unit. What is the cost of each good unit?`, per, [cost / units, cost / good, (cost - units * loss * scrap) / units], usd2, `(${usd(cost)} − scrap ${usd(units * loss * scrap)}) ÷ ${group(good)} units.`);
  },
  "ma.d1~price": (r) => {
    const kg = r.int(20, 80, 5) * 100, std = r.int(3, 12), v = r.pick([-1, 1]) * r.int(2, 9) * kg * 0.1, paid = kg * std - v;
    return variance(`${group(kg)} kg of material cost $${group(paid)}. The standard price is $${std} a kg. What is the material price variance?`, v, [v * 2, v / 2], `${group(kg)} kg should have cost ${usd(kg * std)} and did cost ${usd(paid)}.`);
  },
  "ma.d1~usage": (r) => {
    const units = r.int(5, 20) * 100, kg = r.int(2, 6), price = r.int(3, 9), d = r.pick([-150, -100, -60, 80, 120, 200]);
    return variance(`${group(units)} units were made using ${group(units * kg - d)} kg of material. The standard is ${kg} kg a unit at $${price} a kg. What is the material usage variance?`, d * price, [d, d * kg], `Should use ${group(units * kg)} kg, did use ${group(units * kg - d)} kg: the difference × $${price}.`);
  },
  "ma.d1~labour": (r) => {
    const units = r.int(4, 15) * 100, h = r.pick([2, 3, 4]), rate = r.int(8, 20), d = r.pick([-90, -50, 40, 70, 110]);
    return variance(`Making ${group(units)} units took ${group(units * h - d)} hours. The standard is ${h} hours a unit at $${rate} an hour. What is the labour efficiency variance?`, d * rate, [d, d * rate * h], `Should take ${group(units * h)} hours, took ${group(units * h - d)}: the difference × $${rate}.`);
  },
  "ma.e1~ri": (r) => {
    const cap = r.int(2, 9) * 100000, roi = r.int(14, 25) / 100, c = r.int(8, 12) / 100, p = cap * roi;
    return made(`A division has profit of $${group(p)} and capital employed of $${group(cap)}. The cost of capital is ${Math.round(c * 100)}%. What is residual income?`, p - cap * c, [p * (1 - c), cap * c, p + cap * c], usd, `${usd(p)} − ${usd(cap)} × ${Math.round(c * 100)}%.`);
  },
  // ---------- Performance Management ----------
  "pm.b1~throughput": (r) => {
    const t = r.int(24, 90, 6), h = r.pick([0.5, 1, 1.5, 2]), cph = r.pick([12, 15, 20, 24]);
    return made(`A product sells for $${t + 20} and uses materials of $20. It needs ${h} hour${h === 1 ? "" : "s"} on the bottleneck machine, and factory costs are $${cph} an hour of bottleneck time. What is the throughput accounting ratio?`, t / h / cph, [(t + 20) / h / cph, t / cph, cph / (t / h)], num("", 2), `Return per factory hour $${group(t / h, 2)} ÷ cost per factory hour $${cph}.`);
  },
  "pm.b1~gap": (r) => {
    const price = r.int(40, 200, 10), m = r.pick([20, 25, 30, 40]) / 100, gap = r.int(3, 15), cost = price * (1 - m) + gap;
    return made(`The market price of a product is $${price} and the company wants a margin of ${m * 100}% on sales. The expected cost is $${group(cost, 2)}. What is the target cost gap?`, gap, [price - cost, price * m, cost - price / (1 + m)], usd2, `Target cost is $${price} × ${100 - m * 100}% = ${usd2(price * (1 - m))}.`);
  },
  "pm.c1~target": (r) => {
    const p = r.int(20, 60, 5), v = Math.round(p * r.pick([0.4, 0.5, 0.6])), c = p - v, u = r.int(3, 9) * 1000, profit = r.int(1, 3) * 1000 * c, f = u * c - profit;
    return made(`A product sells for $${p} with variable costs of $${v}. Fixed costs are $${group(f)}. How many units must be sold for a profit of $${group(profit)}?`, u, [f / c, (f + profit) / p, (f + profit) / v], num("units"), `(${usd(f)} + ${usd(profit)}) ÷ contribution of $${c}.`);
  },
  "pm.c1~safety": (r) => {
    const b = r.int(4, 15) * 1000, be = b * r.pick([0.6, 0.7, 0.75, 0.8, 0.9]), c = r.pick([4, 5, 8, 10]);
    return made(`Budgeted sales are ${group(b)} units, contribution is $${c} a unit and fixed costs are $${group(be * c)}. What is the margin of safety?`, (1 - be / b) * 100, [(be / b) * 100, (b / be - 1) * 100, (1 - be / b) * 50], pct, `Break-even is ${group(be)} units: (${group(b)} − ${group(be)}) ÷ ${group(b)}.`);
  },
  "pm.c2~price": (r) => {
    const slope = r.pick([0.01, 0.02, 0.05]), mc = r.int(10, 40, 5), a = mc + r.int(20, 80, 10), q = (a - mc) / (2 * slope);
    return made(`Demand is P = ${a} − ${slope}Q and marginal cost is $${mc} a unit. At what price is profit highest?`, a - slope * q, [a / 2, mc * 1.5, a - slope * q + mc / 2], usd2, `Marginal revenue ${a} − ${slope * 2}Q = ${mc} gives Q = ${group(q)}. Put Q back into the demand equation.`);
  },
  "pm.c2~ev": (r) => {
    const g = r.int(60, 120, 10), o = r.int(20, 50, 10), b = r.int(10, 40, 10), p1 = r.pick([0.2, 0.3, 0.4]), p2 = 0.5, p3 = Math.round((1 - p1 - p2) * 10) / 10;
    return made(`A project may earn $${g},000 (probability ${p1}), $${o},000 (probability ${p2}) or lose $${b},000 (probability ${p3}). What is the expected value?`, (g * p1 + o * p2 - b * p3) * 1000, [(g * p1 + o * p2 + b * p3) * 1000, ((g + o - b) / 3) * 1000, (g * p1 + o * p2) * 1000], usd, "Multiply each result by its probability and add, taking off the loss.");
  },
  "pm.d1~learn": (r) => {
    const t = r.int(20, 100, 10), rate = r.pick([0.8, 0.9]);
    return made(`The first unit took ${t} hours and a ${rate * 100}% learning curve applies. What is the total time for the first 4 units?`, 4 * t * rate * rate, [4 * t * rate, t * rate * rate, 4 * t], num("hours", 1), `Two doublings: average ${t} × ${rate}² = ${group(t * rate * rate, 1)} hours, × 4 units.`);
  },
  "pm.e2~roi": (r) => {
    const cap = r.int(20, 60, 5) * 100000, roi = r.int(15, 22), inv = r.int(4, 10) * 100000, ret = r.int(8, 13), p = (cap * roi) / 100, q = (inv * ret) / 100;
    return made(`A division earns $${group(p)} on capital of $${group(cap)}. It could invest $${group(inv)} more to earn an extra $${group(q)} a year. What would its new ROI be?`, ((p + q) / (cap + inv)) * 100, [roi, ret, ((p + q) / cap) * 100], pct, `(${usd(p)} + ${usd(q)}) ÷ (${usd(cap)} + ${usd(inv)}). It falls, so a manager judged on ROI may refuse.`);
  },
  // ---------- Financial Management ----------
  "fm.c1~cycle": (r) => {
    const i = r.int(30, 80, 5), c = r.int(25, 70, 5), p = r.int(20, 60, 5);
    return made(`Inventory days are ${i}, receivables days are ${c} and payables days are ${p}. How long is the cash operating cycle?`, i + c - p, [i + c + p, i - c + p, i + c], (n) => `${n < 0 ? "−" : ""}${group(n)} days`, `${i} + ${c} − ${p}.`);
  },
  "fm.c2~discount": (r) => {
    const d = r.pick([1, 2, 3]), t = r.pick([30, 45, 60]), e = r.pick([10, 15]), n = t - e, a = ((100 / (100 - d)) ** (365 / n) - 1) * 100;
    return made(`Customers pay after ${t} days. A ${d}% discount is offered for paying within ${e} days. What is the effective annual cost of the discount?`, a, [(d * 365) / t, ((100 / (100 - d)) ** (365 / t) - 1) * 100, d * 12], pct, `(100 ÷ ${100 - d})^(365 ÷ ${n}) − 1.`);
  },
  "fm.d1~npv": (r) => {
    const n = r.pick([3, 4, 5]), k = r.pick([8, 10, 12]), cf = r.int(20, 90, 5) * 1000, af = r3(annuity(k / 100, n)), inv = Math.round((cf * af * r.pick([0.8, 0.9, 1.1])) / 1000) * 1000;
    return made(`A project costs $${group(inv)} now and earns $${group(cf)} a year for ${n} years. The cost of capital is ${k}% and the ${n}-year annuity factor is ${af}. What is the net present value?`, cf * af - inv, [cf * n - inv, inv - cf * af, cf * af], usd, `${usd(cf)} × ${af} = ${usd(cf * af)}, less ${usd(inv)}.`);
  },
  "fm.d1~irr": (r) => {
    const a = r.int(12, 60, 2) * 1000, b = r.int(8, 40, 2) * 1000;
    return made(`A project's NPV is $${group(a)} at 10% and −$${group(b)} at 20%. What is the estimated internal rate of return?`, 10 + (a / (a + b)) * 10, [10 + (b / (a + b)) * 10, 15, 20 - (a / (a + b)) * 5], pct, `10% + ${group(a)} ÷ (${group(a)} + ${group(b)}) × 10%.`);
  },
  "fm.d1~real": (r) => {
    const real = r.int(4, 10), inf = r.int(2, 6);
    return made(`The real cost of capital is ${real}% and general inflation is ${inf}%. What is the nominal (money) cost of capital?`, ((1 + real / 100) * (1 + inf / 100) - 1) * 100, [real + inf, ((1 + real / 100) / (1 + inf / 100) - 1) * 100, real - inf], (n) => `${n.toFixed(2)}%`, `1.${String(real).padStart(2, "0")} × 1.${String(inf).padStart(2, "0")} − 1.`);
  },
  "fm.e2~capm": (r) => {
    const rf = r.int(2, 5), rm = rf + r.int(4, 8), b = r.pick([0.8, 0.9, 1.1, 1.2, 1.3, 1.5]);
    return made(`The risk-free rate is ${rf}%, the average market return is ${rm}% and a share's beta is ${b}. What is the cost of equity?`, rf + b * (rm - rf), [rf + b * rm, b * rm, rm + b * (rm - rf)], pct, `${rf}% + ${b} × (${rm}% − ${rf}%).`);
  },
  "fm.e2~growth": (r) => {
    const d = r.int(10, 40, 2), g = r.int(2, 6), p = r.int(250, 600, 50);
    return made(`A share trades at $${group(p / 100, 2)} ex div. The dividend just paid was $0.${d} and dividends grow by ${g}% a year. What is the cost of equity?`, ((d * (1 + g / 100)) / p + g / 100) * 100, [(d / p + g / 100) * 100, (d / p) * 100, ((d * (1 + g / 100)) / p) * 100], pct, `${d}c × 1.0${g} ÷ ${p}c + ${g}%.`);
  },
  "fm.e2~wacc": (r) => {
    const e = r.pick([60, 70, 75, 80]), ke = r.int(10, 16), kd = r.int(4, 8), t = r.pick([20, 25, 30]);
    const w = (e * ke + (100 - e) * kd * (1 - t / 100)) / 100;
    return made(`A company is ${e}% equity and ${100 - e}% debt by market value. The cost of equity is ${ke}%, the pre-tax cost of debt is ${kd}% and tax is ${t}%. What is the WACC?`, w, [(e * ke + (100 - e) * kd) / 100, (ke + kd * (1 - t / 100)) / 2, w * (1 - t / 100)], pct, `${e}% × ${ke}% + ${100 - e}% × ${kd}% × ${100 - t}%.`);
  },
  "fm.f1~pe": (r) => {
    const n = r.int(2, 9) * 1000000, eps = r.int(20, 80, 5), pe = r.int(8, 15);
    return made(`A company has ${n / 1e6} million shares and earnings per share of ${eps} cents. A similar listed company has a price/earnings ratio of ${pe}. What is the value of the company's equity?`, (n * eps * pe) / 1e8, [(n * pe) / 1e6, (n * eps) / 1e8 / (pe / 100), (n * eps * pe) / 1e8 / 2], usdM, `Earnings $${group((n * eps) / 1e8, 2)}m × ${pe}.`);
  },
  "fm.g1~forward": (r) => {
    const s = r.int(110, 160, 5) / 100, u = r.int(4, 7), k = r.int(1, 3);
    const f = (n: number) => `$${n.toFixed(4)}`;
    return made(`The spot rate is $${s.toFixed(2)} per €1. Interest rates are ${u}% a year in the US and ${k}% in the euro area. What is the one-year forward rate?`, (s * (100 + u)) / (100 + k), [(s * (100 + k)) / (100 + u), s * (1 + u / 100), s * (1 + (u + k) / 100)], f, `${s.toFixed(2)} × 1.0${u} ÷ 1.0${k} (interest rate parity).`);
  },
  // ---------- Taxation, UK, Finance Act 2025 (tax year 2025/26) ----------
  "tx.b1~income": (r) => {
    const s = r.int(20, 95) * 1000, ti = s - 12570, basic = Math.min(ti, 37700), tax = basic * 0.2 + (ti - basic) * 0.4;
    return made(`Ana's only income in 2025/26 is a salary of £${group(s)}. What is her income tax?`, tax, [ti * 0.2, s * 0.2, Math.min(s, 37700) * 0.2 + Math.max(0, s - 37700) * 0.4], gbp, `Taxable income is ${gbp(ti)} after the personal allowance of £12,570: ${gbp(basic)} at 20%${ti > basic ? ` and ${gbp(ti - basic)} at 40%` : ""}.`);
  },
  "tx.b1~allowance": (r) => {
    const s = r.int(102, 124, 2) * 1000, cut = (s - 100000) / 2;
    return made(`Ben has adjusted net income of £${group(s)} in 2025/26. What is his personal allowance?`, 12570 - cut, [12570, 0, cut], gbp, `£12,570 less half of the income above £100,000 (${gbp(cut)}).`);
  },
  "tx.b2~nic": (r) => {
    const s = r.int(20, 90, 2) * 1000, main = Math.min(s, 50270) - 12570, top = Math.max(0, s - 50270);
    return made(`An employee earns £${group(s)} in 2025/26. What are the employee's class 1 national insurance contributions for the year?`, main * 0.08 + top * 0.02, [(s - 12570) * 0.08, s * 0.08, (s - 5000) * 0.15], gbp, `${gbp(main)} at 8%${top ? ` and ${gbp(top)} at 2%` : ""}.`);
  },
  "tx.b2~employer": (r) => {
    const s = r.int(20, 90, 2) * 1000;
    return made(`An employer pays one employee £${group(s)} in 2025/26. Before the employment allowance, what are the employer's class 1 contributions?`, (s - 5000) * 0.15, [(s - 12570) * 0.15, s * 0.15, (s - 5000) * 0.138], gbp, `(${gbp(s)} − £5,000) × 15%. There is no upper limit.`);
  },
  "tx.c1~gain": (r) => {
    const g = r.int(20, 90, 2) * 1000, left = r.int(0, 10, 2) * 1000, t = g - 3000;
    return made(`Cara has a gain of £${group(g)} on shares in 2025/26, and £${group(left)} of her basic rate band is unused. She has no other gains. What is her capital gains tax?`, left * 0.18 + (t - left) * 0.24, [left * 0.18 + (g - left) * 0.24, t * 0.18, t * 0.2], gbp, `Less the £3,000 exempt amount: ${left ? `${gbp(left)} at 18% and ` : ""}${gbp(t - left)} at 24%.`);
  },
  "tx.d1~estate": (r) => {
    const e = r.int(400, 1500, 25) * 1000, g = r.int(0, 200, 50) * 1000;
    return made(`Dan dies leaving a chargeable estate of £${group(e)} to his nephew. He made a potentially exempt transfer of £${group(g)} (after exemptions) two years before he died. How much inheritance tax is due on the estate?`, (e - (325000 - g)) * 0.4, [(e - 325000 - (g ? g : 175000)) * 0.4, e * 0.4, (e - (325000 - g)) * 0.2], gbp, `The gift uses ${gbp(g)} of the £325,000 nil rate band, so ${gbp(325000 - g)} is left. The rest is taxed at 40%. No residence band: a nephew is not a direct descendant.`);
  },
  "tx.e1~marginal": (r) => {
    const p = r.int(60, 240, 10) * 1000;
    return made(`A company with no associated companies has taxable total profits of £${group(p)} for the year ended 31 March 2026 and no dividends. What is its corporation tax?`, p * 0.25 - ((250000 - p) * 3) / 200, [p * 0.25, p * 0.19, p * 0.25 + ((250000 - p) * 3) / 200], gbp, `${gbp(p)} × 25% less marginal relief of (£250,000 − ${gbp(p)}) × 3/200.`);
  },
  "tx.f1~vat": (r) => {
    const out = r.int(30, 120, 6) * 1000, inp = r.int(6, 24, 6) * 1000;
    return made(`In a quarter a trader has standard-rated sales of £${group(out)} including VAT and standard-rated purchases of £${group(inp)} excluding VAT. What VAT is payable?`, out / 6 - inp * 0.2, [out * 0.2 - inp * 0.2, out / 6 - inp / 6, out * 0.2 - inp / 6], gbp, `Output ${gbp(out)} × 1/6 less input ${gbp(inp)} × 20%.`);
  },
  // ---------- Financial Reporting ----------
  "fr.b1~borrow": (r) => {
    const l = r.int(2, 12) * 1000000, i = r.int(5, 10), m = r.pick([6, 8, 9, 10]);
    return made(`A company borrows $${l / 1e6}m at ${i}% on 1 January to build a factory. Work starts that day and the factory is ready after ${m} months. How much interest is capitalised in the year?`, (l * i * m) / 1200, [(l * i) / 100, (l * i * (12 - m)) / 1200, (l * i * (m - 1)) / 1200], usd, `${usd(l)} × ${i}% × ${m}/12. Capitalisation stops when the asset is ready for use.`);
  },
  "fr.b2~impair": (r) => {
    const c = r.int(400, 900, 20) * 1000, fv = c - r.int(100, 200, 10) * 1000, sell = r.int(5, 15) * 1000, viu = c - r.int(40, 90, 10) * 1000;
    return made(`An asset has a carrying amount of $${group(c)}, fair value of $${group(fv)}, costs of disposal of $${group(sell)} and value in use of $${group(viu)}. What is the impairment loss?`, c - viu, [c - fv + sell, c - fv, 0], usd, `Recoverable amount is the higher of ${usd(fv - sell)} and ${usd(viu)}.`);
  },
  "fr.b3~progress": (r) => {
    const price = r.int(8, 40, 2), p = r.pick([25, 30, 40, 60]), before = r.pick([10, 20]);
    return made(`A contract has a price of $${price}m and is satisfied over time. It was ${before}% complete last year and is ${p}% complete now. What revenue is recognised this year?`, (price * (p - before)) / 100, [(price * p) / 100, price, (price * before) / 100], usdM, `$${price}m × ${p}% less the $${group((price * before) / 100, 1)}m recognised last year.`);
  },
  "fr.b4~lease": (r) => {
    const pay = r.int(20, 90, 5) * 1000, k = r.pick([5, 6, 8, 10]), n = r.pick([4, 5, 6]), pv = Math.round(pay * annuity(k / 100, n));
    return made(`A ${n}-year lease has payments of $${group(pay)} at the end of each year. The liability at the start is $${group(pv)} at a rate of ${k}%. What is the total lease liability at the end of year 1?`, pv * (1 + k / 100) - pay, [pv - pay, (pv - pay) * (1 + k / 100), pv * (1 + k / 100)], usd, `${usd(pv)} + interest ${usd((pv * k) / 100)} − payment ${usd(pay)}.`);
  },
  "fr.b5~eps": (r) => {
    const a = r.int(4, 12), b = r.int(1, 4), m = r.pick([3, 6, 9]), profit = r.int(20, 60, 5) / 10, w = a + (b * m) / 12;
    const f = (n: number) => `${n.toFixed(1)} cents`;
    return made(`Profit for shareholders is $${group(profit, 1)}m. There were ${a} million shares all year and ${b} million more were issued at full market price with ${m} months of the year left. What is basic EPS?`, (profit / w) * 100, [(profit / (a + b)) * 100, (profit / a) * 100, (profit / (a + b / 2 + 0.4)) * 100], f, `Weighted average shares: ${a}m + ${b}m × ${m}/12 = ${group(w, 2)}m.`);
  },
  "fr.d1~purp": (r) => {
    const s = r.int(100, 600, 20) * 1000, mu = r.pick([20, 25]), left = r.pick([25, 40, 50]);
    return made(`S sold goods to its parent for $${group(s)} at a mark-up of ${mu}% on cost. ${left}% of the goods are still in the parent's inventory. What is the unrealised profit?`, (((s * mu) / (100 + mu)) * left) / 100, [(((s * mu) / 100) * left) / 100, (s * mu) / (100 + mu), (((s * mu) / (100 + mu)) * (100 - left)) / 100], usd, `Profit ${usd(s)} × ${mu}/${100 + mu}, of which ${left}% is unsold.`);
  },
  "fr.d1~nci": (r) => {
    const fv = r.int(100, 400, 20) * 1000, up = r.int(80, 300, 20) * 1000, own = r.pick([60, 70, 75, 80]), imp = r.int(1, 5) * 10000, n = (100 - own) / 100;
    return made(`P owns ${own}% of S. The non-controlling interest was worth $${group(fv)} at acquisition. Since then S has made profits of $${group(up)} and goodwill, measured in full, is impaired by $${group(imp)}. What is the non-controlling interest now?`, fv + (up - imp) * n, [fv + up * n, fv + (up - imp) * (own / 100), fv + up * n - imp], usd, `${usd(fv)} + ${100 - own}% × (${usd(up)} − ${usd(imp)}).`);
  },
  // ---------- Strategic Professional ----------
  "sbr.c3~options": (r) => {
    const n = r.int(50, 300, 10), o = r.pick([100, 200, 500]), fv = r.int(3, 12), y = r.pick([3, 4]), stay = r.pick([80, 85, 90]);
    return made(`${n} employees are each granted ${o} share options with a fair value of $${fv} at grant. They vest after ${y} years, and ${stay}% of staff are expected to stay. What is the expense in year 1?`, (n * o * fv * stay) / 100 / y, [(n * o * fv) / y, (n * o * fv * stay) / 100, (n * o * fv * (100 - stay)) / 100 / y], usd, `${n} × ${stay}% × ${o} × $${fv} ÷ ${y}. The grant date value is not updated.`);
  },
  "afm.a1~cash": (r) => {
    const e = r.int(20, 80, 2), t = r.pick([20, 25, 30]), d = r.int(3, 9), c = r.int(4, 14), w = r.int(1, 3), v = e * (1 - t / 100) + d - c - w;
    return made(`Operating profit is $${e}m, tax is ${t}%, depreciation is $${d}m, capital spending is $${c}m and working capital rises by $${w}m. What is free cash flow?`, v, [e + d - c - w, v - d, v + 2 * w], usdM, `${e} × ${(100 - t) / 100} + ${d} − ${c} − ${w}.`);
  },
  "afm.b1~var": (r) => {
    const sd = r.int(20, 90, 5) * 10000, y = r.pick([4, 5, 9]), z = 1.645;
    return made(`The annual standard deviation of a project's value is $${group(sd)}. What is the ${y}-year value at risk at 95% confidence (z = 1.645)?`, sd * z * Math.sqrt(y), [sd * z, sd * z * y, sd * 2.326 * Math.sqrt(y)], usd, `${usd(sd)} × 1.645 × √${y}.`);
  },
  "afm.b1~mirr": (r) => {
    const inv = r.int(50, 150, 10), pv = inv + r.int(15, 60, 5), n = r.pick([3, 4, 5]), k = r.pick([8, 10, 12]);
    return made(`The present value of a project's returns is $${pv}m and the investment is $${inv}m. It lasts ${n} years and the cost of capital is ${k}%. What is the MIRR?`, ((pv / inv) ** (1 / n) * (1 + k / 100) - 1) * 100, [((pv / inv) ** (1 / n) - 1) * 100, ((pv / inv) * 100 - 100) / n + k / 2, k], pct, `(${pv} ÷ ${inv})^(1/${n}) × 1.${String(k).padStart(2, "0")} − 1.`);
  },
  "afm.e1~contracts": (r) => {
    const n = r.int(10, 60), size = 125000, p = r.int(110, 140, 2) / 100, amt = n * size * p;
    return made(`A company must hedge $${group(amt)} with euro futures. Each contract is for €125,000 and the futures price is $${p.toFixed(2)} per €1. How many contracts are needed?`, n, [amt / size, n / p, n * 2], num("contracts"), `${usd(amt)} ÷ ${p.toFixed(2)} = €${group(n * size)}, ÷ €125,000.`);
  },
  "afm.e2~fra": (r) => {
    const l = r.int(5, 40, 5), m = r.pick([3, 6]), f = r.int(40, 60, 2) / 10, now = f + r.pick([-1, -0.5, 0.5, 1]), amt = ((now - f) / 100) * l * 1e6 * (m / 12);
    const show = (n: number) => `$${group(n)} ${n >= 0 ? "received from" : "paid to"} the bank`;
    return made(`A company hedges a ${m}-month loan of $${l}m with a forward rate agreement at ${f.toFixed(1)}%. When the loan starts, the market rate is ${now.toFixed(1)}%. What is the settlement, ignoring discounting?`, amt, [-amt, amt * (12 / m), -amt * (12 / m)], show, `(${now.toFixed(1)}% − ${f.toFixed(1)}%) × $${l}m × ${m}/12. The bank pays when rates are above the agreed rate.`);
  },
  "apm.a2~eva": (r) => {
    const p = r.int(20, 80, 2), add = r.int(2, 8), tax = r.int(3, 9), cap = r.int(100, 300, 10), k = r.pick([8, 10, 12]), v = p + add - tax - (cap * k) / 100;
    const f = (n: number) => `${n < 0 ? "−" : ""}$${group(n, 1)}m`;
    return made(`Operating profit is $${p}m after charging $${add}m to develop a new brand this year. Tax paid is $${tax}m. Economic capital employed at the start of the year is $${cap}m and WACC is ${k}%. What is EVA?`, v, [v - 2 * add, v + tax, p + add - tax], f, `NOPAT is ${p} + ${add} − ${tax}, less ${cap} × ${k}%. Brand spending is treated as an investment.`);
  },
  "apm.a2~tsr": (r) => {
    const p = r.int(400, 900, 50), up = r.int(-40, 90, 10), d = r.int(12, 42, 5);
    const f = (n: number) => `${n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}%`;
    return made(`A share price moved from $${group(p / 100, 2)} to $${group((p + up) / 100, 2)} in the year and paid a dividend of $0.${d}. What is total shareholder return?`, ((up + d) / p) * 100, [(up / p) * 100, (d / p) * 100, ((up + d) / (p + up)) * 100], f, `(Change in price ${up}c + dividend ${d}c) ÷ opening price ${p}c.`);
  },
  "atx.e1~loan": (r) => {
    const l = r.int(16, 90, 2) * 1000, back = r.int(0, 10, 2) * 1000;
    return made(`A close company lends a shareholder £${group(l)}. £${group(back)} is repaid within nine months of the year end. What tax charge does the company pay on the loan?`, (l - back) * 0.3375, [l * 0.3375 + back * 0.1, (l - back) * 0.25, (l - back) * 0.0875], gbp, `${gbp(l - back)} × 33.75%, refunded as the loan is repaid.`);
  },
};

export const CALCS: Record<string, (seed: number) => Made> = Object.fromEntries(Object.entries(MAKERS).map(([k, make]) => [k, (seed: number) => make(rng(seed))]));
