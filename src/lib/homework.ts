import "server-only";
import { getDb } from "./db";
import { learnersOf, notify } from "./notify";
import { LEARNING_MESSAGES, type HomeworkKind } from "@/content/learning";

/** Set one piece of homework and tell the learners. `link` is the page a plain task opens. */
export function setTask(t: { courseId: number; classroomId: number | null; kind: HomeworkKind; refId: number | null; title: string; dueOn: string; by: number; instructions?: string; link?: string }) {
  const r = getDb()
    .prepare("INSERT INTO assignments (course_id, classroom_id, kind, ref_id, title, instructions, due_on, created_by, link) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
    .run(t.courseId, t.classroomId, t.kind, t.refId, t.title.slice(0, 200), t.instructions ?? "", t.dueOn, t.by, t.link ?? null);
  notify(learnersOf(t.courseId, t.classroomId), {
    kind: "homework", ...LEARNING_MESSAGES.homeworkSet(t.title, t.dueOn), url: "/student/homework", key: `homework:${Number(r.lastInsertRowid)}`,
  });
}
