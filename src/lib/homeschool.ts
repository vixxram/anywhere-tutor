import "server-only";
import { randomBytes } from "node:crypto";
import { getDb } from "./db";
import { hashPassword } from "./password";
import { recordConsents } from "./auth";
import { localToday } from "./time";
import { lessonsFor, stageForGrade, YEAR_PLANS, type SubjectId } from "@/content/homeschool/index";
import { HOME_SCHOOL_RULES, SUBJECTS } from "@/content/homeschool";
import { familyOwner, familyParents } from "./household";

// Home schooling: a parent makes and runs their children's accounts, installs the
// ready-made programme per subject, and follows every step of the child's work.

/** Whole years from a YYYY-MM-DD birth date to today. Null if unknown. */
export function ageFrom(birthDate: string | null | undefined, today = localToday()): number | null {
  if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return null;
  const [by, bm, bd] = birthDate.split("-").map(Number);
  const [ty, tm, td] = today.split("-").map(Number);
  return ty - by - (tm < bm || (tm === bm && td < bd) ? 1 : 0);
}

/** Children under the age limit never sign in alone; they learn with the parent signed in. */
export function mustLearnWithParent(birthDate: string | null | undefined): boolean {
  const age = ageFrom(birthDate);
  return age !== null && age < HOME_SCHOOL_RULES.aloneFromAge;
}

export const USERNAME_RE = /^[a-z0-9][a-z0-9._-]{2,39}$/;

/**
 * Make a child account run by this parent. The parent's consent covers the child's
 * data (recorded as the child's consent, given by the parent). A child under the age
 * limit gets no usable password.
 */
