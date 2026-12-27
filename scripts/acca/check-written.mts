// Checks the written mocks: npx tsx scripts/acca/check-written.mts
import { readdirSync } from "node:fs";
import { parseWritten } from "../../src/content/acca/written/parse";

const dir = new URL("../../src/content/acca/written/", import.meta.url);
let bad = 0;
const fail = (text: string) => { bad++; console.log("✗", text); };
for (const file of readdirSync(dir).filter((f) => !["index.ts", "parse.ts"].includes(f))) {
  const text = Object.values(await import(new URL(file, dir).href))[0] as string;
  const strategic = ["sbl.ts", "sbr.ts", "afm.ts", "apm.ts", "atx.ts", "aaa.ts"].includes(file);
  for (const mock of parseWritten(text)) {
    const at = `${file} ${mock.id}`;
    if (mock.marks !== (strategic ? 50 : 40)) fail(`${at}: ${mock.marks} marks`);
    for (const q of mock.questions) {
      if (!q.title || q.case.length < 100) fail(`${at} ${q.id}: no title or case`);
      for (const t of q.tasks) {
        const sum = t.guide.reduce((n, p) => n + p.marks, 0);
        if (!t.task || !t.model || !(t.marks > 0)) fail(`${at} ${t.id}: task or model answer missing`);
        if (!(sum >= t.marks)) fail(`${at} ${t.id}: guide adds up to ${sum} of ${t.marks}`);
        if (t.guide.some((p) => !p.text)) fail(`${at} ${t.id}: a guide point cannot be read`);
      }
    }
    // Every row of a table needs as many cells as its heading.
    for (const table of `${mock.questions.map((q) => [q.case, ...q.tasks.map((t) => t.model)].join("\n\n")).join("\n\n")}`.split(/\n\s*\n/)) {
      const rows = table.split("\n").filter((l) => l.startsWith("|"));
      const cells = rows.map((r) => r.split("|").length);
      if (new Set(cells).size > 1) fail(`${at}: uneven table: ${rows[0]}`);
    }
  }
}
console.log(bad ? `${bad} problems` : "Written mocks are fine");
process.exit(bad ? 1 : 0);
