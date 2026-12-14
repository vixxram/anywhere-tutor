import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import type { Authority, MockAttempt, MockPaper, Question, Recording, Submission, Subtopic, Topic } from "./types";

// node:sqlite is synchronous, so wait for a request before querying
// (otherwise Next.js would run these queries at build time).
// `forTutor: false` means student visibility: published topics, approved questions only.

/** SQL list for course ids (integers from the database, so safe to inline). */
export function idList(ids: number[]): string {
  return `(${ids.filter(Number.isInteger).join(",") || "NULL"})`;
}

export async function listTopics({ forTutor, courseIds }: { forTutor: boolean; courseIds: number[] }): Promise<(Topic & { course_title: string; course_type: string })[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT t.*, c.title AS course_title, c.course_type FROM topics t JOIN courses c ON c.id = t.course_id
       WHERE t.course_id IN ${idList(courseIds)} ${forTutor ? "" : "AND t.status = 'published'"} ORDER BY t.course_id, t.id`,
    )
    .all() as unknown as (Topic & { course_title: string; course_type: string })[];
}

export type CourseRow = {
  id: number;
  slug: string;
  title: string;
  course_type: string;
  signup_code: string | null;
  tutor_id: number | null;
  status: "active" | "archived";
  fee_total_cents: number | null;
  currency: string;
  instalment_count: number | null;
  starts_on: string | null;
};

export async function listCourses(courseIds: number[]): Promise<CourseRow[]> {
  await connection();
  return getDb().prepare(`SELECT * FROM courses WHERE id IN ${idList(courseIds)} ORDER BY id`).all() as unknown as CourseRow[];
}

export async function getTopic(id: number, { forTutor }: { forTutor: boolean }) {
  await connection();
  const d = getDb();
  const topic = d
    .prepare("SELECT t.*, c.course_type, c.title AS course_title FROM topics t JOIN courses c ON c.id = t.course_id WHERE t.id = ?")
    .get(id) as unknown as (Topic & { course_type: string; course_title: string }) | undefined;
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
  const recordings = d
    .prepare(
      `SELECT * FROM recordings WHERE topic_id = ? ${forTutor ? "" : "AND status = 'published'"}
       ORDER BY COALESCE(recorded_on, created_at), id`,
    )
    .all(id) as unknown as Recording[];
  return { topic, subtopics, authorities, questions, recordings };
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
  mock_title: string | null;
  course_id: number;
  course_type: string;
  course_title: string;
};

const SUBMISSION_SELECT = `
  SELECT s.*, q.prompt, q.level, q.topic_id, t.title AS topic_title, t.course_id, c.course_type, c.title AS course_title,
         u.name AS student_name, mp.title AS mock_title
  FROM submissions s
  JOIN questions q ON q.id = s.question_id
  JOIN topics t ON t.id = q.topic_id
  JOIN courses c ON c.id = t.course_id
  JOIN users u ON u.id = s.user_id
  LEFT JOIN mock_attempts ma ON ma.id = s.mock_attempt_id
  LEFT JOIN mock_papers mp ON mp.id = ma.paper_id`;

export async function listSubmissions(opts: { userId?: number; courseIds?: number[] } = {}): Promise<SubmissionRow[]> {
  await connection();
  const d = getDb();
  if (opts.userId) {
    return d.prepare(`${SUBMISSION_SELECT} WHERE s.user_id = ? ORDER BY s.id DESC`).all(opts.userId) as unknown as SubmissionRow[];
  }
  return d
    .prepare(`${SUBMISSION_SELECT} WHERE t.course_id IN ${idList(opts.courseIds ?? [])} ORDER BY s.id DESC`)
    .all() as unknown as SubmissionRow[];
}

/** Pass userId to restrict to that student's own submission. */
export async function getSubmission(id: number, opts: { userId?: number } = {}): Promise<SubmissionRow | null> {
  await connection();
  const row = getDb().prepare(`${SUBMISSION_SELECT} WHERE s.id = ?`).get(id) as unknown as SubmissionRow | undefined;
  if (!row || (opts.userId && row.user_id !== opts.userId)) return null;
  return row;
}

/**
 * The AI's closed library for a topic: notes, authorities, and the transcripts
 * of recordings the tutor marked "use for AI" (drafts included, so the tutor
 * can add a transcript before sharing the video).
 */
export async function getLibrary(topicId: number) {
  const t = await getTopic(topicId, { forTutor: true });
  if (!t) throw new Error(`Topic ${topicId} not found`);
  return { ...t, transcripts: t.recordings.filter((r) => r.include_in_ai && r.transcript.trim()) };
}

export async function tutorStats(courseIds: number[]) {
  await connection();
  return getDb()
    .prepare(
      `SELECT COUNT(*) AS released, AVG(s.tutor_seconds) AS avg_seconds,
              SUM(CASE WHEN s.edited_by_tutor = 0 THEN 1 ELSE 0 END) AS unedited
       FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
       WHERE s.status = 'released' AND t.course_id IN ${idList(courseIds)}`,
    )
    .get() as { released: number; avg_seconds: number | null; unedited: number | null };
}

export type ImportRow = {
  id: number;
  filename: string;
  kind: "notes" | "past_paper";
  status: "processing" | "ready" | "failed";
  error: string | null;
  topic_id: number | null;
  summary: string | null;
  created_at: string;
};

export async function listImports(courseIds: number[]): Promise<ImportRow[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT id, filename, kind, status, error, topic_id, summary, created_at FROM imports
       WHERE course_id IN ${idList(courseIds)} OR course_id IS NULL ORDER BY id DESC LIMIT 20`,
    )
    .all() as unknown as ImportRow[];
}