export function createChild(
  parentIdIn: number,
  c: { name: string; birthDate: string; username: string; password: string | null },
): number {
  const d = getDb();
  const parentId = familyOwner(parentIdIn);
  const canSignIn = !mustLearnWithParent(c.birthDate) && c.password;
  // A random password no one knows: the child can only learn through the parent's "Learn together".
  const hash = hashPassword(canSignIn ? (c.password as string) : randomBytes(24).toString("base64url"));
  d.exec("BEGIN");
  try {
    const id = Number(
      d
        .prepare("INSERT INTO users (email, name, password_hash, role, birth_date, managed_by, notify_email) VALUES (?, ?, ?, 'student', ?, ?, 0)")
        .run(c.username, c.name, hash, c.birthDate, parentId).lastInsertRowid,
    );
    recordConsents(id, ["privacy", "terms"]);
    // Every parent of the home school follows the child (the owner's link is what the answer checks join on).
    for (const p of familyParents(parentId)) d.prepare("INSERT OR IGNORE INTO family_links (parent_id, student_id) VALUES (?, ?)").run(p, id);
    d.exec("COMMIT");
    return id;
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/** Whether this parent runs this child's account. */
export function managesChild(parentId: number, childId: number): boolean {
  return Boolean(getDb().prepare("SELECT 1 FROM users WHERE id = ? AND managed_by = ? AND role = 'student'").get(childId, familyOwner(parentId)));
}

export type FamilyCourse = { id: number; title: string; subject: SubjectId; grade: number; student_id: number };

/** The home school courses a parent runs, with the child each one is for. */
export function familyCourses(parentId: number): FamilyCourse[] {
  return getDb()
    .prepare(
      `SELECT c.id, c.title, c.subject, c.grade, e.user_id AS student_id FROM courses c
       JOIN enrolments e ON e.course_id = c.id AND e.status = 'active'
       WHERE c.family_id = ? AND c.status = 'active' ORDER BY c.grade, c.subject`,
    )
    .all(familyOwner(parentId)) as FamilyCourse[];
}

/**
 * Start a subject for a child: a course of its own, run by the parent, with every
 * lesson of the child's year plan published, its quiz, written question and flashcards.
 * Returns the course id, or the existing one if the child already has the subject.
 */
export function installSubject(parentIdIn: number, childId: number, childName: string, grade: number, subjectId: SubjectId): number {
  const stage = stageForGrade(grade);
  const subject = stage?.subjects.find((s) => s.id === subjectId);
  if (!stage || !subject) throw new Error("That subject is not in the programme for this grade");
  const d = getDb();
  const parentId = familyOwner(parentIdIn);
  const existing = d
    .prepare(
      `SELECT c.id FROM courses c JOIN enrolments e ON e.course_id = c.id AND e.user_id = ?
       WHERE c.family_id = ? AND c.subject = ? AND c.grade = ? AND c.status = 'active'`,
    )
    .get(childId, parentId, subjectId, grade) as { id: number } | undefined;
  if (existing) return existing.id;

  const name = SUBJECTS[subjectId].name;
  d.exec("BEGIN");
  try {
    const courseId = Number(
      d
        .prepare("INSERT INTO courses (slug, title, course_type, family_id, grade, subject) VALUES (?, ?, 'homeschool', ?, ?, ?)")
        .run(`hs-${childId}-${subjectId}-g${grade}-${randomBytes(3).toString("hex")}`, `Grade ${grade} ${name} · ${childName}`, parentId, grade, subjectId)
        .lastInsertRowid,
    );
    d.prepare("INSERT INTO enrolments (user_id, course_id) VALUES (?, ?)").run(childId, courseId);
    addMissingLessons(courseId, grade, subjectId);
    d.prepare("UPDATE courses SET programme_size = ? WHERE id = ?").run(PROGRAMME_SIZE, courseId);
    d.exec("COMMIT");
    return courseId;
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/**
 * Put every lesson of the year plan that a family course does not have yet into it,
 * and keep each lesson's term and place in the year up to date. Lessons are matched
 * by their programme id (in the topic slug), so a child's work is never touched.
 * Returns how many lessons were added. Call inside a transaction.
 */
function addMissingLessons(courseId: number, grade: number, subjectId: SubjectId): number {
  const d = getDb();
  const name = SUBJECTS[subjectId].name;
  const have = new Map(
    (d.prepare("SELECT id, slug FROM topics WHERE course_id = ?").all(courseId) as { id: number; slug: string }[]).map((r) => [r.slug, r.id]),
  );
  const topic = d.prepare("INSERT INTO topics (course_id, slug, course, title, summary, status, term, position) VALUES (?, ?, ?, ?, ?, 'published', ?, ?)");
  const place = d.prepare("UPDATE topics SET term = ?, position = ? WHERE id = ?");
  const sub = d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)");
  const fact = d.prepare("INSERT INTO authorities (topic_id, kind, name, citation, note) VALUES (?, 'source', ?, '', ?)");
  const question = d.prepare("INSERT INTO questions (topic_id, level, prompt, outline, status, source) VALUES (?, 'exam', ?, ?, 'approved', 'tutor')");
  const quiz = d.prepare("INSERT INTO quizzes (course_id, topic_id, title, description, status) VALUES (?, ?, ?, ?, 'published')");
  const quizQ = d.prepare("INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct, explanation) VALUES (?, ?, ?, ?, ?, ?)");
  const card = d.prepare("INSERT INTO flashcards (course_id, topic_id, front, back) VALUES (?, ?, ?, ?)");
  let added = 0;
  for (const { lesson: l, term, position } of lessonsFor(grade, subjectId)) {
    const slug = `hs-${courseId}-${l.id}`;
    const found = have.get(slug);
    if (found) {
      place.run(term, position, found);
      continue;
    }
    const topicId = Number(topic.run(courseId, slug, name, l.title, l.summary, term, position).lastInsertRowid);
    l.sections.forEach((s, i) => sub.run(topicId, i + 1, s.title, s.body));
    for (const f of l.facts) fact.run(topicId, f.name, f.note);
    question.run(topicId, l.written.prompt, l.written.outline);
    const quizId = Number(quiz.run(courseId, topicId, `${l.title}: quick quiz`, `Grade ${l.grade} · ${l.quiz.length} questions`).lastInsertRowid);
    l.quiz.forEach((q, i) => quizQ.run(quizId, i + 1, q.q, JSON.stringify(q.options), q.answer, q.why));
    for (const [front, back] of l.cards) card.run(courseId, topicId, front, back);
    added++;
  }
  return added;
}

/** How many lessons the programme has, so syncing runs only after the programme grows. */
const PROGRAMME_SIZE = String(
  Object.entries(YEAR_PLANS).reduce(
    (n, [g, plan]) => n + Object.keys(plan).reduce((m, s) => m + lessonsFor(Number(g), s as SubjectId).length, 0),
    0,
  ),
);
const synced = new Set<number>();

/**
 * Bring a child's home school courses up to the current programme: new lessons appear
 * in the year plan when they are written, without the parent doing anything. Runs at
 * most once per child per server start; never throws, so learning is not blocked.
 */
export function syncChildLessons(childId: number) {
  if (synced.has(childId)) return;
  synced.add(childId);
  const d = getDb();
  try {
    const courses = d
      .prepare(
        `SELECT c.id, c.grade, c.subject FROM courses c JOIN enrolments e ON e.course_id = c.id AND e.user_id = ?
         WHERE c.course_type = 'homeschool' AND c.status = 'active' AND c.grade IS NOT NULL AND c.subject IS NOT NULL
           AND COALESCE(c.programme_size, '') <> ?`,
      )
      .all(childId, PROGRAMME_SIZE) as { id: number; grade: number; subject: SubjectId }[];
    for (const c of courses) {
      d.exec("BEGIN");
      try {
        addMissingLessons(c.id, c.grade, c.subject);
        d.prepare("UPDATE courses SET programme_size = ? WHERE id = ?").run(PROGRAMME_SIZE, c.id);
        d.exec("COMMIT");
      } catch (e) {
        d.exec("ROLLBACK");
        throw e;
      }
    }
  } catch (e) {
    synced.delete(childId);
    console.error("Could not sync home school lessons", e);
  }
}

// ---------- Activity, for the parent's detailed progress view ----------

export type ActivityKind = "lesson" | "quiz" | "answer" | "cards" | "ask" | "done";

/** Record one thing a learner did. Never throws: progress tracking must not break learning. */
export function logActivity(
  userId: number,
  a: { kind: ActivityKind; courseId?: number | null; topicId?: number | null; detail?: string; score?: number | null; total?: number | null },
) {
  try {
    getDb()
      .prepare("INSERT INTO activity_events (user_id, course_id, topic_id, kind, detail, score, total) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(userId, a.courseId ?? null, a.topicId ?? null, a.kind, (a.detail ?? "").slice(0, 300), a.score ?? null, a.total ?? null);
  } catch (e) {
    console.error("Could not log activity", e);
  }
}

/** The longest a single heartbeat may add, so a tab left open does not count as study. */
export const HEARTBEAT_SECONDS = 30;

/**
 * Add active time on a lesson. The first beat of a visit (none in the last 30 minutes)
 * also logs "opened lesson" on the timeline.
 */
export function addLessonTime(userId: number, topicId: number, courseId: number, title: string, seconds: number) {
  const d = getDb();
  const s = Math.max(0, Math.min(HEARTBEAT_SECONDS, Math.round(seconds)));
  const recent = d
    .prepare("SELECT 1 FROM time_on_task WHERE user_id = ? AND topic_id = ? AND last_at >= datetime('now', '-30 minutes')")
    .get(userId, topicId);
  if (!recent) logActivity(userId, { kind: "lesson", courseId, topicId, detail: title });
  d.prepare(
    `INSERT INTO time_on_task (user_id, topic_id, day, seconds) VALUES (?, ?, ?, ?)
     ON CONFLICT (user_id, topic_id, day) DO UPDATE SET seconds = seconds + excluded.seconds, last_at = datetime('now')`,
  ).run(userId, topicId, localToday(), s);
}
