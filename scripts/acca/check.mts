// Checks the ACCA content for mistakes in its shape, and writes the podcast scripts to a file
// for record.py. Run: npx tsx scripts/acca/check.mts [out.json]
import fs from "node:fs";
import path from "node:path";
import { parsePaper } from "../../src/content/acca/parse";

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
  console.log(`${id}: ${units.length} units, ${units.reduce((n, u) => n + u.questions.length, 0)} questions`);
}
if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(episodes));
if (bad) process.exit(1);
