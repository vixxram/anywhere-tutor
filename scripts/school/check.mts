// Checks the school programme for mistakes in its shape, and counts its questions.
// Run: npx tsx --conditions=react-server scripts/school/check.mts [--count]
import { chaptersOf, keysOf, askFor, boardOf, papersOf, paperOf, gameSet, schoolTotals, isMade } from "../../src/content/school";
import { GRADES, PAPER_SIZE, subjectsOf } from "../../src/content/school/info";
import { makeFrom } from "../../src/content/school/make";

let bad = 0;
const fail = (m: string) => { bad++; console.error(m); };
// Words that ask for something a multiple-choice screen cannot do.
const HAND = /^(type|tap|draw|key in|drag|trace|tape|écris|dessine|clique)\b/i;

const distinct = new Set<string>();
const table: string[] = [];
for (const g of GRADES) for (const s of subjectsOf(g)) {
  const at = `${g}.${s.id}`, chapters = chaptersOf(g, s.id);
  if (!chapters.length) fail(`${at}: no chapters`);
  if (new Set(chapters.map((c) => c.id)).size !== chapters.length) fail(`${at}: a chapter id twice`);
  for (const c of chapters) {
    if (!c.title || !c.summary) fail(`${at}.${c.id}: no title or summary`);
    if (keysOf(c).length < 1) fail(`${at}.${c.id}: no questions`);
    for (const k of keysOf(c)) for (const seed of isMade(k) ? [1, 22, 333, 4444, 55555] : [null]) {
      const a = askFor(k, seed);
      if (!a) { fail(`${k}: cannot be asked (seed ${seed})`); continue; }
      // Some questions only have two sides: "a" or "an", yes or no.
      if (a.options.length < 2) fail(`${k}: only ${a.options.length} options: ${a.q} ${a.show ?? ""}`);
      if (new Set(a.options).size !== a.options.length) fail(`${k}: an option twice: ${a.q} ${a.options.join(" / ")}`);
      if (!a.options.includes(a.right) || !a.q || !a.why || a.options.some((o) => !o)) fail(`${k}: something is missing: ${a.q}`);
      if (HAND.test(a.q)) fail(`${k}: does not suit multiple choice: ${a.q}`);
      if (/&\w+;/.test(a.q + a.options.join() + a.why)) fail(`${k}: an HTML entity in plain text`);
      if (!isMade(k)) distinct.add(k);
    }
    const board = boardOf(c);
    if (board.filter((b) => b.kind === "talk").length < 2 || board.filter((b) => b.kind === "ask").length < 3) fail(`${at}.${c.id}: thin lesson`);
    if (c.source.t === "written" && (c.source.written.questions.length < 10 || c.source.written.board.length < 4 || c.source.written.questions.some((q) => q.options.length !== 4))) fail(`${at}.${c.id}: needs 10 questions with 4 options, and 4 board lines`);
  }
  const n = papersOf(g, s.id);
  if (n < 1) fail(`${at}: no paper`);
  for (let i = 1; i <= n; i++) {
    const p = paperOf(g, s.id, i);
    if (p.length !== PAPER_SIZE) fail(`${at} paper ${i}: ${p.length} questions`);
    if (JSON.stringify(p) !== JSON.stringify(paperOf(g, s.id, i))) fail(`${at} paper ${i}: changes each time`);
  }
  const set = gameSet(g, s.id);
  if (set.asks.length < 20 || set.words.length < 8) fail(`${at}: games have ${set.asks.length} questions, ${set.words.length} words`);
  table.push(`${at}: ${chapters.length} chapters, ${chapters.reduce((x, c) => x + c.items.length, 0)} written, ${chapters.reduce((x, c) => x + c.skills.length, 0)} makers, ${n} papers`);
}
console.log(table.join("\n"));
console.log(schoolTotals());

if (process.argv.includes("--count")) {
  // How many different questions the makers really give: the text of each one, up to 3 000 tries a skill.
  let made = 0;
  const seenRef = new Set<string>();
  for (const g of GRADES) for (const s of subjectsOf(g)) for (const c of chaptersOf(g, s.id)) for (const ref of c.skills) {
    if (seenRef.has(ref.join("."))) continue;
    seenRef.add(ref.join("."));
    const seen = new Set<string>();
    for (let seed = 1; seed <= 3000; seed++) {
      const m = makeFrom(ref, seed);
      if (m) seen.add(`${m.q}|${m.show ?? ""}|${JSON.stringify(m.pic ?? "")}|${m.options[0]}`);
    }
    made += seen.size;
  }
  console.log({ written: distinct.size, made, makers: seenRef.size, total: distinct.size + made });
}
if (bad) { console.error(`${bad} problems`); process.exit(1); }
console.log("All good.");
