import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { FEATURES_ON } from "@/content/features";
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
  exam_on: string | null;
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
  // With recordings switched off, their transcripts are no longer used either.
  const transcripts = FEATURES_ON.recordings ? t.recordings.filter((r) => r.include_in_ai && r.transcript.trim()) : [];
  return { ...t, transcripts };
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
  kind: "notes" | "past_paper" | "syllabus";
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
       WHERE (course_id IN ${idList(courseIds)} OR course_id IS NULL) AND kind != 'section' ORDER BY id DESC LIMIT 20`,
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
  receipt_no: string | null;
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

/** Photo transcriptions for a topic that the tutor has not added or discarded yet. */
export async function listSectionImports(topicId: number) {
  await connection();
  const rows = getDb()
    .prepare("SELECT id, filename, status, error, result, created_at FROM imports WHERE kind = 'section' AND topic_id = ? AND resolved_at IS NULL ORDER BY id")
    .all(topicId) as { id: number; filename: string; status: "processing" | "ready" | "failed"; error: string | null; result: string | null; created_at: string }[];
  return rows.map((r) => ({ ...r, section: r.result ? (JSON.parse(r.result) as { title: string; body: string }) : null }));
}

// ---------- Classrooms ----------

export type ClassroomRow = {
  id: number;
  course_id: number;
  course_title: string;
  course_type: string;
  name: string;
  schedule: string;
  meeting_url: string | null;
  signup_code: string | null;
  status: "active" | "archived";
  members: number;
  answers_30d: number;
  avg_mark: number | null;
  waiting: number;
};

const CLASSROOM_SELECT = `
  SELECT r.*, c.title AS course_title, c.course_type,
    (SELECT COUNT(*) FROM classroom_members m WHERE m.classroom_id = r.id) AS members,
    (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
       WHERE t.course_id = r.course_id AND s.user_id IN (SELECT user_id FROM classroom_members WHERE classroom_id = r.id)
         AND s.created_at >= datetime('now', '-30 days')) AS answers_30d,
    (SELECT AVG(s.final_mark) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
       WHERE t.course_id = r.course_id AND s.user_id IN (SELECT user_id FROM classroom_members WHERE classroom_id = r.id)
         AND s.status = 'released') AS avg_mark,
    (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
       WHERE t.course_id = r.course_id AND s.user_id IN (SELECT user_id FROM classroom_members WHERE classroom_id = r.id)
         AND s.status != 'released') AS waiting
  FROM classrooms r JOIN courses c ON c.id = r.course_id`;

export async function listClassrooms(courseIds: number[]): Promise<ClassroomRow[]> {
  await connection();
  return getDb()
    .prepare(`${CLASSROOM_SELECT} WHERE r.course_id IN ${idList(courseIds)} ORDER BY r.status, r.course_id, r.name`)
    .all() as unknown as ClassroomRow[];
}

export async function getClassroom(id: number): Promise<ClassroomRow | null> {
  await connection();
  return (getDb().prepare(`${CLASSROOM_SELECT} WHERE r.id = ?`).get(id) as unknown as ClassroomRow | undefined) ?? null;
}

/** Students enrolled in the classroom's course, with their classroom in that course (if any) and progress. */
export async function classroomRoster(classroomId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT u.id, u.name, u.email,
         (SELECT r2.id FROM classroom_members m2 JOIN classrooms r2 ON r2.id = m2.classroom_id WHERE m2.user_id = u.id AND r2.course_id = r.course_id) AS classroom_id,
         (SELECT r2.name FROM classroom_members m2 JOIN classrooms r2 ON r2.id = m2.classroom_id WHERE m2.user_id = u.id AND r2.course_id = r.course_id) AS classroom_name,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE s.user_id = u.id AND t.course_id = r.course_id) AS answered,
         (SELECT AVG(s.final_mark) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE s.user_id = u.id AND t.course_id = r.course_id AND s.status = 'released') AS avg_mark,
         (SELECT MAX(s.created_at) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE s.user_id = u.id AND t.course_id = r.course_id) AS last_answer
       FROM classrooms r
       JOIN enrolments e ON e.course_id = r.course_id AND e.status = 'active'
       JOIN users u ON u.id = e.user_id AND u.role = 'student'
       WHERE r.id = ? ORDER BY u.name`,
    )
    .all(classroomId) as { id: number; name: string; email: string; classroom_id: number | null; classroom_name: string | null; answered: number; avg_mark: number | null; last_answer: string | null }[];
}

