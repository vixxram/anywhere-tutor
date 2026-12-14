import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { Authority, Question, Submission, Subtopic, Topic } from "./types";

// node:sqlite is synchronous, so wait for a request before querying
// (otherwise Next.js would run these queries at build time).

export async function listTopics(): Promise<Topic[]> {
  await connection();
  return getDb().prepare("SELECT * FROM topics ORDER BY id").all() as unknown as Topic[];
}

export async function getTopic(id: number) {
  await connection();
  const d = getDb();
  const topic = d.prepare("SELECT * FROM topics WHERE id = ?").get(id) as unknown as Topic | undefined;
  if (!topic) return null;
  const subtopics = d
    .prepare("SELECT * FROM subtopics WHERE topic_id = ? ORDER BY position")
    .all(id) as unknown as Subtopic[];
  const authorities = d
    .prepare("SELECT * FROM authorities WHERE topic_id = ? ORDER BY kind DESC, id")
    .all(id) as unknown as Authority[];
  const questions = d
    .prepare(
      "SELECT * FROM questions WHERE topic_id = ? ORDER BY CASE level WHEN 'recall' THEN 1 WHEN 'scenario' THEN 2 ELSE 3 END, id",
    )
    .all(id) as unknown as Question[];
  return { topic, subtopics, authorities, questions };
}

export async function getQuestion(id: number) {
  await connection();
  const q = getDb().prepare("SELECT * FROM questions WHERE id = ?").get(id) as unknown as Question | undefined;
  return q ?? null;
}

export type SubmissionRow = Submission & { prompt: string; level: string; topic_id: number; topic_title: string };

const SUBMISSION_SELECT = `
  SELECT s.*, q.prompt, q.level, q.topic_id, t.title AS topic_title
  FROM submissions s
  JOIN questions q ON q.id = s.question_id
  JOIN topics t ON t.id = q.topic_id`;

export async function listSubmissions(opts: { student?: string } = {}): Promise<SubmissionRow[]> {
  await connection();
  const d = getDb();
  if (opts.student) {
    return d
      .prepare(`${SUBMISSION_SELECT} WHERE s.student_name = ? ORDER BY s.id DESC`)
      .all(opts.student) as unknown as SubmissionRow[];
  }
  return d.prepare(`${SUBMISSION_SELECT} ORDER BY s.id DESC`).all() as unknown as SubmissionRow[];
}

export async function getSubmission(id: number): Promise<SubmissionRow | null> {
  await connection();
  const row = getDb().prepare(`${SUBMISSION_SELECT} WHERE s.id = ?`).get(id) as unknown as SubmissionRow | undefined;
  return row ?? null;
}

export async function getLibrary(topicId: number) {
  const t = await getTopic(topicId);
  if (!t) throw new Error(`Topic ${topicId} not found`);
  return t;
}

export async function tutorStats() {
  await connection();
  const r = getDb()
    .prepare(
      `SELECT COUNT(*) AS released, AVG(tutor_seconds) AS avg_seconds,
              SUM(CASE WHEN edited_by_tutor = 0 THEN 1 ELSE 0 END) AS unedited
       FROM submissions WHERE status = 'released'`,
    )
    .get() as { released: number; avg_seconds: number | null; unedited: number | null };
  return r;
}
