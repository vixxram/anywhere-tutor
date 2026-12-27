// Written mock exams: original cases with tasks, a marking guide and a model answer, as plain text.
//
//   # w1 | Title of the mock
//   ## q1 | Title of the question            the case follows, in Markdown
//   ### a | 8 | What the learner must do     one task and its marks
//   +1 A point of the marking guide          the number is the marks it earns
//   @                                        the model answer follows, in Markdown
//
// Answers are stored under "<question>.<task>", and self-marking under the number of the point, so
// after a mock is live fix its text but never reorder tasks or points. The points of a task may add
// up to more than its marks, as in a real marking guide; the task's marks are the most it can earn.

export type WrittenPoint = { marks: number; text: string };
export type WrittenTask = { id: string; marks: number; task: string; guide: WrittenPoint[]; model: string };
export type WrittenQuestion = { id: string; title: string; marks: number; case: string; tasks: WrittenTask[] };
export type WrittenMock = { id: string; title: string; marks: number; questions: WrittenQuestion[] };

const head = (block: string) => {
  const cut = block.indexOf("\n");
  return { fields: block.slice(0, cut).split("|").map((s) => s.trim()), body: block.slice(cut + 1).trim() };
};

export function parseWritten(text: string): WrittenMock[] {
  return text.split(/^# /m).slice(1).map((m) => {
    const { fields: [id, title], body } = head(m);
    const questions = body.split(/^## /m).slice(1).map((q) => {
      const { fields: [qid, qtitle], body: rest } = head(q);
      const [story, ...parts] = rest.split(/^### /m);
      const tasks = parts.map((p) => {
        const { fields: [tid, marks, ...task], body: more } = head(p);
        const [guide, model] = more.split(/^@$/m);
        return {
          id: `${qid}.${tid}`, marks: Number(marks), task: task.join("|"), model: (model ?? "").trim(),
          guide: guide.split("\n").filter((l) => l.startsWith("+")).map((l) => { const x = /^\+(\d+(?:\.5)?) (.+)$/.exec(l); return { marks: Number(x?.[1]), text: x?.[2] ?? "" }; }),
        };
      });
      return { id: qid, title: qtitle, case: story.trim(), marks: tasks.reduce((n, t) => n + t.marks, 0), tasks };
    });
    return { id, title, questions, marks: questions.reduce((n, q) => n + q.marks, 0) };
  });
}
