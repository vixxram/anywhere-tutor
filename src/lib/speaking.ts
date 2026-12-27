import "server-only";
import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { DATA_DIR, getDb } from "./db";
import { canAccess, courseIdsFor } from "./scope";
import { idList } from "./data";
import type { User } from "./auth";
import { KEEP_DAYS, type SpeakScores } from "@/content/speaking";

export const SPEECH_DIR = path.join(DATA_DIR, "speech");
export const SPEECH_TYPES = ["audio/webm", "audio/mp4", "audio/ogg", "audio/mpeg", "audio/wav"];

export type SpeakingTask = { id: number; course_id: number; topic_id: number | null; title: string; prompt: string; tips: string; language: string; prep_seconds: number; speak_seconds: number; status: "draft" | "published"; course_title: string };
export type SpeakReview = { task: number; fluency: number; vocabulary: number; grammar: number; feedback: string };
export type Attempt = {
  id: number; task_id: number; user_id: number; stored_path: string; mime: string; seconds: number; transcript: string; status: "sent" | "released"; review: string | null; review_error: string | null;
  scores: string | null; feedback: string | null; created_at: string; released_at: string | null; title: string; course_id: number; name: string;
};
const plain = <T>(rows: unknown[]) => rows.map((r) => ({ ...(r as T) }));
const TASK = "SELECT t.*, c.title AS course_title FROM speaking_tasks t JOIN courses c ON c.id = t.course_id";
const ATTEMPT = "SELECT a.*, t.title, t.course_id, u.name FROM speaking_attempts a JOIN speaking_tasks t ON t.id = a.task_id JOIN users u ON u.id = a.user_id";

/** The tasks of this user's courses; learners see published ones. */
export async function speakingTasks(user: Pick<User, "id" | "role">) {
  await connection();
  return plain<SpeakingTask & { sent: number; waiting: number }>(getDb().prepare(
    `SELECT t.*, c.title AS course_title, (SELECT COUNT(*) FROM speaking_attempts a WHERE a.task_id = t.id ${user.role === "student" ? "AND a.user_id = :u" : "AND :u > 0"}) AS sent,
       (SELECT COUNT(*) FROM speaking_attempts a WHERE a.task_id = t.id AND a.status = 'sent') AS waiting
     FROM speaking_tasks t JOIN courses c ON c.id = t.course_id WHERE t.course_id IN ${idList(courseIdsFor(user))} ${user.role === "student" ? "AND t.status = 'published'" : ""} ORDER BY t.id DESC`,
  ).all({ u: user.id }));
}
export async function speakingTask(user: Pick<User, "id" | "role">, id: number): Promise<SpeakingTask | null> {
  await connection();
  const t = Number.isInteger(id) ? (getDb().prepare(`${TASK} WHERE t.id = ?`).get(id) as SpeakingTask | undefined) : undefined;
  if (!t || !canAccess(user, { courseId: t.course_id }) || (user.role === "student" && t.status !== "published")) return null;
  return { ...t };
}
export const myAttempts = (userId: number, taskId: number) => plain<Attempt>(getDb().prepare(`${ATTEMPT} WHERE a.user_id = ? AND a.task_id = ? ORDER BY a.id DESC`).all(userId, taskId));
export async function attemptsWaiting(user: User) {
  await connection();
  return plain<Attempt>(getDb().prepare(`${ATTEMPT} WHERE a.status = 'sent' AND t.course_id IN ${idList(courseIdsFor(user))} ORDER BY a.id`).all());
}
/** An attempt this user may open: their own, or one in a course they teach. */
export function getAttempt(user: Pick<User, "id" | "role">, id: number): Attempt | null {
  const a = Number.isInteger(id) ? (getDb().prepare(`${ATTEMPT} WHERE a.id = ?`).get(id) as Attempt | undefined) : undefined;
  if (!a) return null;
  const ok = user.role === "student" ? a.user_id === user.id : ["tutor", "owner"].includes(user.role) && canAccess(user, { courseId: a.course_id });
  return ok ? { ...a } : null;
}
export const scoresOf = (a: Pick<Attempt, "scores">) => (a.scores ? (JSON.parse(a.scores) as SpeakScores) : null);
export const totalOf = (s: SpeakScores) => Object.values(s).reduce((n, x) => n + x, 0);

export function removeAttempts(where: "id" | "task_id", id: number) {
  const d = getDb();
  for (const a of d.prepare(`SELECT id, stored_path FROM speaking_attempts WHERE ${where} = ?`).all(id) as { id: number; stored_path: string }[]) {
    if (a.stored_path) fs.rmSync(a.stored_path, { force: true });
    d.prepare("DELETE FROM speaking_attempts WHERE id = ?").run(a.id);
  }
}
/** Voices are not kept longer than needed: the sound goes after 180 days, the score stays. */
export function clearOldRecordings() {
  const d = getDb();
  for (const a of d.prepare("SELECT id, stored_path FROM speaking_attempts WHERE stored_path != '' AND created_at < datetime('now', ?)").all(`-${KEEP_DAYS} days`) as { id: number; stored_path: string }[]) {
    fs.rmSync(a.stored_path, { force: true });
    d.prepare("UPDATE speaking_attempts SET stored_path = '', transcript = '' WHERE id = ?").run(a.id);
  }
}
