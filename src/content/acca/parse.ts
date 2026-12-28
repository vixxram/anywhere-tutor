// The ACCA school's content is written as plain text, one file per exam paper, so it is quick
// to read, correct and (later) translate. This turns that text into units.
//
//   ## id | Title | syllabus area      a unit; the next line is its one-line summary
//   @notes                             revision notes, in Markdown
//   @talk                              the podcast script: "A: ..." and "B: ..." lines
//   @q                                 questions: ? stem, + right option, - wrong options, = why
//
// A question may also sit on one line: ? stem | right | wrong | wrong | wrong | why
//
// A question's key is "<paper>.<unit>.<number>" and is stored with learners' results, so add
// new questions at the END of a unit and never reorder or delete one: fix its text instead.

// More questions for a paper live in more/<paper>.ts, so the podcast's quiz (picked from the
// questions above) stays as recorded:
//
//   ## id                                                  the unit they belong to; may repeat
//   stem | right option | wrong | wrong | wrong | why      one question a line
//
// Their keys are "<paper>.<unit>.x<number>", counted within the unit. The same rule applies: add at the end.

export type Line = { who: "A" | "B"; text: string };
export type Mcq = { key: string; q: string; /** options[0] is always the right one; shuffle before showing. */ options: string[]; why: string };
export type Unit = { id: string; title: string; area: string; summary: string; notes: string; talk: Line[]; questions: Mcq[] };

/** Lessons in syllabus order: a1, a2 ... a10, b1. Lessons written later may sit at the end of the text. */
const byId = (a: Unit, b: Unit) => a.id[0].localeCompare(b.id[0]) || Number(a.id.slice(1)) - Number(b.id.slice(1));

export function parsePaper(paper: string, text: string): Unit[] {
  return text.split(/^## /m).slice(1).map((block) => {
    const [head, ...rest] = block.split("\n");
    const [id, title, area] = head.split("|").map((s) => s.trim());
    const body = rest.join("\n");
    const part = (name: string) => (new RegExp(`^@${name}\\n([\\s\\S]*?)(?=^@(?:notes|talk|q)$|$(?![\\s\\S]))`, "m").exec(body)?.[1] ?? "").trim();
    const questions = part("q").split(/^\? /m).slice(1).map((q, i) => {
      const lines = q.trim().split("\n");
      const inline = lines[0].split(" | ").map((s) => s.trim());
      if (inline.length > 3) return { key: `${paper}.${id}.${i + 1}`, q: inline[0], options: inline.slice(1, -1), why: inline[inline.length - 1] };
      const pick = (mark: string) => lines.filter((l) => l.startsWith(`${mark} `)).map((l) => l.slice(2).trim());
      return { key: `${paper}.${id}.${i + 1}`, q: lines[0].trim(), options: [...pick("+"), ...pick("-")], why: pick("=")[0] ?? "" };
    });
    const talk = part("talk").split("\n").filter(Boolean).map((l) => ({ who: l.startsWith("B:") ? ("B" as const) : ("A" as const), text: l.replace(/^[AB]:\s*/, "") }));
    return { id, title, area, summary: body.trim().split("\n")[0], notes: part("notes"), talk, questions };
  }).sort(byId);
}

/** The questions in a more/ file, by unit id. */
export function parseMore(paper: string, text: string): Map<string, Mcq[]> {
  const units = new Map<string, Mcq[]>();
  let id = "";
  for (const line of text.split("\n")) {
    if (line.startsWith("## ")) id = line.slice(3).trim();
    else if (line.includes(" | ")) {
      const own = units.get(id) ?? [];
      const parts = line.split(" | ").map((s) => s.trim());
      own.push({ key: `${paper}.${id}.x${own.length + 1}`, q: parts[0], options: parts.slice(1, -1), why: parts[parts.length - 1] });
      units.set(id, own);
    }
  }
  return units;
}