export async function studentCount(courseIds: number[]): Promise<number> {
  await connection();
  return (
    getDb()
      .prepare(`SELECT COUNT(DISTINCT user_id) AS n FROM enrolments WHERE status = 'active' AND course_id IN ${idList(courseIds)}`)
      .get() as { n: number }
  ).n;
}

// ---------- Mock papers ----------

export type MockPaperRow = MockPaper & { question_count: number };

export async function listMockPapers({ forTutor, courseIds }: { forTutor: boolean; courseIds: number[] }): Promise<(MockPaperRow & { course_title: string })[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT p.*, c.title AS course_title, (SELECT COUNT(*) FROM mock_paper_questions m WHERE m.paper_id = p.id) AS question_count
       FROM mock_papers p JOIN courses c ON c.id = p.course_id
       WHERE p.course_id IN ${idList(courseIds)} ${forTutor ? "" : "AND p.status = 'published'"} ORDER BY p.id DESC`,
    )
    .all() as unknown as (MockPaperRow & { course_title: string })[];
}

export async function getMockPaper(id: number, { forTutor }: { forTutor: boolean }) {
  await connection();
  const d = getDb();
  const paper = d.prepare("SELECT * FROM mock_papers WHERE id = ?").get(id) as unknown as MockPaper | undefined;
  if (!paper || (!forTutor && paper.status !== "published")) return null;
  const questions = d
    .prepare(
      `SELECT q.*, t.title AS topic_title FROM mock_paper_questions m
       JOIN questions q ON q.id = m.question_id JOIN topics t ON t.id = q.topic_id
       WHERE m.paper_id = ? ORDER BY m.position`,
    )
    .all(id) as unknown as (Question & { topic_title: string })[];
  return { paper, questions };
}

/** Every question in a course, for the tutor to pick from when building a paper. */
export async function listAllQuestions(courseId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT q.*, t.title AS topic_title FROM questions q JOIN topics t ON t.id = q.topic_id
       WHERE t.course_id = ?
       ORDER BY t.id, CASE q.level WHEN 'exam' THEN 1 WHEN 'scenario' THEN 2 ELSE 3 END, q.id`,
    )
    .all(courseId) as unknown as (Question & { topic_title: string })[];
}

export async function getAttempt(id: number, userId: number): Promise<MockAttempt | null> {
  await connection();
  const a = getDb().prepare("SELECT * FROM mock_attempts WHERE id = ? AND user_id = ?").get(id, userId) as unknown as
    | MockAttempt
    | undefined;
  return a ?? null;
}

