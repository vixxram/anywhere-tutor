// Checks the ACCA content for mistakes in its shape, and writes the podcast scripts to a file
// for record.py. Run: npx tsx scripts/acca/check.mts [out.json]
import fs from "node:fs";
import path from "node:path";
import { CALCS } from "../../src/content/acca/calc";
import { hasNumberedMocks, MOCK_SIZE, numberedMocks } from "../../src/content/acca/mocks";
import type { PaperId } from "../../src/content/acca/info";
import { parseMore, parsePaper, type Mcq } from "../../src/content/acca/parse";

const dir = path.join(import.meta.dirname, "../../src/content/acca/papers");
const episodes: unknown[] = [];
let bad = 0;
const fail = (m: string) => { bad++; console.error(m); };
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts").sort()) {
  const id = f.replace(".ts", "");
  const text = Object.values(await import(path.join(dir, f)))[0] as string;
  const units = parsePaper(id, text);
  const seen = new Set<string>();
  for (const u of units) {
    const at = `${id}.${u.id}`;
    if (seen.has(u.id)) fail(`${at}: same unit id twice`);
    seen.add(u.id);
    if (!u.title || !u.area || !u.summary || !u.notes || u.talk.length < 8 || u.questions.length < 8) fail(`${at}: something is missing (${u.talk.length} lines, ${u.questions.length} questions)`);
    for (const q of u.questions) {
      if (q.options.length !== 4 || new Set(q.options).size !== 4 || !q.why || !q.q) fail(`${q.key}: needs 4 different options and a reason: ${q.q}`);
    }
    // Two questions are read out at the end: ones that work by ear (short, few figures).
    const ear = [...u.questions].map((q) => ({ q, cost: q.q.length + q.options.join(" ").length * 0.6 + (`${q.q} ${q.options.join(" ")} ${q.why}`.match(/\d/g)?.length ?? 0) * 25 }));
    const two = ear.sort((a, b) => a.cost - b.cost).slice(0, 2).map((e) => e.q);
    episodes.push({ paper: id, unit: u.id, title: u.title, talk: u.talk, quiz: two.map((q, i) => {
      // A fixed but varied place for the right option.
      const at = (q.key.length * 7 + q.q.length + i * 2) % 4;
      const options = q.options.slice(1);
      options.splice(at, 0, q.options[0]);
      return { q: q.q, options, at, why: q.why };
    }) });
  }
  // The questions added later, in more/. They never change the podcast.
  const file = path.join(dir, "../more", f);
  const more = fs.existsSync(file) ? parseMore(id, Object.values(await import(file))[0] as string) : new Map<string, Mcq[]>();
  for (const [unit, questions] of more) {
    if (!seen.has(unit)) fail(`${id}: more/ has an unknown unit "${unit}"`);
    for (const q of questions) if (q.options.length !== 4 || new Set(q.options.map((o) => o.toLowerCase())).size !== 4 || !q.why || !q.q) fail(`${q.key}: needs 4 different options and a reason: ${q.q}`);
  }
  const all = units.map((u) => [...u.questions, ...(more.get(u.id) ?? [])]);
  const stems = new Map<string, string>();
  for (const q of all.flat()) {
    const stem = q.q.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (stems.has(stem)) fail(`${q.key}: same question as ${stems.get(stem)}: ${q.q}`);
    stems.set(stem, q.key);
  }
  let mocks = "";
  if (hasNumberedMocks(id as PaperId)) {
    const sets = numberedMocks(id as PaperId, all.map((u) => u.map((q) => q.key)), Object.keys(CALCS).filter((k) => k.startsWith(`${id}.`)));
    const written = sets.flat().filter((k) => k.seed === null).map((k) => k.key);
    const sums = sets.flat().filter((k) => k.seed !== null).map((k) => CALCS[k.key](k.seed!).q);
    if (sets.some((s) => s.length !== MOCK_SIZE)) fail(`${id}: a mock is short: ${sets.map((s) => s.length)}`);
    if (new Set(written).size !== written.length) fail(`${id}: a written question is in two mocks`);
    if (new Set(sums).size !== sums.length) fail(`${id}: a calculation has the same numbers in two mocks`);
    mocks = `, 10 mocks with ${written.length} written questions and ${sums.length} calculations`;
  }
  console.log(`${id}: ${units.length} units, ${all.flat().length} questions${mocks}`);
}
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(episodes));
if (bad) process.exit(1);