/** The classrooms a student is in, for their home page. */
export async function studentClassrooms(userId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT r.id, r.course_id, r.name, r.schedule, r.meeting_url FROM classroom_members m
       JOIN classrooms r ON r.id = m.classroom_id WHERE m.user_id = ? AND r.status = 'active'`,
    )
    .all(userId) as { id: number; course_id: number; name: string; schedule: string; meeting_url: string | null }[];
}

// ---------- Materials ----------

export type MaterialRow = {
  id: number;
  course_id: number;
  course_title: string;
  classroom_id: number | null;
  classroom_name: string | null;
  topic_id: number | null;
  topic_title: string | null;
  title: string;
  description: string;
  filename: string;
  mime: string;
  size_bytes: number;
  access: "view" | "download";
  status: "draft" | "published";
  created_at: string;
};

const MATERIAL_SELECT = `
  SELECT m.id, m.course_id, c.title AS course_title, m.classroom_id, r.name AS classroom_name, m.topic_id, t.title AS topic_title,
         m.title, m.description, m.filename, m.mime, m.size_bytes, m.access, m.status, m.created_at
  FROM materials m JOIN courses c ON c.id = m.course_id
  LEFT JOIN classrooms r ON r.id = m.classroom_id LEFT JOIN topics t ON t.id = m.topic_id`;

export async function listMaterialsForTutor(courseIds: number[]): Promise<MaterialRow[]> {
  await connection();
  return getDb().prepare(`${MATERIAL_SELECT} WHERE m.course_id IN ${idList(courseIds)} ORDER BY m.id DESC`).all() as unknown as MaterialRow[];
}

/** Published materials a student may open: their courses, whole-course or their classroom. */
export async function listMaterialsForStudent(userId: number, opts: { topicId?: number } = {}): Promise<MaterialRow[]> {
  await connection();
  return getDb()
    .prepare(
      `${MATERIAL_SELECT}
       JOIN enrolments e ON e.course_id = m.course_id AND e.user_id = ? AND e.status = 'active'
       WHERE m.status = 'published'
         AND (m.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members cm WHERE cm.classroom_id = m.classroom_id AND cm.user_id = ?))
         ${opts.topicId ? "AND m.topic_id = ?" : ""}
       ORDER BY m.course_id, m.id DESC`,
    )
    .all(...(opts.topicId ? [userId, userId, opts.topicId] : [userId, userId])) as unknown as MaterialRow[];
}

export async function getMaterial(id: number): Promise<(MaterialRow & { stored_path: string }) | null> {
  await connection();
  return (
    (getDb()
      .prepare(`${MATERIAL_SELECT.replace("m.created_at", "m.created_at, m.stored_path")} WHERE m.id = ?`)
      .get(id) as unknown as (MaterialRow & { stored_path: string }) | undefined) ?? null
  );
}

// ---------- Owner performance ----------

/** Platform-wide numbers for the owner dashboard. */
export async function ownerPerformance() {
  await connection();
  const d = getDb();
  const kpis = d
    .prepare(
      `SELECT
         (SELECT COUNT(DISTINCT s.user_id) FROM submissions s WHERE s.created_at >= datetime('now', '-7 days')) AS active_7d,
         (SELECT COUNT(*) FROM submissions s WHERE s.created_at >= datetime('now', '-30 days')) AS answers_30d,
         (SELECT COUNT(*) FROM submissions s WHERE s.status = 'released' AND s.released_at >= datetime('now', '-30 days')) AS released_30d,
         (SELECT AVG(s.final_mark) FROM submissions s WHERE s.status = 'released' AND s.final_mark IS NOT NULL) AS avg_mark,
         (SELECT AVG(CASE WHEN s.final_mark >= 50 THEN 100.0 ELSE 0 END) FROM submissions s WHERE s.status = 'released' AND s.final_mark IS NOT NULL) AS pass_rate,
         (SELECT AVG((julianday(s.released_at) - julianday(s.created_at)) * 24) FROM submissions s
            WHERE s.status = 'released' AND s.released_at >= datetime('now', '-30 days')) AS turnaround_hours,
         (SELECT COUNT(*) FROM mock_attempts a WHERE a.submitted_at >= datetime('now', '-30 days')) AS mocks_30d,
         (SELECT COUNT(*) FROM materials WHERE status = 'published') AS materials`,
    )
    .get() as {
    active_7d: number;
    answers_30d: number;
    released_30d: number;
    avg_mark: number | null;
    pass_rate: number | null;
    turnaround_hours: number | null;
    mocks_30d: number;
    materials: number;
  };
  // Answers per week for the last 8 weeks (week 0 = this week), for a small trend chart.
  const weekly = d
    .prepare(
      `SELECT CAST((julianday('now') - julianday(created_at)) / 7 AS INTEGER) AS weeks_ago, COUNT(*) AS n
       FROM submissions WHERE created_at >= datetime('now', '-56 days') GROUP BY weeks_ago`,
    )
    .all() as { weeks_ago: number; n: number }[];
  const trend = Array.from({ length: 8 }, (_, i) => weekly.find((w) => w.weeks_ago === 7 - i)?.n ?? 0);
  const tutors = d
    .prepare(
      `SELECT u.id, u.name,
         (SELECT COUNT(*) FROM courses c WHERE c.tutor_id = u.id AND c.status = 'active') AS courses,
         (SELECT COUNT(DISTINCT e.user_id) FROM enrolments e JOIN courses c ON c.id = e.course_id
            WHERE c.tutor_id = u.id AND e.status = 'active') AS learners,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id JOIN courses c ON c.id = t.course_id
            WHERE c.tutor_id = u.id AND s.status = 'released' AND s.released_at >= datetime('now', '-30 days')) AS released_30d,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id JOIN courses c ON c.id = t.course_id
            WHERE c.tutor_id = u.id AND s.status != 'released') AS waiting,
         (SELECT AVG((julianday(s.released_at) - julianday(s.created_at)) * 24) FROM submissions s JOIN questions q ON q.id = s.question_id
            JOIN topics t ON t.id = q.topic_id JOIN courses c ON c.id = t.course_id
            WHERE c.tutor_id = u.id AND s.status = 'released' AND s.released_at >= datetime('now', '-30 days')) AS turnaround_hours,
         (SELECT AVG(s.tutor_seconds) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id JOIN courses c ON c.id = t.course_id
            WHERE c.tutor_id = u.id AND s.status = 'released') AS avg_review_seconds,
         (SELECT AVG(s.final_mark) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id JOIN courses c ON c.id = t.course_id
            WHERE c.tutor_id = u.id AND s.status = 'released') AS avg_mark
       FROM users u WHERE u.role IN ('tutor','owner') AND EXISTS (SELECT 1 FROM courses c WHERE c.tutor_id = u.id)
       ORDER BY u.name`,
    )
    .all() as { id: number; name: string; courses: number; learners: number; released_30d: number; waiting: number; turnaround_hours: number | null; avg_review_seconds: number | null; avg_mark: number | null }[];
  // Learners who have gone quiet: enrolled, but no answer in 14 days (or never).
  const quiet = d
    .prepare(
      `SELECT u.id, u.name, c.title AS course_title,
         (SELECT MAX(s.created_at) FROM submissions s WHERE s.user_id = u.id) AS last_answer
       FROM enrolments e JOIN users u ON u.id = e.user_id JOIN courses c ON c.id = e.course_id
       WHERE e.status = 'active' AND c.status = 'active' AND u.role = 'student'
         AND NOT EXISTS (SELECT 1 FROM submissions s WHERE s.user_id = u.id AND s.created_at >= datetime('now', '-14 days'))
       ORDER BY last_answer IS NOT NULL, last_answer LIMIT 15`,
    )
    .all() as { id: number; name: string; course_title: string; last_answer: string | null }[];
  return { kpis, trend, tutors, quiet };
}

// ---------- Live classes and attendance ----------

export type SessionRow = {
  id: number;
  classroom_id: number;
  starts_at: string;
  duration_minutes: number;
  title: string;
  cancelled: number;
  marked: number;
  present: number;
};

const SESSION_SELECT = `SELECT s.*,
  (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id) AS marked,
  (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id AND a.status IN ('present','late')) AS present
  FROM class_sessions s`;

export async function listSessions(classroomId: number): Promise<SessionRow[]> {
  await connection();
  return getDb().prepare(`${SESSION_SELECT} WHERE s.classroom_id = ? ORDER BY s.starts_at`).all(classroomId) as unknown as SessionRow[];
}

export async function getSession(id: number) {
  await connection();
  return (getDb()
    .prepare(
      `SELECT s.*, r.name AS classroom_name, r.course_id, r.meeting_url, c.title AS course_title, c.course_type
       FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id JOIN courses c ON c.id = r.course_id WHERE s.id = ?`,
    )
    .get(id) as unknown as
    | (Omit<SessionRow, "marked" | "present"> & { classroom_name: string; course_id: number; meeting_url: string | null; course_title: string; course_type: string })
    | undefined) ?? null;
}

/** Everyone in the classroom, with their mark for this session (if any). */
export async function sessionRegister(sessionId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT u.id, u.name, u.email, a.status, a.source FROM class_sessions s
       JOIN classroom_members m ON m.classroom_id = s.classroom_id
       JOIN users u ON u.id = m.user_id
       LEFT JOIN attendance a ON a.session_id = s.id AND a.user_id = u.id
       WHERE s.id = ? ORDER BY u.name`,
    )
    .all(sessionId) as { id: number; name: string; email: string; status: string | null; source: string | null }[];
}

