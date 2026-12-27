// Chapters written for the school programme are plain text, so they are quick to read and correct:
//
//   ## id | Title | one-line summary
//   - a line the teacher writes on the board and explains (Markdown)
//   ? question | right option | wrong | wrong | wrong | why
//
// A question's key is "<grade>.<subject>.<id>.<number>" and is stored with learners' mistakes,
// so add questions at the END of a chapter and never reorder or delete one: fix its text instead.

export type Mcq = { q: string; /** options[0] is the right one. */ options: string[]; why: string };
export type Written = { id: string; title: string; summary: string; board: string[]; questions: Mcq[] };

export function parseChapters(text: string): Written[] {
  return text.split(/^## /m).slice(1).map((block) => {
    const [head, ...lines] = block.split("\n");
    const [id, title, summary] = head.split(" | ").map((s) => s.trim());
    const questions = lines.filter((l) => l.startsWith("? ")).map((l) => {
      const parts = l.slice(2).split(" | ").map((s) => s.trim());
      return { q: parts[0], options: parts.slice(1, -1), why: parts[parts.length - 1] };
    });
    return { id, title, summary, board: lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim()), questions };
  });
}
