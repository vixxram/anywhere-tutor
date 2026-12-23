import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { getDb } from "./db";
import { hashPassword } from "./password";
import { recordConsents } from "./auth";
import { localToday } from "./time";
import { EXAM_GRADE, EXAM_PROGRAMMES, hasSyllabus, lessonsFor, stageForGrade, syllabusOptions, type HsLesson, type SubjectId } from "@/content/homeschool/index";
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
    applySyllabus(courseId, grade, subjectId);
    d.prepare("UPDATE courses SET programme_size = ? WHERE id = ?").run(PROGRAMME_VERSION, courseId);
    d.exec("COMMIT");
    return courseId;
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/** A fingerprint of a lesson's content, to tell when the programme has improved it. */
function lessonHash(l: HsLesson): string {
  return createHash("sha1").update(JSON.stringify(l)).digest("hex").slice(0, 16);
}

/** A fingerprint of the whole programme, so courses are only checked after it changes. */
const PROGRAMME_VERSION = createHash("sha1")
  .update(JSON.stringify(syllabusOptions().map((o) => lessonsFor(o.grade, o.subject).map((x) => lessonHash(x.lesson)))))
  .digest("hex")
  .slice(0, 16);

/**
 * Bring a course up to its ready-made syllabus (grade and subject): add lessons it does
 * not have yet, keep each lesson's term and place in the year up to date, and fold
 * improved notes, quiz questions, flashcards and practice questions into lessons that
 * nobody has edited. Lessons are matched by their programme id (in the topic slug);
 * a learner's work is never touched, and nothing is deleted. Call inside a transaction.
 */
export function applySyllabus(courseId: number, grade: number, subjectId: SubjectId): { added: number; updated: number } {
  const d = getDb();
  const name = SUBJECTS[subjectId].name;
  const have = new Map(
    (d.prepare("SELECT id, slug, content_hash FROM topics WHERE course_id = ?").all(courseId) as { id: number; slug: string; content_hash: string | null }[]).map(
      (r) => [r.slug, r],
    ),
  );
  const topic = d.prepare(
    "INSERT INTO topics (course_id, slug, course, title, summary, status, term, position, content_hash) VALUES (?, ?, ?, ?, ?, 'published', ?, ?, ?)",
  );
  const place = d.prepare("UPDATE topics SET term = ?, position = ? WHERE id = ?");
  let added = 0;
  let updated = 0;
  for (const { lesson: l, term, position } of lessonsFor(grade, subjectId)) {
    const slug = `hs-${courseId}-${l.id}`;
    const hash = lessonHash(l);
    const found = have.get(slug);
    if (!found) {
      const topicId = Number(topic.run(courseId, slug, name, l.title, l.summary, term, position, hash).lastInsertRowid);
      fillLesson(courseId, topicId, l);
      added++;
      continue;
    }
    place.run(term, position, found.id);
    // A null hash means someone edited the lesson by hand: leave it as they made it.
    if (found.content_hash && found.content_hash !== hash) {
      d.prepare("UPDATE topics SET title = ?, summary = ?, content_hash = ? WHERE id = ?").run(l.title, l.summary, hash, found.id);
      fillLesson(courseId, found.id, l);
      updated++;
    }
  }
  return { added, updated };
}

/**
 * Put a lesson's content into a topic. Safe to run again on a topic that already has
 * older content: sections are matched by title, facts by name, quiz questions, written
 * questions and flashcards by their text; matches are updated and the rest added.
 */
