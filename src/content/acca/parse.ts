// The ACCA school's content is written as plain text, one file per exam paper, so it is quick
// to read, correct and (later) translate. This turns that text into units.
//
//   ## id | Title | syllabus area      a unit; the next line is its one-line summary
//   @notes                             revision notes, in Markdown
//   @talk                              the podcast script: "A: ..." and "B: ..." lines
//   @q                                 questions: ? stem, + right option, - wrong options, = why
//
// A question's key is "<paper>.<unit>.<number>" and is stored with learners' results, so add
// new questions at the END of a unit and never reorder or delete one: fix its text instead.

export type Line = { who: "A" | "B"; text: string };
export type Mcq = { key: string; q: string; /** options[0] is always the right one; shuffle before showing. */ options: string[]; why: string };
export type Unit = { id: string; title: string; area: string; summary: string; notes: string; talk: Line[]; questions: Mcq[] };

export function parsePaper(paper: string, text: string): Unit[] {
  return text.split(/^## /m).slice(1).map((block) => {
    const [head, ...rest] = block.split("\n");
    const [id, title, area] = head.split("|").map((s) => s.trim());
    const body = rest.join("\n");
    const part = (name: string) => (new RegExp(`^@${name}\\n([\\s\\S]*?)(?=^@(?:notes|talk|q)$|$(?![\\s\\S]))`, "m").exec(body)?.[1] ?? "").trim();
    const questions = part("q").split(/^\? /m).slice(1).map((q, i) => {
      const lines = q.trim().split("\n");
      const pick = (mark: string) => lines.filter((l) => l.startsWith(`${mark} `)).map((l) => l.slice(2).trim());
      return { key: `${paper}.${id}.${i + 1}`, q: lines[0].trim(), options: [...pick("+"), ...pick("-")], why: pick("=")[0] ?? "" };
    });
    const talk = part("talk").split("\n").filter(Boolean).map((l) => ({ who: l.startsWith("B:") ? ("B" as const) : ("A" as const), text: l.replace(/^[AB]:\s*/, "") }));
    return { id, title, area, summary: body.trim().split("\n")[0], notes: part("notes"), talk, questions };
  });
}
