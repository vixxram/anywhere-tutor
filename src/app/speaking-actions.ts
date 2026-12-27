"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { reviewSpeaking } from "@/lib/ai-speaking";
import { requireUser } from "@/lib/auth";
import { takeUpload } from "@/lib/chunks";
import { getDb } from "@/lib/db";
import { choice, dateField, errorText, intField, optionalInt, optionalText, rangeField, textField } from "@/lib/form";
import { setTask } from "@/lib/homework";
import { learnersOf, notify, staffOf } from "@/lib/notify";
import { assertAccess } from "@/lib/scope";
import { getAttempt, removeAttempts, speakingTask, SPEECH_DIR, SPEECH_TYPES } from "@/lib/speaking";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import { ATTEMPTS_A_DAY, CRITERIA, MAX_SPEAK_SECONDS, READY_SETS, SPEAK_LANGS, SPEAK_TEXT } from "@/content/speaking";
import type { ActionState } from "@/components/action-form";

export async function sendSpeaking(fd: FormData): Promise<ActionState> {
  const user = await requireUser("student");
  try {
    const task = await speakingTask(user, intField(fd, "task_id"));
    if (!task) throw new Error("Not found");
    const d = getDb();
    const today = (d.prepare("SELECT COUNT(*) AS n FROM speaking_attempts WHERE user_id = ? AND created_at >= datetime('now', '-1 day')").get(user.id) as { n: number }).n;
    if (today >= ATTEMPTS_A_DAY) throw new Error(SPEAK_TEXT.limit);
    const seconds = rangeField(fd, "seconds", 0, MAX_SPEAK_SECONDS, 0);
    if (seconds < 5) throw new Error(SPEAK_TEXT.tooShort);
    const f = takeUpload(user.id, String(fd.get("upload")), "speech", SPEECH_DIR, SPEECH_TYPES);
    const id = Number(d.prepare("INSERT INTO speaking_attempts (task_id, user_id, stored_path, mime, seconds, transcript) VALUES (?, ?, ?, ?, ?, ?)").run(task.id, user.id, f.stored, f.mime, seconds, optionalText(fd, "transcript", 20000)).lastInsertRowid);
    notify(staffOf(task.course_id), { kind: "submission", ...FEATURE_MESSAGES.speakingSent(user.name, task.title), url: `/tutor/speaking/${id}`, key: `speaking:${id}` });
    after(() => reviewSpeaking(id));
    revalidatePath(`/student/speaking/${task.id}`);
    return { ok: SPEAK_TEXT.sent };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function deleteMyRecording(fd: FormData) {
  const user = await requireUser("student");
  const a = getAttempt(user, intField(fd, "id"));
  if (!a) throw new Error("Not found");
  removeAttempts("id", a.id);
  revalidatePath(`/student/speaking/${a.task_id}`);
}

function fields(fd: FormData) {
  const language = String(fd.get("language"));
  if (!SPEAK_LANGS[language]) throw new Error("Choose a language");
  return { title: textField(fd, "title", 200, "A title"), prompt: textField(fd, "prompt", 4000, "The task"), tips: optionalText(fd, "tips", 1000), language, prep: rangeField(fd, "prep", 0, 600, 60), speak: rangeField(fd, "speak", 15, MAX_SPEAK_SECONDS, 120) };
}

export async function saveSpeakingTask(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const f = fields(fd);
    const id = optionalInt(fd, "id");
    const d = getDb();
    if (id) {
      if (!(await speakingTask(user, id))) throw new Error("Not found");
      d.prepare("UPDATE speaking_tasks SET title = ?, prompt = ?, tips = ?, language = ?, prep_seconds = ?, speak_seconds = ? WHERE id = ?").run(f.title, f.prompt, f.tips, f.language, f.prep, f.speak, id);
    } else {
      const courseId = intField(fd, "course_id");
      assertAccess(user, { courseId });
      const topicId = optionalInt(fd, "topic_id");
      if (topicId && !d.prepare("SELECT 1 FROM topics WHERE id = ? AND course_id = ?").get(topicId, courseId)) throw new Error("Choose a topic of this course");
      const n = Number(d.prepare("INSERT INTO speaking_tasks (course_id, topic_id, title, prompt, tips, language, prep_seconds, speak_seconds, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(courseId, topicId, f.title, f.prompt, f.tips, f.language, f.prep, f.speak, user.id).lastInsertRowid);
      if (fd.get("due_on")) setTask({ courseId, classroomId: null, kind: "task", refId: null, title: f.title, dueOn: dateField(fd, "due_on"), by: user.id, link: `/student/speaking/${n}` });
      else notify(learnersOf(courseId), { kind: "homework", ...FEATURE_MESSAGES.newSpeaking(f.title), url: `/student/speaking/${n}`, key: `speaktask:${n}` });
    }
    revalidatePath("/tutor/speaking");
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function addReadyTasks(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const courseId = intField(fd, "course_id");
    assertAccess(user, { courseId });
    const want = new Set(fd.getAll("task").map(String));
    const add = READY_SETS.flatMap((s) => s.tasks.filter((t) => want.has(t.id)).map((t) => ({ ...t, language: s.language })));
    if (!add.length) throw new Error("Choose at least one task");
    const q = getDb().prepare("INSERT INTO speaking_tasks (course_id, title, prompt, tips, language, prep_seconds, speak_seconds, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    add.forEach((t) => q.run(courseId, t.title, t.prompt, t.tips, t.language, t.prep, t.speak, user.id));
    notify(learnersOf(courseId), { kind: "homework", ...FEATURE_MESSAGES.newSpeaking(add[0].title), url: "/student/speaking" });
    revalidatePath("/tutor/speaking");
    return { ok: add.length === 1 ? "1 task added." : `${add.length} tasks added.` };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function changeSpeakingTask(fd: FormData) {
  const user = await requireUser("tutor");
  const t = await speakingTask(user, intField(fd, "id"));
  if (!t) throw new Error("Not found");
  if (choice(fd, "do", ["toggle", "delete"]) === "delete") {
    removeAttempts("task_id", t.id);
    getDb().prepare("DELETE FROM speaking_tasks WHERE id = ?").run(t.id);
  } else getDb().prepare("UPDATE speaking_tasks SET status = ? WHERE id = ?").run(t.status === "published" ? "draft" : "published", t.id);
  revalidatePath("/tutor/speaking");
}

export async function draftSpeaking(fd: FormData) {
  const user = await requireUser("tutor");
  const a = getAttempt(user, intField(fd, "id"));
  if (!a) throw new Error("Not found");
  await reviewSpeaking(a.id);
  revalidatePath(`/tutor/speaking/${a.id}`);
}
export async function releaseSpeaking(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const a = getAttempt(user, intField(fd, "id"));
    if (!a) throw new Error("Not found");
    const scores = Object.fromEntries(CRITERIA.map((c) => {
      const raw = String(fd.get(c.id) ?? ""), n = Number(raw);
      if (raw === "" || !Number.isFinite(n) || n < 0 || n > 5 || (n * 2) % 1) throw new Error(`Choose a score for ${c.label.toLowerCase()}`);
      return [c.id, n];
    }));
    getDb().prepare("UPDATE speaking_attempts SET status = 'released', scores = ?, feedback = ?, reviewed_by = ?, released_at = datetime('now') WHERE id = ?").run(JSON.stringify(scores), textField(fd, "feedback", 20000, "Feedback"), user.id, a.id);
    if (a.status === "sent") notify([a.user_id], { kind: "feedback", ...FEATURE_MESSAGES.speakingReleased(a.title), url: `/student/speaking/${a.task_id}`, key: `speakscore:${a.id}` });
  } catch (e) {
    return { error: errorText(e) };
  }
  revalidatePath("/tutor/speaking");
  redirect("/tutor/speaking?sent=1");
}