function fillLesson(courseId: number, topicId: number, l: HsLesson) {
  const d = getDb();
  const subs = d.prepare("SELECT id, title FROM subtopics WHERE topic_id = ?").all(topicId) as { id: number; title: string }[];
  l.sections.forEach((s, i) => {
    const m = subs.find((x) => x.title === s.title);
    if (m) d.prepare("UPDATE subtopics SET position = ?, body = ? WHERE id = ?").run(i + 1, s.body, m.id);
    else d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)").run(topicId, i + 1, s.title, s.body);
  });
  const facts = d.prepare("SELECT id, name FROM authorities WHERE topic_id = ?").all(topicId) as { id: number; name: string }[];
  for (const f of l.facts) {
    const m = facts.find((x) => x.name === f.name);
    if (m) d.prepare("UPDATE authorities SET note = ? WHERE id = ?").run(f.note, m.id);
    else d.prepare("INSERT INTO authorities (topic_id, kind, name, citation, note) VALUES (?, 'source', ?, '', ?)").run(topicId, f.name, f.note);
  }
  const written = [l.written, ...(l.practice ?? [])];
  const qs = d.prepare("SELECT id, prompt FROM questions WHERE topic_id = ?").all(topicId) as { id: number; prompt: string }[];
  for (const w of written) {
    const m = qs.find((x) => x.prompt === w.prompt);
    if (m) d.prepare("UPDATE questions SET outline = ? WHERE id = ?").run(w.outline, m.id);
    else d.prepare("INSERT INTO questions (topic_id, level, prompt, outline, status, source) VALUES (?, 'exam', ?, ?, 'approved', 'tutor')").run(topicId, w.prompt, w.outline);
  }
  let quiz = d.prepare("SELECT id FROM quizzes WHERE topic_id = ? ORDER BY id LIMIT 1").get(topicId) as { id: number } | undefined;
  if (!quiz) {
    quiz = { id: Number(d.prepare("INSERT INTO quizzes (course_id, topic_id, title, description, status) VALUES (?, ?, ?, ?, 'published')").run(courseId, topicId, `${l.title}: quick quiz`, "").lastInsertRowid) };
  }
  d.prepare("UPDATE quizzes SET title = ?, description = ? WHERE id = ?").run(`${l.title}: quick quiz`, `${l.grade ? `Grade ${l.grade} · ` : ""}${l.quiz.length} questions`, quiz.id);
  const qq = d.prepare("SELECT id, prompt FROM quiz_questions WHERE quiz_id = ?").all(quiz.id) as { id: number; prompt: string }[];
  l.quiz.forEach((q, i) => {
    const m = qq.find((x) => x.prompt === q.q);
    if (m) d.prepare("UPDATE quiz_questions SET position = ?, options = ?, correct = ?, explanation = ? WHERE id = ?").run(i + 1, JSON.stringify(q.options), q.answer, q.why, m.id);
    else d.prepare("INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct, explanation) VALUES (?, ?, ?, ?, ?, ?)").run(quiz.id, i + 1, q.q, JSON.stringify(q.options), q.answer, q.why);
  });
  const cards = d.prepare("SELECT id, front FROM flashcards WHERE topic_id = ?").all(topicId) as { id: number; front: string }[];
  for (const [front, back] of l.cards) {
    const m = cards.find((x) => x.front === front);
    if (m) d.prepare("UPDATE flashcards SET back = ? WHERE id = ?").run(back, m.id);
    else d.prepare("INSERT INTO flashcards (course_id, topic_id, front, back) VALUES (?, ?, ?, ?)").run(courseId, topicId, front, back);
  }
}

/**
 * Start a tutor's (or owner's) course from a ready-made syllabus: records the grade and
 * subject on the course and puts in the year's lessons. Running it again adds what is new.
 */
export function adoptSyllabus(courseId: number, grade: number, subjectId: SubjectId) {
  const d = getDb();
  d.exec("BEGIN");
  try {
    d.prepare("UPDATE courses SET grade = ?, subject = ?, programme_size = ? WHERE id = ?").run(grade, subjectId, PROGRAMME_VERSION, courseId);
    // An exam course is taught as its own kind of course (e.g. language), whatever the course was made as.
    const examType = grade === EXAM_GRADE ? EXAM_PROGRAMMES[subjectId]?.courseType : undefined;
    if (examType) d.prepare("UPDATE courses SET course_type = ? WHERE id = ?").run(examType, courseId);
    const r = applySyllabus(courseId, grade, subjectId);
    d.exec("COMMIT");
    return r;
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/** Parse a "grade:subject" choice from a ready-made syllabus picker. */
export function parseSyllabusChoice(raw: FormDataEntryValue | null): { grade: number; subject: SubjectId } | null {
  const m = /^(\d{1,2}):([a-z_]+)$/.exec(String(raw ?? ""));
  if (!m) return null;
  const grade = Number(m[1]);
  const subject = m[2] as SubjectId;
  return hasSyllabus(grade, subject) ? { grade, subject } : null;
}

let syncedAll = false;

/**
 * After a new version of the programme is deployed, bring every course that follows a
 * ready-made syllabus (home school or tutor) up to date. Runs once per server start;
 * never throws, so pages still load if it fails.
 */
export function syncSyllabusCourses() {
  if (syncedAll) return;
  syncedAll = true;
  const d = getDb();
  try {
    const courses = d
      .prepare(
        `SELECT id, grade, subject FROM courses
         WHERE status = 'active' AND grade IS NOT NULL AND subject IS NOT NULL AND COALESCE(programme_size, '') <> ?`,
      )
      .all(PROGRAMME_VERSION) as { id: number; grade: number; subject: SubjectId }[];
    for (const c of courses) {
      if (!hasSyllabus(c.grade, c.subject)) continue;
      d.exec("BEGIN");
      try {
        applySyllabus(c.id, c.grade, c.subject);
        d.prepare("UPDATE courses SET programme_size = ? WHERE id = ?").run(PROGRAMME_VERSION, c.id);
        d.exec("COMMIT");
      } catch (e) {
        d.exec("ROLLBACK");
        throw e;
      }
    }
  } catch (e) {
    syncedAll = false;
    console.error("Could not sync ready-made syllabus courses", e);
  }
}

/** Kept for callers that sync one child: the whole sync is cheap and runs once. */
export function syncChildLessons(childId: number) {
  void childId;
  syncSyllabusCourses();
}

// ---------- Activity, for the parent's detailed progress view ----------

export type ActivityKind = "lesson" | "quiz" | "answer" | "cards" | "ask" | "done" | "steps";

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
