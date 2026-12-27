import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { syncChildLessons, syncSyllabusCourses } from "./homeschool";
import { FEATURES_ON } from "@/content/features";
import { localToday } from "./time";
import { addDays, HOMEWORK_DONE_SQL, KNOWN_BOX, masteryLevel, mondayOf, streakFrom } from "./learning";
import type { HomeworkKind, MasteryLevel } from "@/content/learning";
import type { Authority, MockAttempt, MockPaper, Question, Recording, Submission, Subtopic, Topic } from "./types";
import { familyOwner } from "./household";
import { lessonTime, type LessonTime } from "@/content/homeschool/timing";

// node:sqlite is synchronous, so wait for a request before querying
// (otherwise Next.js would run these queries at build time).
// `forTutor: false` means student visibility: published topics, approved questions only.

/** SQL list for course ids (integers from the database, so safe to inline). */
export function idList(ids: number[]): string {
  return `(${ids.filter(Number.isInteger).join(",") || "NULL"})`;
}

export async function listTopics({ forTutor, courseIds }: { forTutor: boolean; courseIds: number[] }): Promise<(Topic & { course_title: string; course_type: string })[]> {
  await connection();
  syncSyllabusCourses();
  return getDb()
    .prepare(
      `SELECT t.*, c.title AS course_title, c.course_type FROM topics t JOIN courses c ON c.id = t.course_id
       WHERE t.course_id IN ${idList(courseIds)} ${forTutor ? "" : "AND t.status = 'published'"} ORDER BY t.course_id, t.position IS NULL, t.position, t.id`,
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
  /** Set when the course follows a ready-made syllabus. */
  grade?: number | null;
  subject?: string | null;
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
       GROUP BY t.id ORDER BY t.course_id, t.position IS NULL, t.position, t.id`,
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

/** When an account was created (UTC), for a parent's free year. */
export async function joinedAt(userId: number): Promise<string> {
  await connection();
  return (getDb().prepare("SELECT created_at FROM users WHERE id = ?").get(userId) as { created_at: string }).created_at;
}

export async function listPeople() {
  await connection();
  return getDb()
    .prepare(
      `SELECT u.id, u.name, u.email, u.role, u.created_at,
         (SELECT GROUP_CONCAT(c.title, '; ') FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = u.id) AS enrolled_in,
         (SELECT GROUP_CONCAT(c.title, '; ') FROM courses c WHERE c.tutor_id = u.id) AS teaches,
         (SELECT GROUP_CONCAT(k.name, '; ') FROM family_links f JOIN users k ON k.id = f.student_id WHERE f.parent_id = u.id) AS children,
         EXISTS (SELECT 1 FROM password_resets r WHERE r.user_id = u.id AND r.token_hash IS NULL AND r.used_at IS NULL) AS reset_requested
       FROM users u ORDER BY CASE u.role WHEN 'owner' THEN 1 WHEN 'tutor' THEN 2 WHEN 'student' THEN 3 ELSE 4 END, u.name`,
    )
    .all() as { id: number; name: string; email: string; role: "student" | "tutor" | "owner" | "parent"; created_at: string; enrolled_in: string | null; teaches: string | null; children: string | null; reset_requested: number }[];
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
    | (Omit<SessionRow, "marked" | "present"> & { recap: string | null; classroom_name: string; course_id: number; meeting_url: string | null; course_title: string; course_type: string })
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
      `SELECT s.id, s.starts_at, s.duration_minutes, s.title, s.cancelled, s.recap, r.id AS classroom_id, r.name AS classroom_name, r.course_id, r.meeting_url,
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
    course_id: number; meeting_url: string | null; attendance: string | null; recap: string | null;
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
       WHERE t.status = 'published' AND t.course_id IN ${idList(courseIds)} ORDER BY t.course_id, t.position IS NULL, t.position, t.id`,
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

// ---------- Study streak and weekly goal (Duolingo style) ----------

export async function studyStreak(userId: number) {
  await connection();
  const d = getDb();
  const today = localToday();
  const days = (d.prepare("SELECT day FROM study_days WHERE user_id = ? AND day >= ? ORDER BY day").all(userId, addDays(today, -400)) as { day: string }[]).map((r) => r.day);
  const goal = (d.prepare("SELECT weekly_goal FROM users WHERE id = ?").get(userId) as { weekly_goal: number } | undefined)?.weekly_goal ?? 4;
  const set = new Set(days);
  const monday = mondayOf(today);
  const week = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(monday, i);
    return { day, studied: set.has(day), future: day > today };
  });
  // Last 12 weeks, Monday first, for the activity grid.
  const start = addDays(monday, -77);
  const grid = Array.from({ length: 84 }, (_, i) => {
    const day = addDays(start, i);
    return { day, studied: set.has(day), future: day > today };
  });
  return { ...streakFrom(days, today), goal, week, weekDone: week.filter((w) => w.studied).length, grid, last30: days.filter((x) => x > addDays(today, -30)).length };
}

// ---------- Topic mastery (Khan Academy style) ----------

export type MasteryRow = { user_id: number; topic_id: number; course_id: number; level: MasteryLevel; score: number | null };

/** Mastery of every published topic for every active learner of these courses (or one learner). */
export async function masteryRows(courseIds: number[], userId?: number): Promise<MasteryRow[]> {
  await connection();
  const rows = getDb()
    .prepare(
      `WITH qb AS (
         SELECT a.user_id, z.topic_id, MAX(a.score * 100.0 / NULLIF(a.total, 0)) AS best
         FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id
         WHERE z.status = 'published' AND z.topic_id IS NOT NULL AND z.course_id IN ${idList(courseIds)}
         GROUP BY a.user_id, a.quiz_id)
       SELECT e.user_id, t.id AS topic_id, t.course_id,
         (SELECT AVG(s.final_mark) FROM submissions s JOIN questions q ON q.id = s.question_id
            WHERE q.topic_id = t.id AND s.user_id = e.user_id AND s.status = 'released' AND s.final_mark IS NOT NULL) AS mark,
         (SELECT AVG(best) FROM qb WHERE qb.user_id = e.user_id AND qb.topic_id = t.id) AS quiz,
         (SELECT COUNT(*) FROM flashcards f WHERE f.topic_id = t.id) AS cards_total,
         (SELECT COUNT(*) FROM flashcard_reviews r JOIN flashcards f ON f.id = r.card_id WHERE f.topic_id = t.id AND r.user_id = e.user_id) AS cards_seen,
         (SELECT COUNT(*) FROM flashcard_reviews r JOIN flashcards f ON f.id = r.card_id WHERE f.topic_id = t.id AND r.user_id = e.user_id AND r.box >= ${KNOWN_BOX}) AS cards_known,
         (EXISTS (SELECT 1 FROM submissions s JOIN questions q ON q.id = s.question_id WHERE q.topic_id = t.id AND s.user_id = e.user_id)
          OR EXISTS (SELECT 1 FROM study_done sd WHERE sd.topic_id = t.id AND sd.user_id = e.user_id)
          OR EXISTS (SELECT 1 FROM qb WHERE qb.user_id = e.user_id AND qb.topic_id = t.id)) AS started
       FROM enrolments e JOIN topics t ON t.course_id = e.course_id AND t.status = 'published'
       JOIN users u ON u.id = e.user_id AND u.role = 'student'
       WHERE e.status = 'active' AND e.course_id IN ${idList(courseIds)} ${userId ? "AND e.user_id = :uid" : ""}
       ORDER BY t.course_id, t.position IS NULL, t.position, t.id`,
    )
    .all(userId ? { uid: userId } : {}) as {
    user_id: number; topic_id: number; course_id: number; mark: number | null; quiz: number | null;
    cards_total: number; cards_seen: number; cards_known: number; started: number;
  }[];
  return rows.map((r) => ({
    user_id: r.user_id,
    topic_id: r.topic_id,
    course_id: r.course_id,
    ...masteryLevel({
      mark: r.mark,
      quiz: r.quiz,
      cards: r.cards_seen > 0 && r.cards_total > 0 ? (r.cards_known / r.cards_total) * 100 : null,
      started: Boolean(r.started) || r.cards_seen > 0,
    }),
  }));
}

// ---------- Flashcards (Quizlet / Anki style) ----------

export type FlashcardRow = { id: number; course_id: number; topic_id: number | null; front: string; back: string; created_at: string };

/** A course's cards for the tutor, with how many learners have seen and know each. */
export async function listFlashcards(courseId: number, topicId: number | null) {
  await connection();
  return getDb()
    .prepare(
      `SELECT f.*,
         (SELECT COUNT(*) FROM flashcard_reviews r WHERE r.card_id = f.id) AS seen,
         (SELECT COUNT(*) FROM flashcard_reviews r WHERE r.card_id = f.id AND r.box >= ${KNOWN_BOX}) AS known
       FROM flashcards f WHERE f.course_id = ? AND ${topicId ? "f.topic_id = ?" : "f.topic_id IS NULL"} ORDER BY f.id`,
    )
    .all(...(topicId ? [courseId, topicId] : [courseId])) as (FlashcardRow & { seen: number; known: number })[];
}

/** Card counts per topic of a course, for the tutor's deck list. */
export async function flashcardCounts(courseId: number) {
  await connection();
  const rows = getDb().prepare("SELECT topic_id, COUNT(*) AS n FROM flashcards WHERE course_id = ? GROUP BY topic_id").all(courseId) as { topic_id: number | null; n: number }[];
  return new Map(rows.map((r) => [r.topic_id ?? 0, r.n]));
}

/** Cards a student can study: in their active courses, on published topics or course-wide. */
const STUDENT_CARDS = `
  FROM flashcards f
  JOIN enrolments e ON e.course_id = f.course_id AND e.user_id = :uid AND e.status = 'active'
  LEFT JOIN topics t ON t.id = f.topic_id
  LEFT JOIN flashcard_reviews r ON r.card_id = f.id AND r.user_id = :uid
  WHERE (f.topic_id IS NULL OR t.status = 'published')`;

export type Deck = { key: string; course_id: number; course_title: string; topic_id: number | null; title: string; total: number; fresh: number; due: number; known: number };

/** One deck per topic (plus course-wide cards), with new, due and known counts. */
export async function studentDecks(userId: number): Promise<Deck[]> {
  await connection();
  const rows = getDb()
    .prepare(
      `SELECT f.course_id, c.title AS course_title, f.topic_id, t.title AS topic_title, COUNT(*) AS total,
         SUM(r.card_id IS NULL) AS fresh,
         SUM(r.card_id IS NOT NULL AND r.due_on <= :today) AS due,
         SUM(r.box >= ${KNOWN_BOX}) AS known
       ${STUDENT_CARDS.replace("FROM flashcards f", "FROM flashcards f JOIN courses c ON c.id = f.course_id")}
       GROUP BY f.course_id, f.topic_id ORDER BY f.course_id, f.topic_id IS NOT NULL, f.topic_id`,
    )
    .all({ uid: userId, today: localToday() }) as { course_id: number; course_title: string; topic_id: number | null; topic_title: string | null; total: number; fresh: number; due: number; known: number }[];
  return rows.map((r) => ({
    key: r.topic_id ? `t${r.topic_id}` : `c${r.course_id}`,
    course_id: r.course_id,
    course_title: r.course_title,
    topic_id: r.topic_id,
    title: r.topic_title ?? "General",
    total: r.total,
    fresh: r.fresh ?? 0,
    due: r.due ?? 0,
    known: r.known ?? 0,
  }));
}

/** Only the named parameters a statement uses (node:sqlite rejects unknown ones). */
function used<T extends Record<string, unknown>>(sql: string, params: T): Partial<T> {
  return Object.fromEntries(Object.entries(params).filter(([k]) => new RegExp(`:${k}\\b`).test(sql))) as Partial<T>;
}

/** New cards a learner meets per study session. */
export const NEW_CARDS_PER_SESSION = 20;

/**
 * Cards to study now for a deck key ("t12" topic, "c3" course-wide, "all"):
 * due reviews first (longest waiting first), then new cards, then cards missed this session.
 */
export async function studyQueue(userId: number, deck: string) {
  await connection();
  const m = /^(t|c)(\d+)$/.exec(deck);
  const filter = m ? (m[1] === "t" ? "AND f.topic_id = :ref" : "AND f.topic_id IS NULL AND f.course_id = :ref") : "";
  const params = { uid: userId, today: localToday(), ...(m ? { ref: Number(m[2]) } : {}) };
  const d = getDb();
  const dueSql = `SELECT f.id, f.front, f.back, r.box, r.reviewed_at ${STUDENT_CARDS} AND r.card_id IS NOT NULL AND r.due_on <= :today ${filter} ORDER BY r.reviewed_at, f.id`;
  const due = d
    .prepare(dueSql)
    .all(used(dueSql, params) as Record<string, number | string>) as { id: number; front: string; back: string; box: number; reviewed_at: string | null }[];
  const freshSql = `SELECT f.id, f.front, f.back, 0 AS box, NULL AS reviewed_at ${STUDENT_CARDS} AND r.card_id IS NULL ${filter} ORDER BY f.id LIMIT ${NEW_CARDS_PER_SESSION}`;
  const fresh = d
    .prepare(freshSql)
    .all(used(freshSql, params) as Record<string, number | string>) as { id: number; front: string; back: string; box: number; reviewed_at: string | null }[];
  // Cards just missed ("Again", box 0) wait until after the new cards, so they don't repeat at once.
  return { due, fresh, queue: [...due.filter((c) => c.box > 0), ...fresh, ...due.filter((c) => c.box === 0)] };
}

/** Number of cards due today across all of a learner's decks. */
export async function cardsDueCount(userId: number) {
  await connection();
  return (getDb()
    .prepare(`SELECT COUNT(*) AS n ${STUDENT_CARDS} AND r.card_id IS NOT NULL AND r.due_on <= :today`)
    .get({ uid: userId, today: localToday() }) as { n: number }).n;
}

/** Whether a student may study this card. */
export function studentCanStudyCard(userId: number, cardId: number): boolean {
  return Boolean(getDb().prepare(`SELECT 1 ${STUDENT_CARDS} AND f.id = :cid`).get({ uid: userId, cid: cardId }));
}

// ---------- Private notes (Coursera style) ----------

export async function getTopicNote(userId: number, topicId: number) {
  await connection();
  return (getDb().prepare("SELECT body, updated_at FROM topic_notes WHERE user_id = ? AND topic_id = ?").get(userId, topicId) as { body: string; updated_at: string } | undefined) ?? null;
}

export async function listMyNotes(userId: number, courseIds: number[]) {
  await connection();
  return getDb()
    .prepare(
      `SELECT n.topic_id, n.body, n.updated_at, t.title AS topic_title, c.title AS course_title
       FROM topic_notes n JOIN topics t ON t.id = n.topic_id AND t.status = 'published' JOIN courses c ON c.id = t.course_id
       WHERE n.user_id = ? AND t.course_id IN ${idList(courseIds)} ORDER BY n.updated_at DESC`,
    )
    .all(userId) as { topic_id: number; body: string; updated_at: string; topic_title: string; course_title: string }[];
}

// ---------- Homework (Google Classroom style) ----------

export type HomeworkRow = {
  id: number;
  course_id: number;
  course_title: string;
  classroom_id: number | null;
  classroom_name: string | null;
  kind: HomeworkKind;
  ref_id: number | null;
  link: string | null;
  title: string;
  instructions: string;
  due_on: string;
  created_at: string;
};

const HOMEWORK_SELECT = `SELECT a.*, c.title AS course_title, r.name AS classroom_name
  FROM assignments a JOIN courses c ON c.id = a.course_id LEFT JOIN classrooms r ON r.id = a.classroom_id`;

/** A learner's homework (their courses; whole course or their classroom), with done or not. */
export async function studentHomework(userId: number): Promise<(HomeworkRow & { done: number })[]> {
  await connection();
  return getDb()
    .prepare(
      `${HOMEWORK_SELECT.replace("SELECT a.*,", `SELECT a.*, ${HOMEWORK_DONE_SQL(":uid")} AS done,`)}
       JOIN enrolments e ON e.course_id = a.course_id AND e.user_id = :uid AND e.status = 'active'
       WHERE (a.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = a.classroom_id AND m.user_id = :uid))
       ORDER BY a.due_on, a.id`,
    )
    .all({ uid: userId }) as unknown as (HomeworkRow & { done: number })[];
}

/** Whether a student is set this homework. */
export function studentHasHomework(userId: number, assignmentId: number): boolean {
  return Boolean(
    getDb()
      .prepare(
        `SELECT 1 FROM assignments a JOIN enrolments e ON e.course_id = a.course_id AND e.user_id = :uid AND e.status = 'active'
         WHERE a.id = :aid AND (a.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = a.classroom_id AND m.user_id = :uid))`,
      )
      .get({ uid: userId, aid: assignmentId }),
  );
}

/** A course's homework for the tutor, with who has and hasn't done each. */
export async function tutorHomework(courseId: number) {
  await connection();
  const d = getDb();
  const list = d.prepare(`${HOMEWORK_SELECT} WHERE a.course_id = ? ORDER BY a.due_on DESC, a.id DESC`).all(courseId) as unknown as HomeworkRow[];
  const who = d.prepare(
    `SELECT u.id, u.name, ${HOMEWORK_DONE_SQL("u.id")} AS done
     FROM assignments a JOIN enrolments e ON e.course_id = a.course_id AND e.status = 'active' JOIN users u ON u.id = e.user_id AND u.role = 'student'
     WHERE a.id = ? AND (a.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = a.classroom_id AND m.user_id = u.id))
     ORDER BY u.name`,
  );
  return list.map((a) => {
    const learners = who.all(a.id) as { id: number; name: string; done: number }[];
    return { ...a, learners, doneCount: learners.filter((l) => l.done).length };
  });
}

/** What a tutor can set as homework: published quizzes and topics, approved questions. */
export async function homeworkChoices(courseId: number) {
  await connection();
  const d = getDb();
  return {
    quizzes: d.prepare("SELECT id, title FROM quizzes WHERE course_id = ? AND status = 'published' ORDER BY id DESC").all(courseId) as { id: number; title: string }[],
    topics: d.prepare("SELECT id, title FROM topics WHERE course_id = ? AND status = 'published' ORDER BY id").all(courseId) as { id: number; title: string }[],
    questions: d
      .prepare(
        `SELECT q.id, q.prompt, t.title AS topic_title FROM questions q JOIN topics t ON t.id = q.topic_id
         WHERE t.course_id = ? AND t.status = 'published' AND q.status = 'approved' ORDER BY t.id, q.id`,
      )
      .all(courseId) as { id: number; prompt: string; topic_title: string }[],
  };
}

// ---------- Review my mistakes ----------

/** Quiz questions whose latest answer (in a quiz or a retry) was wrong. */
export async function quizMistakes(userId: number, courseIds: number[]) {
  await connection();
  const d = getDb();
  const latest = new Map<number, { chosen: number; at: string }>();
  const attempts = d
    .prepare(
      `SELECT a.answers, a.created_at FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id
       WHERE a.user_id = ? AND z.status = 'published' AND z.course_id IN ${idList(courseIds)} ORDER BY a.created_at, a.id`,
    )
    .all(userId) as { answers: string; created_at: string }[];
  for (const a of attempts) {
    for (const [qid, chosen] of Object.entries(JSON.parse(a.answers) as Record<string, number>)) latest.set(Number(qid), { chosen, at: a.created_at });
  }
  const retries = d.prepare("SELECT question_id, chosen, created_at FROM quiz_retries WHERE user_id = ? ORDER BY created_at, id").all(userId) as { question_id: number; chosen: number; created_at: string }[];
  for (const r of retries) {
    const prev = latest.get(r.question_id);
    if (!prev || r.created_at >= prev.at) latest.set(r.question_id, { chosen: r.chosen, at: r.created_at });
  }
  if (latest.size === 0) return [];
  const questions = d
    .prepare(
      `SELECT q.id, q.prompt, q.options, q.correct, q.explanation, z.title AS quiz_title, z.id AS quiz_id
       FROM quiz_questions q JOIN quizzes z ON z.id = q.quiz_id
       WHERE q.id IN ${idList([...latest.keys()])} AND z.status = 'published' AND z.course_id IN ${idList(courseIds)} ORDER BY z.id, q.position, q.id`,
    )
    .all() as { id: number; prompt: string; options: string; correct: number; explanation: string; quiz_title: string; quiz_id: number }[];
  return questions
    .filter((q) => latest.get(q.id)!.chosen !== q.correct)
    .map((q) => ({ ...q, options: JSON.parse(q.options) as string[], chosen: latest.get(q.id)!.chosen }));
}

// ---------- Comment bank (Turnitin QuickMarks style) ----------

export async function listComments(userId: number) {
  await connection();
  const rows = getDb().prepare("SELECT id, body FROM comment_bank WHERE user_id = ? ORDER BY body COLLATE NOCASE").all(userId) as { id: number; body: string }[];
  // Plain objects: these are passed to a client component.
  return rows.map((r) => ({ id: r.id, body: r.body }));
}

// ---------- Course search ----------

export type SearchHit = { kind: "topic" | "notes" | "question" | "material" | "quiz" | "card" | "my_note"; title: string; snippet: string; href: string; context: string };

/** Search what a learner can see: notes, questions, materials, quizzes, flashcards and their own notes. */
export async function searchForStudent(userId: number, courseIds: number[], q: string): Promise<SearchHit[]> {
  await connection();
  const term = q.trim().slice(0, 100);
  if (term.length < 2) return [];
  const like = `%${term.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  const ids = idList(courseIds);
  const d = getDb();
  const L = (col: string) => `${col} LIKE :like ESCAPE '\\'`;
  const p = { like, uid: userId };
  const snip = (text: string) => snippet(text, term);
  const all = (sql: string) => d.prepare(sql).all(used(sql, p) as Record<string, string | number>);
  const hits: SearchHit[] = [];
  for (const r of all(`SELECT t.id, t.title, t.summary, c.title AS course FROM topics t JOIN courses c ON c.id = t.course_id
      WHERE t.status = 'published' AND t.course_id IN ${ids} AND (${L("t.title")} OR ${L("t.summary")}) LIMIT 20`) as { id: number; title: string; summary: string; course: string }[])
    hits.push({ kind: "topic", title: r.title, snippet: snip(r.summary), href: `/student/topics/${r.id}`, context: r.course });
  for (const r of all(`SELECT s.title, s.body, t.id AS topic_id, t.title AS topic FROM subtopics s JOIN topics t ON t.id = s.topic_id
      WHERE t.status = 'published' AND t.course_id IN ${ids} AND (${L("s.title")} OR ${L("s.body")}) LIMIT 30`) as { title: string; body: string; topic_id: number; topic: string }[])
    hits.push({ kind: "notes", title: r.title, snippet: snip(r.body), href: `/student/topics/${r.topic_id}`, context: r.topic });
  for (const r of all(`SELECT q.id, q.prompt, t.title AS topic FROM questions q JOIN topics t ON t.id = q.topic_id
      WHERE t.status = 'published' AND q.status = 'approved' AND t.course_id IN ${ids} AND ${L("q.prompt")} LIMIT 20`) as { id: number; prompt: string; topic: string }[])
    hits.push({ kind: "question", title: r.prompt.slice(0, 120), snippet: snip(r.prompt), href: `/student/questions/${r.id}`, context: r.topic });
  for (const r of all(`SELECT m.id, m.title, m.description, c.title AS course FROM materials m JOIN courses c ON c.id = m.course_id
      JOIN enrolments e ON e.course_id = m.course_id AND e.user_id = :uid AND e.status = 'active'
      WHERE m.status = 'published' AND (m.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members cm WHERE cm.classroom_id = m.classroom_id AND cm.user_id = :uid))
        AND (${L("m.title")} OR ${L("m.description")}) LIMIT 20`) as { id: number; title: string; description: string; course: string }[])
    hits.push({ kind: "material", title: r.title, snippet: snip(r.description), href: `/student/materials/${r.id}`, context: r.course });
  for (const r of all(`SELECT z.id, z.title, z.description, c.title AS course FROM quizzes z JOIN courses c ON c.id = z.course_id
      WHERE z.status = 'published' AND z.course_id IN ${ids} AND (${L("z.title")} OR ${L("z.description")}) LIMIT 20`) as { id: number; title: string; description: string; course: string }[])
    hits.push({ kind: "quiz", title: r.title, snippet: snip(r.description), href: `/student/quizzes/${r.id}`, context: r.course });
  for (const r of all(`SELECT f.front, f.back, f.topic_id, f.course_id, t.title AS topic ${STUDENT_CARDS} AND (${L("f.front")} OR ${L("f.back")}) LIMIT 20`) as { front: string; back: string; topic_id: number | null; course_id: number; topic: string | null }[])
    hits.push({ kind: "card", title: r.front.slice(0, 120), snippet: snip(r.back), href: `/student/cards/study?deck=${r.topic_id ? `t${r.topic_id}` : `c${r.course_id}`}`, context: r.topic ?? "Flashcards" });
  for (const r of all(`SELECT n.topic_id, n.body, t.title AS topic FROM topic_notes n JOIN topics t ON t.id = n.topic_id
      WHERE n.user_id = :uid AND t.status = 'published' AND t.course_id IN ${ids} AND ${L("n.body")} LIMIT 20`) as { topic_id: number; body: string; topic: string }[])
    hits.push({ kind: "my_note", title: r.topic, snippet: snip(r.body), href: `/student/topics/${r.topic_id}#my-notes`, context: "My notes" });
  return hits;
}

