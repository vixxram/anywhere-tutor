import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { Authority, Question, Submission, Subtopic, Topic } from "./types";

// node:sqlite is synchronous, so wait for a request before querying
// (otherwise Next.js would run these queries at build time).
// `forTutor: false` means student visibility: published topics, approved questions only.

export async function listTopics({ forTutor }: { forTutor: boolean }): Promise<Topic[]> {
  await connection();
  const where = forTutor ? "" : "WHERE status = 'published'";
  return getDb().prepare(`SELECT * FROM topics ${where} ORDER BY id`).all() as unknown as Topic[];
}

export async function getTopic(id: number, { forTutor }: { forTutor: boolean }) {
  await connection();
  const d = getDb();
  const topic = d.prepare("SELECT * FROM topics WHERE id = ?").get(id) as unknown as Topic | undefined;
  if (!topic || (!forTutor && topic.status !== "published")) return null;
  const subtopics = d
    .prepare("SELECT * FROM subtopics WHERE topic_id = ? ORDER BY position")
    .all(id) as unknown as Subtopic[];
  const authorities = d
    .prepare("SELECT * FROM authorities WHERE topic_id = ? ORDER BY kind DESC, id")
    .all(id) as unknown as Authority[];
  const questions = d
    .prepare(
      `SELECT * FROM questions WHERE topic_id = ? ${forTutor ? "" : "AND status = 'approved'"}
       ORDER BY CASE level WHEN 'recall' THEN 1 WHEN 'scenario' THEN 2 ELSE 3 END, id`,
    )
    .all(id) as unknown as Question[];
  return { topic, subtopics, authorities, questions };
}

export async function getQuestion(id: number, { forTutor }: { forTutor: boolean }) {
  await connection();
  const q = getDb()
    .prepare(
      `SELECT q.* FROM questions q JOIN topics t ON t.id = q.topic_id
       WHERE q.id = ? ${forTutor ? "" : "AND q.status = 'approved' AND t.status = 'published'"}`,
    )
    .get(id) as unknown as Question | undefined;
  return q ?? null;
}

export type SubmissionRow = Submission & {
  prompt: string;
  level: string;
  topic_id: number;
  topic_title: string;
  student_name: string;
};

const SUBMISSION_SELECT = `
  SELECT s.*, q.prompt, q.level, q.topic_id, t.title AS topic_title, u.name AS student_name
  FROM submissions s
  JOIN questions q ON q.id = s.question_id
  JOIN topics t ON t.id = q.topic_id
  JOIN users u ON u.id = s.user_id`;

export async function listSubmissions(opts: { userId?: number } = {}): Promise<SubmissionRow[]> {
  await connection();
  const d = getDb();
  if (opts.userId) {
    return d.prepare(`${SUBMISSION_SELECT} WHERE s.user_id = ? ORDER BY s.id DESC`).all(opts.userId) as unknown as SubmissionRow[];
  }
  return d.prepare(`${SUBMISSION_SELECT} ORDER BY s.id DESC`).all() as unknown as SubmissionRow[];
}

/** Pass userId to restrict to that student's own submission. */
export async function getSubmission(id: number, opts: { userId?: number } = {}): Promise<SubmissionRow | null> {
  await connection();
  const row = getDb().prepare(`${SUBMISSION_SELECT} WHERE s.id = ?`).get(id) as unknown as SubmissionRow | undefined;
  if (!row || (opts.userId && row.user_id !== opts.userId)) return null;
  return row;
}

/** The AI's closed library for a topic (tutor view: includes drafts). */
export async function getLibrary(topicId: number) {
  const t = await getTopic(topicId, { forTutor: true });
  if (!t) throw new Error(`Topic ${topicId} not found`);
  return t;
}

export async function tutorStats() {
  await connection();
  return getDb()
    .prepare(
      `SELECT COUNT(*) AS released, AVG(tutor_seconds) AS avg_seconds,
              SUM(CASE WHEN edited_by_tutor = 0 THEN 1 ELSE 0 END) AS unedited
       FROM submissions WHERE status = 'released'`,
    )
    .get() as { released: number; avg_seconds: number | null; unedited: number | null };
}

export type ImportRow = { id: number; filename: string; status: "processing" | "ready" | "failed"; error: string | null; topic_id: number | null; created_at: string };

export async function listImports(): Promise<ImportRow[]> {
  await connection();
  return getDb().prepare("SELECT id, filename, status, error, topic_id, created_at FROM imports ORDER BY id DESC LIMIT 20").all() as unknown as ImportRow[];
}

export async function studentCount(): Promise<number> {
  await connection();
  return (getDb().prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'student'").get() as { n: number }).n;
}
