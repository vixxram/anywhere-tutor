// Makes each calculation question 400 times and looks for broken ones. Run: npx tsx scripts/acca/check-calc.mts [show]
import { CALCS } from "../../src/content/acca/calc";
let bad = 0;
for (const [key, make] of Object.entries(CALCS)) {
  for (let s = 1; s <= 400; s++) {
    const m = make(s * 7919);
    const all = [m.q, m.why, ...m.options].join(" ");
    if (m.options.length !== 4 || new Set(m.options).size !== 4 || /NaN|Infinity|undefined|\.\d{5,}/.test(all)) { bad++; console.error(key, s, JSON.stringify(m)); break; }
  }
  if (process.argv[2]) { const m = make(12345); console.log(`${key}\n  ${m.q}\n  ${m.options.join(" | ")}\n  ${m.why}`); }
}
console.log(`${Object.keys(CALCS).length} makers, ${bad} broken`);
if (bad) process.exit(1);
