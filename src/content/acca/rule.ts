// Finds the line of a lesson's notes that best explains a question, for the feedback after a mistake.

const SKIP = new Set("the and for with that this from are was were has have had not but its their they them which what when who how why does did into over under than then only each per any all can may must one two off out own more most less least such also use used using goes give given gives made make makes many much very about after before same other between because where while would should could will being been year years company business".split(" "));
const words = (text: string) =>
  new Set((text.toLowerCase().replace(/[*_]/g, "").match(/[a-z][a-z0-9]{2,}/g) ?? []).filter((w) => !SKIP.has(w)).map((w) => (w.length > 4 ? w.replace(/(ies|es|s|ed|ing|al|ly)$/, "") : w)));

// Below these scores a line shares too little with the question to help, and a line on another
// point confuses. A line whose bold heading is about the question needs less. Tuned by reading samples.
const CLOSE = 1.9, CLOSE_BY_HEADING = 1.1;

/** The bullet of the notes that shares the most telling words with the question, or null if none is close. */
export function ruleFor(notes: string, q: { q: string; options: string[]; why: string }): string | null {
  const lines = notes.split("\n").filter((l) => /^\s*- /.test(l)).map((l) => l.replace(/^\s*- /, "").trim());
  const sets = lines.map(words);
  const seen = new Map<string, number>();
  for (const s of sets) for (const w of s) seen.set(w, (seen.get(w) ?? 0) + 1);
  const ask = words(`${q.q} ${q.options[0]}`), why = words(q.why);
  let best = -1, top = 0;
  sets.forEach((s, i) => {
    let score = 0;
    for (const w of s) if (ask.has(w) || why.has(w)) score += Math.log(1 + lines.length / seen.get(w)!) * (ask.has(w) ? 1 : 0.7);
    score /= Math.sqrt(4 + s.size);
    if (score > top) [best, top] = [i, score];
  });
  if (best < 0) return null;
  const heading = [...words(/^\*\*(.+?)\*\*/.exec(lines[best])?.[1] ?? "")];
  const named = heading.filter((w) => ask.has(w)).length * 2 >= Math.max(1, heading.length);
  return top >= (named ? CLOSE_BY_HEADING : CLOSE) ? lines[best] : null;
}