export async function listAttempts(userId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT a.*, p.title FROM mock_attempts a JOIN mock_papers p ON p.id = a.paper_id
       WHERE a.user_id = ? ORDER BY a.id DESC`,
    )
    .all(userId) as unknown as (MockAttempt & { title: string })[];
}

// ---------- Progress ----------

/** Only tutor-released results count: AI marking the tutor hasn't approved is never shown to students. */
export async function studentProgress(userId: number, courseIds: number[]) {
  await connection();
  return getDb()
    .prepare(
      `SELECT t.id AS topic_id, t.title, t.course_id,
              COUNT(s.id) AS answered,
              SUM(CASE WHEN s.status = 'released' THEN 1 ELSE 0 END) AS released,
              AVG(CASE WHEN s.status = 'released' THEN s.final_mark END) AS avg_mark,
              MAX(s.created_at) AS last_answer
       FROM topics t
       LEFT JOIN questions q ON q.topic_id = t.id
       LEFT JOIN submissions s ON s.question_id = q.id AND s.user_id = ?
       WHERE t.status = 'published' AND t.course_id IN ${idList(courseIds)}
       GROUP BY t.id ORDER BY t.course_id, t.id`,
    )
    .all(userId) as { topic_id: number; title: string; course_id: number; answered: number; released: number; avg_mark: number | null; last_answer: string | null }[];
}

export async function tutorStudentOverview(courseIds: number[]) {
  await connection();
  const ids = idList(courseIds);
  return getDb()
    .prepare(
      `SELECT u.id, u.name, u.email, u.created_at,
              (SELECT GROUP_CONCAT(c.title, '; ') FROM enrolments e JOIN courses c ON c.id = e.course_id
                 WHERE e.user_id = u.id AND e.course_id IN ${ids}) AS courses,
              COUNT(s.id) AS answered,
              SUM(CASE WHEN s.status = 'released' THEN 1 ELSE 0 END) AS released,
              AVG(CASE WHEN s.status = 'released' THEN s.final_mark END) AS avg_mark,
              MAX(s.created_at) AS last_answer,
              (SELECT COUNT(*) FROM mock_attempts a JOIN mock_papers p ON p.id = a.paper_id
                 WHERE a.user_id = u.id AND a.submitted_at IS NOT NULL AND p.course_id IN ${ids}) AS mocks_done,
              EXISTS (SELECT 1 FROM password_resets r WHERE r.user_id = u.id AND r.token_hash IS NULL AND r.used_at IS NULL) AS reset_requested
       FROM users u
       LEFT JOIN submissions s ON s.user_id = u.id
         AND s.question_id IN (SELECT q.id FROM questions q JOIN topics t ON t.id = q.topic_id WHERE t.course_id IN ${ids})
       WHERE u.role = 'student' AND u.id IN (SELECT user_id FROM enrolments WHERE course_id IN ${ids})
       GROUP BY u.id ORDER BY u.name`,
    )
    .all() as { courses: string | null; id: number; name: string; email: string; created_at: string; answered: number; released: number; avg_mark: number | null; last_answer: string | null; mocks_done: number; reset_requested: number }[];
}

export async function listAttemptSubmissions(attemptId: number, userId: number): Promise<SubmissionRow[]> {
  await connection();
  return getDb()
    .prepare(`${SUBMISSION_SELECT} WHERE s.mock_attempt_id = ? AND s.user_id = ? ORDER BY s.id`)
    .all(attemptId, userId) as unknown as SubmissionRow[];
}

/** Estimated Claude API spend for the current calendar month (UTC), in USD. */
export async function aiSpendThisMonth() {
  await connection();
  return getDb()
    .prepare(
      `SELECT COUNT(*) AS calls, COALESCE(SUM(est_cost_usd), 0) AS usd FROM ai_usage
       WHERE created_at >= strftime('%Y-%m-01 00:00:00', 'now')`,
    )
    .get() as { calls: number; usd: number };
}

// ---------- Fees (recorded by hand until the payment portal exists) ----------

export type InstalmentRow = {
  id: number;
  enrolment_id: number;
  number: number;
  due_on: string;
  amount_cents: number;
  status: "due" | "paid" | "overdue" | "waived";
  paid_at: string | null;
  provider_ref: string | null;
  overdue: number; // computed: due and past its date
};

const INSTALMENT_SELECT = `SELECT i.*, (i.status = 'due' AND i.due_on < date('now')) AS overdue FROM instalments i`;

export async function getCourse(id: number): Promise<CourseRow | null> {
  await connection();
  return (getDb().prepare("SELECT * FROM courses WHERE id = ?").get(id) as unknown as CourseRow | undefined) ?? null;
}

export async function feesOverview(courseId: number) {
  await connection();
  const d = getDb();
  const students = d
    .prepare(
      `SELECT e.id AS enrolment_id, e.status, e.fee_total_cents, e.instalment_count, u.id AS user_id, u.name, u.email
       FROM enrolments e JOIN users u ON u.id = e.user_id WHERE e.course_id = ? ORDER BY u.name`,
    )
    .all(courseId) as { enrolment_id: number; status: string; fee_total_cents: number | null; instalment_count: number | null; user_id: number; name: string; email: string }[];
  const instalments = d
    .prepare(`${INSTALMENT_SELECT} WHERE i.enrolment_id IN (SELECT id FROM enrolments WHERE course_id = ?) ORDER BY i.enrolment_id, i.number`)
    .all(courseId) as unknown as InstalmentRow[];
  return students.map((s) => ({ ...s, instalments: instalments.filter((i) => i.enrolment_id === s.enrolment_id) }));
}

/** A student's fee schedule for each course they are enrolled in. */
export async function studentFees(userId: number) {
  await connection();
  const d = getDb();
  const enrolments = d
    .prepare(
      `SELECT e.id, e.fee_total_cents, e.instalment_count, c.title AS course_title, c.currency
       FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = ? ORDER BY e.id`,
    )
    .all(userId) as { id: number; fee_total_cents: number | null; instalment_count: number | null; course_title: string; currency: string }[];
  return enrolments.map((e) => ({
    ...e,
    instalments: d.prepare(`${INSTALMENT_SELECT} WHERE i.enrolment_id = ? ORDER BY i.number`).all(e.id) as unknown as InstalmentRow[],
  }));
}

// ---------- Owner ----------

/** One row per course: who teaches it, how many candidates, activity and money. */
export async function ownerCourseOverview() {
  await connection();
  return getDb()
    .prepare(
      `SELECT c.*, u.name AS tutor_name,
         (SELECT COUNT(*) FROM enrolments e WHERE e.course_id = c.id AND e.status = 'active') AS learners,
         (SELECT COUNT(*) FROM topics t WHERE t.course_id = c.id AND t.status = 'published') AS topics_published,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE t.course_id = c.id AND s.created_at >= datetime('now', '-30 days')) AS answers_30d,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE t.course_id = c.id AND s.status != 'released') AS waiting,
         (SELECT AVG(s.tutor_seconds) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE t.course_id = c.id AND s.status = 'released') AS avg_review_seconds,
         (SELECT COALESCE(SUM(i.amount_cents), 0) FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id
            WHERE e.course_id = c.id AND i.status = 'paid') AS received_cents,
         (SELECT COALESCE(SUM(i.amount_cents), 0) FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id
            WHERE e.course_id = c.id AND i.status = 'due' AND i.due_on < date('now')) AS overdue_cents,
         (SELECT COALESCE(SUM(i.amount_cents), 0) FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id
            WHERE e.course_id = c.id AND i.status = 'due') AS outstanding_cents,
         (SELECT COALESCE(SUM(a.est_cost_usd), 0) FROM ai_usage a
            WHERE a.course_id = c.id AND a.created_at >= strftime('%Y-%m-01 00:00:00', 'now')) AS ai_usd_month
       FROM courses c LEFT JOIN users u ON u.id = c.tutor_id
       ORDER BY c.status, c.id`,
    )
    .all() as unknown as (CourseRow & {
    tutor_name: string | null;
    learners: number;
    topics_published: number;
    answers_30d: number;
    waiting: number;
    avg_review_seconds: number | null;
    received_cents: number;
    overdue_cents: number;
    outstanding_cents: number;
    ai_usd_month: number;
  })[];
}

export async function listPeople() {
  await connection();
  return getDb()
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.created_at,
         (SELECT GROUP_CONCAT(c.title, '; ') FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = u.id) AS enrolled_in,
         (SELECT GROUP_CONCAT(c.title, '; ') FROM courses c WHERE c.tutor_id = u.id) AS teaches
       FROM users u ORDER BY CASE u.role WHEN 'owner' THEN 1 WHEN 'tutor' THEN 2 ELSE 3 END, u.name`,
    )
    .all() as { id: number; name: string; email: string; role: "student" | "tutor" | "owner"; created_at: string; enrolled_in: string | null; teaches: string | null }[];
}

export async function listTutors() {
  await connection();
  return getDb().prepare("SELECT id, name, email FROM users WHERE role IN ('tutor','owner') ORDER BY name").all() as { id: number; name: string; email: string }[];
}

export async function aiSpendByModel() {
  await connection();
  return getDb()
    .prepare(
      `SELECT task, model, COUNT(*) AS calls, COALESCE(SUM(est_cost_usd), 0) AS usd FROM ai_usage
       WHERE created_at >= strftime('%Y-%m-01 00:00:00', 'now') GROUP BY task, model ORDER BY usd DESC`,
    )
    .all() as { task: string; model: string; calls: number; usd: number }[];
}