/** Per learner in a classroom: sessions marked and attended (present or late). */
export async function attendanceSummary(classroomId: number) {
  await connection();
  const rows = getDb()
    .prepare(
      `SELECT a.user_id, COUNT(*) AS marked, SUM(a.status IN ('present','late')) AS attended
       FROM attendance a JOIN class_sessions s ON s.id = a.session_id
       WHERE s.classroom_id = ? AND s.cancelled = 0 GROUP BY a.user_id`,
    )
    .all(classroomId) as { user_id: number; marked: number; attended: number }[];
  return new Map(rows.map((r) => [r.user_id, r]));
}

/** A student's classes: upcoming ones with the join link, and past ones with their attendance. */
export async function studentSessions(userId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT s.id, s.starts_at, s.duration_minutes, s.title, s.cancelled, r.id AS classroom_id, r.name AS classroom_name, r.course_id, r.meeting_url,
         a.status AS attendance
       FROM classroom_members m
       JOIN classrooms r ON r.id = m.classroom_id AND r.status = 'active'
       JOIN enrolments e ON e.user_id = m.user_id AND e.course_id = r.course_id AND e.status = 'active'
       JOIN class_sessions s ON s.classroom_id = r.id
       LEFT JOIN attendance a ON a.session_id = s.id AND a.user_id = m.user_id
       WHERE m.user_id = ? AND s.starts_at >= datetime('now', '-120 days') AND s.starts_at <= datetime('now', '+60 days')
       ORDER BY s.starts_at`,
    )
    .all(userId) as {
    id: number; starts_at: string; duration_minutes: number; title: string; cancelled: number; classroom_id: number; classroom_name: string;
    course_id: number; meeting_url: string | null; attendance: string | null;
  }[];
}

// ---------- Quick quizzes ----------

export type QuizRow = {
  id: number;
  course_id: number;
  topic_id: number | null;
  title: string;
  description: string;
  status: "draft" | "published";
  course_title: string;
  topic_title: string | null;
  question_count: number;
  attempts: number;
  best_score: number | null; // for a student: their best; for staff: null
  best_total: number | null;
};

export async function listQuizzes({ courseIds, forTutor, userId }: { courseIds: number[]; forTutor: boolean; userId?: number }): Promise<QuizRow[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT z.*, c.title AS course_title, t.title AS topic_title,
         (SELECT COUNT(*) FROM quiz_questions q WHERE q.quiz_id = z.id) AS question_count,
         (SELECT COUNT(*) FROM quiz_attempts a WHERE a.quiz_id = z.id ${forTutor ? "" : "AND a.user_id = :uid"}) AS attempts,
         ${forTutor ? "NULL" : "(SELECT MAX(a.score) FROM quiz_attempts a WHERE a.quiz_id = z.id AND a.user_id = :uid)"} AS best_score,
         (SELECT COUNT(*) FROM quiz_questions q WHERE q.quiz_id = z.id) AS best_total
       FROM quizzes z JOIN courses c ON c.id = z.course_id LEFT JOIN topics t ON t.id = z.topic_id
       WHERE z.course_id IN ${idList(courseIds)} ${forTutor ? "" : "AND z.status = 'published'"}
       ORDER BY z.course_id, z.created_at DESC`,
    )
    .all(forTutor ? {} : { uid: userId ?? 0 }) as unknown as QuizRow[];
}