/** About 200 characters of plain text around the first match. */
function snippet(text: string, term: string): string {
  const plain = text.replace(/[#*_>`[\]]/g, "").replace(/\s+/g, " ").trim();
  const at = plain.toLowerCase().indexOf(term.toLowerCase());
  const from = Math.max(0, at < 0 ? 0 : at - 80);
  return `${from > 0 ? "…" : ""}${plain.slice(from, from + 200)}${plain.length > from + 200 ? "…" : ""}`;
}

// ---------- Marks export (gradebook) ----------

/** One row per active learner of a course: work done, marks, attendance, homework and study days. */
export async function courseGradebook(courseId: number) {
  await connection();
  const d = getDb();
  const learners = d
    .prepare(
      `SELECT u.id, u.name, u.email,
         (SELECT GROUP_CONCAT(r.name, '; ') FROM classroom_members m JOIN classrooms r ON r.id = m.classroom_id WHERE m.user_id = u.id AND r.course_id = :cid) AS classrooms,
         (SELECT COUNT(*) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id WHERE s.user_id = u.id AND t.course_id = :cid) AS answers,
         (SELECT AVG(s.final_mark) FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
            WHERE s.user_id = u.id AND t.course_id = :cid AND s.status = 'released' AND s.final_mark IS NOT NULL) AS avg_mark,
         (SELECT COUNT(*) FROM mock_attempts a JOIN mock_papers p ON p.id = a.paper_id WHERE a.user_id = u.id AND p.course_id = :cid AND a.submitted_at IS NOT NULL) AS mocks,
         (SELECT AVG(best) FROM (SELECT MAX(a.score * 100.0 / NULLIF(a.total, 0)) AS best, a.user_id FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id
            WHERE z.course_id = :cid GROUP BY a.user_id, a.quiz_id) WHERE user_id = u.id) AS quiz_pct,
         (SELECT COUNT(*) FROM attendance a JOIN class_sessions s ON s.id = a.session_id JOIN classrooms r ON r.id = s.classroom_id
            WHERE a.user_id = u.id AND r.course_id = :cid AND s.cancelled = 0) AS classes_marked,
         (SELECT COUNT(*) FROM attendance a JOIN class_sessions s ON s.id = a.session_id JOIN classrooms r ON r.id = s.classroom_id
            WHERE a.user_id = u.id AND r.course_id = :cid AND s.cancelled = 0 AND a.status IN ('present','late')) AS classes_attended,
         (SELECT COUNT(*) FROM study_days sd WHERE sd.user_id = u.id AND sd.day >= date('now', '-30 days')) AS study_days_30
       FROM enrolments e JOIN users u ON u.id = e.user_id AND u.role = 'student'
       WHERE e.course_id = :cid AND e.status = 'active' ORDER BY u.name`,
    )
    .all({ cid: courseId }) as {
    id: number; name: string; email: string; classrooms: string | null; answers: number; avg_mark: number | null; mocks: number; quiz_pct: number | null;
    classes_marked: number; classes_attended: number; study_days_30: number;
  }[];
  const homework = await tutorHomework(courseId);
  return learners.map((l) => {
    const set = homework.filter((h) => h.learners.some((x) => x.id === l.id));
    return { ...l, homework_set: set.length, homework_done: set.filter((h) => h.learners.find((x) => x.id === l.id)!.done).length };
  });
}

// ---------- Private messages (learner, parents and tutor) ----------

export type ConversationSummary = {
  course_id: number;
  course_title: string;
  student_id: number;
  student_name: string;
  last_body: string | null;
  last_at: string | null;
  unread: number;
};

const UNREAD_SQL = `(SELECT COUNT(*) FROM messages x WHERE x.course_id = :course AND x.student_id = :student
  AND (x.sender_id IS NULL OR x.sender_id != :me)
  AND x.id > COALESCE((SELECT r.last_read_id FROM message_reads r WHERE r.user_id = :me AND r.course_id = :course AND r.student_id = :student), 0))`;

function summarise(me: number, pairs: { course_id: number; course_title: string; student_id: number; student_name: string }[]): ConversationSummary[] {
  const d = getDb();
  const last = d.prepare("SELECT body, created_at FROM messages WHERE course_id = ? AND student_id = ? ORDER BY id DESC LIMIT 1");
  const unread = d.prepare(`SELECT ${UNREAD_SQL} AS n`);
  return pairs
    .map((p) => {
      const l = last.get(p.course_id, p.student_id) as { body: string; created_at: string } | undefined;
      const u = unread.get({ me, course: p.course_id, student: p.student_id }) as { n: number };
      return { ...p, last_body: l?.body ?? null, last_at: l?.created_at ?? null, unread: u.n };
    })
    .sort((a, b) => (b.last_at ?? "").localeCompare(a.last_at ?? ""));
}

/** Conversations the user can read, newest first, with their unread counts. */
export async function conversationsFor(user: { id: number; role: string }, courseIds: number[] = []): Promise<ConversationSummary[]> {
  await connection();
  const d = getDb();
  type Pair = { course_id: number; course_title: string; student_id: number; student_name: string };
  let pairs: Pair[];
  if (user.role === "student" || user.role === "parent") {
    const students = user.role === "student"
      ? [user.id]
      : (d.prepare("SELECT student_id AS id FROM family_links WHERE parent_id = ?").all(user.id) as { id: number }[]).map((r) => r.id);
    pairs = d
      .prepare(
        `SELECT c.id AS course_id, c.title AS course_title, u.id AS student_id, u.name AS student_name
         FROM enrolments e JOIN courses c ON c.id = e.course_id JOIN users u ON u.id = e.user_id AND u.role = 'student'
         WHERE e.user_id IN ${idList(students)} AND e.status = 'active' ORDER BY u.name, c.id`,
      )
      .all() as Pair[];
  } else {
    // Staff: only conversations that have started (a tutor starts one from a learner's name).
    pairs = d
      .prepare(
        `SELECT DISTINCT m.course_id, c.title AS course_title, m.student_id, u.name AS student_name
         FROM messages m JOIN courses c ON c.id = m.course_id JOIN users u ON u.id = m.student_id
         JOIN enrolments e ON e.user_id = m.student_id AND e.course_id = m.course_id AND e.status = 'active'
         WHERE m.course_id IN ${idList(courseIds)}`,
      )
      .all() as Pair[];
  }
  return summarise(user.id, pairs);
}

/** Unread messages across every conversation the user can read. */
export async function unreadMessageCount(user: { id: number; role: string }, courseIds: number[] = []): Promise<number> {
  return (await conversationsFor(user, courseIds)).reduce((n, c) => n + c.unread, 0);
}

export type MessageRow = { id: number; body: string; created_at: string; sender_id: number | null; sender_name: string | null; sender_role: string | null };

/** The messages of one conversation, oldest first. Check access with canUseConversation first. */
export async function conversationMessages(courseId: number, studentId: number): Promise<MessageRow[]> {
  await connection();
  return getDb()
    .prepare(
      `SELECT m.id, m.body, m.created_at, m.sender_id, u.name AS sender_name, u.role AS sender_role
       FROM messages m LEFT JOIN users u ON u.id = m.sender_id
       WHERE m.course_id = ? AND m.student_id = ? ORDER BY m.id LIMIT 500`,
    )
    .all(courseId, studentId) as MessageRow[];
}

/** Remember the newest message this reader has seen. */
export function markConversationRead(userId: number, courseId: number, studentId: number) {
  const d = getDb();
  const last = d.prepare("SELECT MAX(id) AS id FROM messages WHERE course_id = ? AND student_id = ?").get(courseId, studentId) as { id: number | null };
  if (!last.id) return;
  d.prepare(
    `INSERT INTO message_reads (user_id, course_id, student_id, last_read_id) VALUES (?, ?, ?, ?)
     ON CONFLICT (user_id, course_id, student_id) DO UPDATE SET last_read_id = MAX(last_read_id, excluded.last_read_id)`,
  ).run(userId, courseId, studentId, last.id);
}

// ---------- Family view ----------

/** A learner's family code and the parents linked to them. */
export async function familyForStudent(studentId: number) {
  await connection();
  const d = getDb();
  const code = (d.prepare("SELECT family_code FROM users WHERE id = ?").get(studentId) as { family_code: string | null }).family_code;
  const parents = d
    .prepare("SELECT u.id, u.name, u.email, f.created_at FROM family_links f JOIN users u ON u.id = f.parent_id WHERE f.student_id = ? ORDER BY f.created_at")
    .all(studentId) as { id: number; name: string; email: string; created_at: string }[];
  return { code, parents };
}

/** A parent's children with their names. */
export async function parentChildren(parentId: number) {
  await connection();
  return getDb()
    .prepare("SELECT u.id, u.name, f.created_at FROM family_links f JOIN users u ON u.id = f.student_id AND u.role = 'student' WHERE f.parent_id = ? ORDER BY u.name")
    .all(parentId) as { id: number; name: string; created_at: string }[];
}

/** One learner's week in numbers, for the parent's summary. `from` is a Monday. */
export function learnerWeek(studentId: number, from: string) {
  const d = getDb();
  const to = addDays(from, 6);
  const studyDays = (d.prepare("SELECT COUNT(*) AS n FROM study_days WHERE user_id = ? AND day BETWEEN ? AND ?").get(studentId, from, to) as { n: number }).n;
  const hw = d
    .prepare(
      `SELECT ${HOMEWORK_DONE_SQL(":uid")} AS done FROM assignments a
       JOIN enrolments e ON e.course_id = a.course_id AND e.user_id = :uid AND e.status = 'active'
       WHERE a.due_on BETWEEN :from AND :to
         AND (a.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = a.classroom_id AND m.user_id = :uid))`,
    )
    .all({ uid: studentId, from, to }) as { done: number }[];
  const marks = d
    .prepare("SELECT COUNT(*) AS n FROM submissions WHERE user_id = ? AND status = 'released' AND date(released_at) BETWEEN ? AND ?")
    .get(studentId, from, to) as { n: number };
  const classes = d
    .prepare(
      `SELECT COUNT(*) AS marked, SUM(CASE WHEN a.status IN ('present','late') THEN 1 ELSE 0 END) AS attended
       FROM attendance a JOIN class_sessions s ON s.id = a.session_id
       WHERE a.user_id = ? AND date(s.starts_at) BETWEEN ? AND ?`,
    )
    .get(studentId, from, to) as { marked: number; attended: number | null };
  return {
    studyDays,
    homeworkSet: hw.length,
    homeworkDone: hw.filter((h) => h.done).length,
    marksReleased: marks.n,
    classesMarked: classes.marked,
    classesAttended: classes.attended ?? 0,
  };
}

/** Active learners of these courses, one row per learner per course (to start a conversation). */
export async function messageRecipients(courseIds: number[]) {
  await connection();
  return getDb()
    .prepare(
      `SELECT c.id AS course_id, c.title AS course_title, u.id AS student_id, u.name AS student_name
       FROM enrolments e JOIN courses c ON c.id = e.course_id JOIN users u ON u.id = e.user_id AND u.role = 'student'
       WHERE e.course_id IN ${idList(courseIds)} AND e.status = 'active' ORDER BY c.id, u.name`,
    )
    .all() as { course_id: number; course_title: string; student_id: number; student_name: string }[];
}

// ---------- Scanner ----------

export type ScanRow = {
  id: number;
  course_id: number;
  topic_id: number | null;
  question_id: number | null;
  student_id: number;
  created_by: number;
  kind: "work" | "notes";
  title: string;
  message: string;
  shared: number;
  pages_dir: string;
  page_count: number;
  pdf_bytes: number;
  feedback_status: "none" | "requested" | "drafted" | "released";
  review: string | null;
  review_error: string | null;
  feedback: string | null;
  final_mark: number | null;
  requested_at: string | null;
  released_at: string | null;
  created_at: string;
  course_title: string;
  course_type: string;
  topic_title: string | null;
  question_prompt: string | null;
  student_name: string;
  creator_name: string;
  creator_role: string;
};

const SCAN_SELECT = `SELECT s.*, c.title AS course_title, c.course_type, t.title AS topic_title, q.prompt AS question_prompt,
    st.name AS student_name, cr.name AS creator_name, cr.role AS creator_role
  FROM scans s JOIN courses c ON c.id = s.course_id
  LEFT JOIN topics t ON t.id = s.topic_id LEFT JOIN questions q ON q.id = s.question_id
  JOIN users st ON st.id = s.student_id JOIN users cr ON cr.id = s.created_by`;

/** A learner's scans: their own, and those their tutor made for them. */
export async function listScansForStudent(userId: number, courseIds: number[]): Promise<ScanRow[]> {
  await connection();
  return getDb()
    .prepare(`${SCAN_SELECT} WHERE s.student_id = ? AND (s.created_by = ? OR s.shared = 1) AND s.course_id IN ${idList(courseIds)} ORDER BY s.id DESC`)
    .all(userId, userId) as unknown as ScanRow[];
}

/** Scans a tutor can see: shared by learners in these courses, or made by the tutor. */
export async function listScansForTutor(userId: number, courseIds: number[]): Promise<ScanRow[]> {
  await connection();
  return getDb()
    .prepare(`${SCAN_SELECT} WHERE s.course_id IN ${idList(courseIds)} AND (s.shared = 1 OR s.created_by = ?) ORDER BY s.id DESC LIMIT 300`)
    .all(userId) as unknown as ScanRow[];
}

/** One scan. Callers check canSeeScan first. */
export async function getScan(id: number): Promise<ScanRow | null> {
  await connection();
  return (getDb().prepare(`${SCAN_SELECT} WHERE s.id = ?`).get(id) as unknown as ScanRow | undefined) ?? null;
}

/** Shared scans waiting for the tutor's feedback. */
export async function scansAwaitingFeedback(courseIds: number[]): Promise<number> {
  await connection();
  const r = getDb()
    .prepare(`SELECT COUNT(*) AS n FROM scans WHERE course_id IN ${idList(courseIds)} AND shared = 1 AND feedback_status IN ('requested','drafted')`)
    .get() as { n: number };
  return r.n;
}

/** Active learners of a course, for choosing who a tutor's scan is for. */
export async function courseLearners(courseId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT u.id, u.name FROM enrolments e JOIN users u ON u.id = e.user_id
       WHERE e.course_id = ? AND e.status = 'active' AND u.role = 'student' ORDER BY u.name`,
    )
    .all(courseId)
    .map((r) => ({ id: Number(r.id), name: String(r.name) }));
}

/** Approved questions of a course, for linking a scan of written work to one. */
export async function scanQuestionChoices(courseIds: number[], { forTutor }: { forTutor: boolean }) {
  await connection();
  return getDb()
    .prepare(
      `SELECT q.id, q.topic_id, q.prompt FROM questions q JOIN topics t ON t.id = q.topic_id
       WHERE t.course_id IN ${idList(courseIds)} ${forTutor ? "" : "AND t.status = 'published' AND q.status = 'approved'"} ORDER BY t.id, q.id`,
    )
    .all()
    .map((r) => ({ id: Number(r.id), topic_id: Number(r.topic_id), prompt: String(r.prompt) })); // plain objects for client components
}

// ---------- Home schooling: detailed progress for the parent ----------

export type LessonProgress = {
  topic_id: number;
  title: string;
  seconds: number;
  done: number;
  last_opened: string | null;
  quiz_best: number | null;
  quiz_total: number | null;
  quiz_tries: number;
  answer_status: string | null;
  answer_mark: number | null;
  time: LessonTime;
};

export type SubjectProgress = {
  course_id: number;
  title: string;
  subject: string | null;
  grade: number | null;
  lessons: LessonProgress[];
};

/**
 * Everything a parent sees about one child: per subject and lesson, time spent (active
 * minutes from the lesson heartbeat), finished lessons, best quiz scores and tries,
 * written answers; minutes per day for two weeks; the activity timeline and the Ask log.
 */
export async function childProgress(childId: number, courseIds: number[]) {
  await connection();
  const d = getDb();
  const today = localToday();
  const from14 = addDays(today, -13);
  const courses = d
    .prepare(`SELECT id, title, subject, grade FROM courses WHERE id IN ${idList(courseIds)} ORDER BY grade, id`)
    .all() as { id: number; title: string; subject: string | null; grade: number | null }[];
  const lessons = d
    .prepare(
      `SELECT t.id AS topic_id, t.course_id, t.title,
         COALESCE((SELECT SUM(seconds) FROM time_on_task w WHERE w.user_id = :u AND w.topic_id = t.id), 0) AS seconds,
         (SELECT MAX(last_at) FROM time_on_task w WHERE w.user_id = :u AND w.topic_id = t.id) AS last_opened,
         EXISTS (SELECT 1 FROM study_done sd WHERE sd.user_id = :u AND sd.topic_id = t.id) AS done,
         (SELECT MAX(a.score) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :u) AS quiz_best,
         (SELECT MAX(a.total) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :u) AS quiz_total,
         (SELECT COUNT(*) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :u) AS quiz_tries,
         (SELECT s.status FROM submissions s JOIN questions q ON q.id = s.question_id WHERE q.topic_id = t.id AND s.user_id = :u ORDER BY s.id DESC LIMIT 1) AS answer_status,
         (SELECT s.final_mark FROM submissions s JOIN questions q ON q.id = s.question_id WHERE q.topic_id = t.id AND s.user_id = :u AND s.status = 'released' ORDER BY s.id DESC LIMIT 1) AS answer_mark,
         ${TOPIC_SIZE_SQL}
       FROM topics t WHERE t.course_id IN ${idList(courseIds)} AND t.status = 'published' ORDER BY t.course_id, t.position IS NULL, t.position, t.id`,
    )
    .all({ u: childId }) as (Omit<LessonProgress, "time"> & SizeCols & { course_id: number })[];
  const subjects: SubjectProgress[] = courses.map((c) => ({
    course_id: c.id,
    title: c.title,
    subject: c.subject,
    grade: c.grade,
    lessons: lessons.filter((l) => l.course_id === c.id).map((l) => withTime(l, c.grade, c.subject)),
  }));
  const perDay = d
    .prepare(
      `SELECT w.day, SUM(w.seconds) AS seconds FROM time_on_task w JOIN topics t ON t.id = w.topic_id
       WHERE w.user_id = ? AND w.day >= ? AND t.course_id IN ${idList(courseIds)} GROUP BY w.day`,
    )
    .all(childId, from14) as { day: string; seconds: number }[];
  // Time on Prof Lakaz sheets counts too.
  const stepsDay = d
    .prepare("SELECT day, SUM(seconds) AS seconds FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL AND day >= ? GROUP BY day")
    .all(childId, from14) as { day: string; seconds: number }[];
  const days = Array.from({ length: 14 }, (_, i) => {
    const day = addDays(from14, i);
    return { day, seconds: (perDay.find((p) => p.day === day)?.seconds ?? 0) + (stepsDay.find((p) => p.day === day)?.seconds ?? 0) };
  });
  const timeline = d
    .prepare(
      `SELECT e.id, e.kind, e.detail, e.score, e.total, e.created_at, t.title AS topic_title, c.subject
       FROM activity_events e LEFT JOIN topics t ON t.id = e.topic_id LEFT JOIN courses c ON c.id = e.course_id
       WHERE e.user_id = ? ORDER BY e.id DESC LIMIT 80`,
    )
    .all(childId) as { id: number; kind: string; detail: string; score: number | null; total: number | null; created_at: string; topic_title: string | null; subject: string | null }[];
  const asks = d
    .prepare("SELECT id, question, answer, blocked, reason, via, created_at FROM ask_log WHERE user_id = ? ORDER BY id DESC LIMIT 50")
    .all(childId) as { id: number; question: string; answer: string; blocked: number; reason: string | null; via: string; created_at: string }[];
  const now = d
    .prepare(
      `SELECT t.id, t.title, c.subject, w.last_at FROM time_on_task w JOIN topics t ON t.id = w.topic_id JOIN courses c ON c.id = t.course_id
       WHERE w.user_id = ? AND w.last_at >= datetime('now', '-5 minutes') ORDER BY w.last_at DESC LIMIT 1`,
    )
    .get(childId) as { id: number; title: string; subject: string | null; last_at: string } | undefined;
  const monday = mondayOf(today);
  const weekSeconds = days.filter((x) => x.day >= monday).reduce((n, x) => n + x.seconds, 0);
  const todaySeconds = days.find((x) => x.day === today)?.seconds ?? 0;
  return { subjects, days, timeline, asks, now: now ?? null, weekSeconds, todaySeconds };
}

/** Written answers in a parent's home school courses, newest first, for the parent to check. */
export async function familySubmissions(parentId: number) {
  await connection();
  return getDb()
    .prepare(
      `SELECT s.id, s.status, s.created_at, s.final_mark, u.name AS child_name, t.title AS topic_title, c.subject, q.prompt
       FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
       JOIN courses c ON c.id = t.course_id JOIN users u ON u.id = s.user_id
       JOIN family_links f ON f.parent_id = c.family_id AND f.student_id = s.user_id
       WHERE c.family_id = ? ORDER BY CASE WHEN s.status = 'released' THEN 1 ELSE 0 END, s.id DESC LIMIT 100`,
    )
    .all(familyOwner(parentId)) as { id: number; status: string; created_at: string; final_mark: number | null; child_name: string; topic_title: string; subject: string | null; prompt: string }[];
}

/** The library for the child-safe Ask helper: every published lesson in the child's home school courses. */
export async function childLibrary(childId: number) {
  await connection();
  const d = getDb();
  const topics = d
    .prepare(
      `SELECT t.id, t.title, t.course, c.grade FROM topics t JOIN courses c ON c.id = t.course_id
       JOIN enrolments e ON e.course_id = c.id AND e.user_id = ? AND e.status = 'active'
       WHERE c.course_type = 'homeschool' AND t.status = 'published' ORDER BY c.id, t.position IS NULL, t.position, t.id`,
    )
    .all(childId) as { id: number; title: string; course: string; grade: number | null }[];
  const subs = d.prepare("SELECT topic_id, title, body FROM subtopics WHERE topic_id = ? ORDER BY position");
  const facts = d.prepare("SELECT name, note FROM authorities WHERE topic_id = ?");
  return topics.map((t) => ({
    ...t,
    sections: subs.all(t.id) as { title: string; body: string }[],
    facts: facts.all(t.id) as { name: string; note: string }[],
  }));
}

/** Published quizzes of a lesson, and whether this learner has finished the lesson. */
export async function lessonExtras(userId: number, topicId: number) {
  await connection();
  const d = getDb();
  const quizzes = d.prepare("SELECT id, title FROM quizzes WHERE topic_id = ? AND status = 'published' ORDER BY id").all(topicId) as { id: number; title: string }[];
  const done = Boolean(d.prepare("SELECT 1 FROM study_done WHERE user_id = ? AND topic_id = ?").get(userId, topicId));
  return { quizzes, done };
}

/** Whether a learner is in any home school course (they then get the Ask helper). */
export async function isHomeSchooled(userId: number): Promise<boolean> {
  await connection();
  return Boolean(
    getDb()
      .prepare("SELECT 1 FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = ? AND e.status = 'active' AND c.course_type = 'homeschool'")
      .get(userId),
  );
}

// ---------- Kid view (home schooled children) ----------

/** Whether a child has a Prof Lakaz plan (see lib/steps.ts). */
export function hasSteps(userId: number): boolean {
  return Boolean(getDb().prepare("SELECT 1 FROM steps_plans WHERE child_id = ?").get(userId));
}

/** Children who learn only in home school courses or Prof Lakaz get the simpler, colourful kid view. */
export async function isKidMode(userId: number): Promise<boolean> {
  await connection();
  const r = getDb()
    .prepare(
      `SELECT SUM(CASE WHEN c.course_type = 'homeschool' THEN 1 ELSE 0 END) AS hs, COUNT(*) AS n
       FROM enrolments e JOIN courses c ON c.id = e.course_id WHERE e.user_id = ? AND e.status = 'active'`,
    )
    .get(userId) as { hs: number | null; n: number };
  return r.n > 0 ? r.hs === r.n : hasSteps(userId);
}

export type KidLesson = { id: number; title: string; summary: string; term: number | null; done: number; quiz_id: number | null; best: number | null; total: number | null; seconds: number; time: LessonTime };
export type KidSubject = { course_id: number; subject: string; grade: number | null; lessons: KidLesson[]; last_at: string | null };

/** Columns that measure a topic's size (alias t), for lessonTime. */
const TOPIC_SIZE_SQL = `
  COALESCE((SELECT SUM(LENGTH(TRIM(b.body)) - LENGTH(REPLACE(TRIM(b.body), ' ', '')) + 1) FROM subtopics b WHERE b.topic_id = t.id), 0) AS size_words,
  (SELECT COUNT(*) FROM quiz_questions qq JOIN quizzes z ON z.id = qq.quiz_id WHERE z.topic_id = t.id AND z.status = 'published') AS size_quiz,
  (SELECT COUNT(*) FROM flashcards f WHERE f.topic_id = t.id) AS size_cards,
  (SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.status = 'approved') AS size_questions`;
type SizeCols = { size_words: number; size_quiz: number; size_cards: number; size_questions: number };

/** Replace the size columns with the lesson's usual time. */
function withTime<T extends SizeCols>(row: T, grade: number | null, subject: string | null): Omit<T, keyof SizeCols> & { time: LessonTime } {
  const { size_words, size_quiz, size_cards, size_questions, ...rest } = row;
  return { ...rest, time: lessonTime({ words: size_words, quiz: size_quiz, cards: size_cards, questions: size_questions, grade, subject }) };
}

/** A child's subjects and lessons, with what is finished, best quiz scores, usual time and stars. */
export async function kidOverview(userId: number) {
  await connection();
  syncChildLessons(userId);
  const d = getDb();
  const courses = d
    .prepare(
      `SELECT c.id AS course_id, c.subject, c.grade FROM courses c JOIN enrolments e ON e.course_id = c.id AND e.user_id = ? AND e.status = 'active'
       WHERE c.course_type = 'homeschool' ORDER BY c.id`,
    )
    .all(userId) as { course_id: number; subject: string; grade: number | null }[];
  const lessonsOf = d.prepare(
    `SELECT t.id, t.title, t.summary, t.term,
       EXISTS (SELECT 1 FROM study_done sd WHERE sd.user_id = :u AND sd.topic_id = t.id) AS done,
       (SELECT MIN(z.id) FROM quizzes z WHERE z.topic_id = t.id AND z.status = 'published') AS quiz_id,
       (SELECT MAX(a.score) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :u) AS best,
       (SELECT MAX(a.total) FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE z.topic_id = t.id AND a.user_id = :u) AS total,
       COALESCE((SELECT SUM(w.seconds) FROM time_on_task w WHERE w.user_id = :u AND w.topic_id = t.id), 0) AS seconds,
       ${TOPIC_SIZE_SQL}
     FROM topics t WHERE t.course_id = :c AND t.status = 'published' ORDER BY t.position IS NULL, t.position, t.id`,
  );
  const lastOf = d.prepare(
    "SELECT MAX(w.last_at) AS last_at FROM time_on_task w JOIN topics t ON t.id = w.topic_id WHERE w.user_id = ? AND t.course_id = ?",
  );
  const subjects: KidSubject[] = courses.map((c) => ({
    ...c,
    lessons: (lessonsOf.all({ u: userId, c: c.course_id }) as (Omit<KidLesson, "time"> & SizeCols)[]).map((l) => withTime(l, c.grade, c.subject)),
    last_at: (lastOf.get(userId, c.course_id) as { last_at: string | null }).last_at,
  }));
  const all = subjects.flatMap((s) => s.lessons);
  // Stars: one per quiz question answered right (best try), three per finished lesson.
  const stars = all.reduce((n, l) => n + (l.best ?? 0) + (l.done ? 3 : 0), 0);
  // Next lesson: the first unfinished one in the subject worked on most recently.
  const ordered = [...subjects].sort((a, b) => (b.last_at ?? "").localeCompare(a.last_at ?? ""));
  let next: { lesson: KidLesson; subject: KidSubject } | null = null;
  for (const s of ordered) {
    const l = s.lessons.find((x) => !x.done);
    if (l) {
      next = { lesson: l, subject: s };
      break;
    }
  }
  return { subjects, stars, done: all.filter((l) => l.done).length, total: all.length, next };
}

/** One lesson's quiz questions (with answers, for instant feedback) and flashcards, for the kid lesson. */
export async function kidLessonExtras(topicId: number) {
  await connection();
  const d = getDb();
  const quiz = d.prepare("SELECT id FROM quizzes WHERE topic_id = ? AND status = 'published' ORDER BY id LIMIT 1").get(topicId) as { id: number } | undefined;
  const questions = quiz
    ? (d.prepare("SELECT id, prompt, options, correct, explanation FROM quiz_questions WHERE quiz_id = ? ORDER BY position").all(quiz.id) as {
        id: number; prompt: string; options: string; correct: number; explanation: string;
      }[]).map((q) => ({ ...q, options: JSON.parse(q.options) as string[] }))
    : [];
  const cards = (d.prepare("SELECT id, front, back FROM flashcards WHERE topic_id = ? ORDER BY id").all(topicId) as { id: number; front: string; back: string }[]).map((c) => ({ ...c })); // plain objects for client components
  const question = d.prepare("SELECT id FROM questions WHERE topic_id = ? AND status = 'approved' ORDER BY id LIMIT 1").get(topicId) as { id: number } | undefined;
  const course = d.prepare("SELECT c.subject FROM topics t JOIN courses c ON c.id = t.course_id WHERE t.id = ?").get(topicId) as { subject: string | null } | undefined;
  return { quizId: quiz?.id ?? null, questions, cards, questionId: question?.id ?? null, subject: course?.subject ?? null };
}
