// Checks the Skills courses (src/content/skills/courses) for mistakes in their shape.
// Run: npx tsx scripts/skills/check.mts [--long]   (--long lists the questions whose right option is the longest)
import fs from "node:fs";
import path from "node:path";
import { parsePaper } from "../../src/content/acca/parse";
import { FINAL_TEST, SKILLS } from "../../src/content/skills/info";

const dir = path.join(import.meta.dirname, "../../src/content/skills/courses");
const LESSONS = 8, QUESTIONS = 10, OPTIONS = 4;
let bad = 0, total = 0;
const fail = (m: string) => { bad++; console.error(m); };
for (const { id } of SKILLS) {
  const file = path.join(dir, `${id}.ts`);
  if (!fs.existsSync(file)) { fail(`${id}: no file`); continue; }
  const units = parsePaper(id, Object.values(await import(file))[0] as string);
  if (units.length !== LESSONS) fail(`${id}: ${units.length} lessons, not ${LESSONS}`);
  const stems = new Map<string, string>();
  let longest = 0, count = 0;
  const first = [0, 0, 0, 0];
  units.forEach((u, i) => {
    const at = `${id}.${u.id}`;
    if (u.id !== `a${i + 1}`) fail(`${at}: lesson ids must run a1, a2, ...`);
    if (!u.title || !u.summary || u.notes.length < 1200) fail(`${at}: title, summary or notes are missing or short (${u.notes.length} letters)`);
    if (!/\*\*(Try it|À vous) ?:?\*\*/.test(u.notes)) fail(`${at}: no "Try it" task`);
    if (u.questions.length < QUESTIONS) fail(`${at}: ${u.questions.length} questions, fewer than ${QUESTIONS}`);
    for (const q of u.questions) {
      count++;
      if (q.options.length !== OPTIONS || new Set(q.options.map((o) => o.toLowerCase())).size !== OPTIONS || !q.why || !q.q) fail(`${q.key}: needs ${OPTIONS} different options and a reason: ${q.q}`);
      const stem = q.q.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (stems.has(stem)) fail(`${q.key}: same question as ${stems.get(stem)}: ${q.q}`);
      stems.set(stem, q.key);
      if (/\b(all|none) of the above\b|both a and b/i.test(q.options.join(" "))) fail(`${q.key}: options are shuffled, so "all of the above" cannot work`);
      const len = q.options.map((o) => o.length);
      if (len[0] === Math.max(...len) && len.filter((l) => l === len[0]).length === 1) { longest++; if (process.argv.includes("--long")) console.log(`  longest: ${q.key} ${q.q}`); }
      first[[...len].sort((a, b) => b - a).indexOf(len[0])]++;
    }
  });
  // The right option must not be guessable by its length.
  if (count && longest / count > 0.3) fail(`${id}: the right option is the longest in ${longest} of ${count} questions (keep it under 30%)`);
  if (count < FINAL_TEST.questions * 2) fail(`${id}: too few questions for a final test that changes`);
  total += count;
  console.log(`${id}: ${units.length} lessons, ${count} questions, right option longest in ${longest}`);
}
console.log(`${total} questions in all`);
if (bad) process.exit(1);