export type QuizQuestion = { id: number; position: number; prompt: string; options: string[]; correct: number; explanation: string };

export async function getQuiz(id: number, { forTutor }: { forTutor: boolean }) {
  await connection();
  const d = getDb();
  const quiz = d
    .prepare(`SELECT z.*, c.title AS course_title, c.course_type FROM quizzes z JOIN courses c ON c.id = z.course_id WHERE z.id = ? ${forTutor ? "" : "AND z.status = 'published'"}`)
    .get(id) as unknown as (Omit<QuizRow, "course_title" | "topic_title" | "question_count" | "attempts" | "best_score" | "best_total"> & { course_title: string; course_type: string }) | undefined;
  if (!quiz) return null;
  const questions = (d.prepare("SELECT * FROM quiz_questions WHERE quiz_id = ? ORDER BY position, id").all(id) as (Omit<QuizQuestion, "options"> & { options: string })[]).map(
    (q) => ({ ...q, options: JSON.parse(q.options) as string[] }),
  );
  return { ...quiz, questions };
}

export async function getQuizAttempt(id: number, userId: number) {
  await connection();
  const a = getDb().prepare("SELECT * FROM quiz_attempts WHERE id = ? AND user_id = ?").get(id, userId) as
    | { id: number; quiz_id: number; answers: string; score: number; total: number; created_at: string }
    | undefined;
  return a ? { ...a, answers: JSON.parse(a.answers) as Record<string, number> } : null;
}

/** Each learner's attempts at a quiz, and how many got each question right (first attempts). */
export async function quizResults(quizId: number) {
  await connection();
  const d = getDb();
  const attempts = d
    .prepare(
      `SELECT a.id, a.user_id, a.score, a.total, a.answers, a.created_at, u.name FROM quiz_attempts a JOIN users u ON u.id = a.user_id
       WHERE a.quiz_id = ? ORDER BY u.name, a.created_at`,
    )
    .all(quizId) as { id: number; user_id: number; score: number; total: number; answers: string; created_at: string; name: string }[];
  const byUser = new Map<number, { name: string; tries: number; first: number; best: number; total: number; last: string; firstAnswers: Record<string, number> }>();
  for (const a of attempts) {
    const u = byUser.get(a.user_id);
    if (!u) byUser.set(a.user_id, { name: a.name, tries: 1, first: a.score, best: a.score, total: a.total, last: a.created_at, firstAnswers: JSON.parse(a.answers) });
    else Object.assign(u, { tries: u.tries + 1, best: Math.max(u.best, a.score), last: a.created_at });
  }
  return [...byUser.values()];
}

// ---------- Class noticeboard ----------

export type BoardPost = {
  id: number;
  course_id: number;
  classroom_id: number | null;
  classroom_name: string | null;
  user_id: number;
  author: string;
  author_role: string;
  parent_id: number | null;
  kind: "question" | "notice" | "reply";
  body: string;
  pinned: number;
  created_at: string;
};

/**
 * Posts on a course's noticeboard, newest first, pinned on top, each with its replies.
 * For a student, only posts for the whole course or their own classroom.
 */
export async function listBoard(courseId: number, opts: { studentId?: number } = {}) {
  await connection();
  const visible = opts.studentId
    ? "AND (p.classroom_id IS NULL OR p.classroom_id IN (SELECT classroom_id FROM classroom_members WHERE user_id = :sid))"
    : "";
  const rows = getDb()
    .prepare(
      `SELECT p.*, u.name AS author, u.role AS author_role, r.name AS classroom_name
       FROM board_posts p JOIN users u ON u.id = p.user_id LEFT JOIN classrooms r ON r.id = p.classroom_id
       WHERE p.course_id = :cid ${visible} ORDER BY p.created_at DESC LIMIT 400`,
    )
    .all(opts.studentId ? { cid: courseId, sid: opts.studentId } : { cid: courseId }) as unknown as BoardPost[];
  const top = rows.filter((p) => !p.parent_id).sort((a, b) => b.pinned - a.pinned);
  return top.map((p) => ({
    ...p,
    replies: rows.filter((r) => r.parent_id === p.id).sort((a, b) => a.created_at.localeCompare(b.created_at)),
  }));
}

/** Learner questions on the course board with no reply from staff yet. */
export async function unansweredBoardQuestions(courseIds: number[]) {
  await connection();
  return (getDb()
    .prepare(
      `SELECT COUNT(*) AS n FROM board_posts p WHERE p.kind = 'question' AND p.course_id IN ${idList(courseIds)}
       AND NOT EXISTS (SELECT 1 FROM board_posts r JOIN users u ON u.id = r.user_id WHERE r.parent_id = p.id AND u.role IN ('tutor','owner'))`,
    )
    .get() as { n: number }).n;
}

// ---------- Study plan ----------

export async function studyPlanData(userId: number, courseIds: number[]) {
  await connection();
  const d = getDb();
  const plans = d.prepare(`SELECT * FROM study_plans WHERE user_id = ? AND course_id IN ${idList(courseIds)}`).all(userId) as {
    course_id: number; exam_on: string; revision_weeks: number;
  }[];
  const topics = d
    .prepare(
      `SELECT t.id, t.course_id, t.title, t.course AS subject, sd.done_at,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id WHERE q.topic_id = t.id AND s.user_id = :uid) AS answered,
         (SELECT COUNT(*) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :uid) AS quizzes
       FROM topics t LEFT JOIN study_done sd ON sd.topic_id = t.id AND sd.user_id = :uid
       WHERE t.status = 'published' AND t.course_id IN ${idList(courseIds)} ORDER BY t.course_id, t.id`,
    )
    .all({ uid: userId }) as { id: number; course_id: number; title: string; subject: string; done_at: string | null; answered: number; quizzes: number }[];
  return { plans: new Map(plans.map((p) => [p.course_id, p])), topics };
}

// ---------- Notifications and receipts ----------

export type NotificationRow = { id: number; kind: string; title: string; body: string; url: string | null; created_at: string; read_at: string | null };

export async function listNotifications(userId: number): Promise<NotificationRow[]> {
  await connection();
  return getDb()
    .prepare("SELECT id, kind, title, body, url, created_at, read_at FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 100")
    .all(userId) as unknown as NotificationRow[];
}

export async function unreadCount(userId: number): Promise<number> {
  await connection();
  return (getDb().prepare("SELECT COUNT(*) AS n FROM notifications WHERE user_id = ? AND read_at IS NULL").get(userId) as { n: number }).n;
}

export async function getReceipt(instalmentId: number) {
  await connection();
  return (getDb()
    .prepare(
      `SELECT i.id, i.number, i.due_on, i.amount_cents, i.status, i.paid_at, i.provider, i.provider_ref, i.receipt_no,
         e.user_id, e.instalment_count, u.name AS learner, u.email, c.id AS course_id, c.title AS course_title, c.currency
       FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id JOIN users u ON u.id = e.user_id JOIN courses c ON c.id = e.course_id
       WHERE i.id = ?`,
    )
    .get(instalmentId) as unknown as
    | { id: number; number: number; due_on: string; amount_cents: number; status: string; paid_at: string | null; provider: string | null;
        provider_ref: string | null; receipt_no: string | null; user_id: number; instalment_count: number | null; learner: string; email: string;
        course_id: number; course_title: string; currency: string }
    | undefined) ?? null;
}

export async function userSettings(userId: number) {
  await connection();
  return getDb().prepare("SELECT phone, notify_email, notify_whatsapp FROM users WHERE id = ?").get(userId) as {
    phone: string | null; notify_email: number; notify_whatsapp: number;
  };
}

/** Tutor home: the next few scheduled classes across the tutor's courses. */
export async function tutorUpcomingSessions(courseIds: number[], limit = 5) {
  await connection();
  const rows = getDb()
    .prepare(
      `SELECT s.id, s.starts_at, s.duration_minutes, s.title, r.id AS classroom_id, r.name AS classroom_name, c.title AS course_title
       FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id AND r.status = 'active' JOIN courses c ON c.id = r.course_id
       WHERE r.course_id IN ${idList(courseIds)} AND s.cancelled = 0
       ORDER BY s.starts_at`,
    )
    .all() as { id: number; starts_at: string; duration_minutes: number; title: string; classroom_id: number; classroom_name: string; course_title: string }[];
  const now = Date.now();
  return rows.filter((s) => Date.parse(s.starts_at) + s.duration_minutes * 60_000 >= now).slice(0, limit);
}
