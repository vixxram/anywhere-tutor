import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { criminalInvestigation } from "@/content/criminal-investigation";
import type { SeedTopic } from "./types";
import { hashPassword } from "./password";
import { LEGAL_VERSIONS } from "@/content/legal";

// Local SQLite for the prototype. The schema is plain SQL so it can move to
// Postgres (e.g. Supabase) when the pilot needs hosting and accounts.

const DB_PATH = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "app.db");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student','tutor')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL
);
-- What each user agreed to, and when (Data Protection Act 2017: keep proof of consent).
CREATE TABLE IF NOT EXISTS consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  document TEXT NOT NULL CHECK (document IN ('privacy','terms')),
  version TEXT NOT NULL,
  accepted_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  -- Billing (not used yet): the whole-course fee, paid in monthly instalments.
  fee_total_cents INTEGER,
  currency TEXT NOT NULL DEFAULT 'MUR',
  instalment_count INTEGER,
  starts_on TEXT,
  ends_on TEXT
);
CREATE TABLE IF NOT EXISTS enrolments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','withdrawn','completed')),
  enrolled_at TEXT NOT NULL DEFAULT (datetime('now')),
  -- Copied from the course at enrolment so later price changes don't alter a student's plan.
  fee_total_cents INTEGER,
  instalment_count INTEGER,
  UNIQUE (user_id, course_id)
);
-- One row per monthly instalment. Owed whether or not the student attends.
-- Filled in when the payment portal is built.
CREATE TABLE IF NOT EXISTS instalments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  enrolment_id INTEGER NOT NULL REFERENCES enrolments(id) ON DELETE CASCADE,
  number INTEGER NOT NULL,
  due_on TEXT NOT NULL,
  amount_cents INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'due' CHECK (status IN ('due','paid','overdue','waived')),
  paid_at TEXT,
  provider TEXT,
  provider_ref TEXT,
  UNIQUE (enrolment_id, number)
);
CREATE TABLE IF NOT EXISTS topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  slug TEXT NOT NULL UNIQUE,
  course TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published'))
);
CREATE TABLE IF NOT EXISTS subtopics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS authorities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('case','statute')),
  name TEXT NOT NULL,
  citation TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  level TEXT NOT NULL CHECK (level IN ('recall','scenario','exam')),
  prompt TEXT NOT NULL,
  outline TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','approved')),
  source TEXT NOT NULL DEFAULT 'tutor' CHECK (source IN ('tutor','ai','past_paper'))
);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL REFERENCES questions(id),
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answer TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'submitted',
  ai_marking TEXT,
  tutor_notes TEXT,
  feedback TEXT,
  corrected_answer TEXT,
  review_started_at TEXT,
  tutor_seconds INTEGER,
  edited_by_tutor INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  released_at TEXT
);
-- Tutor PDF uploads, turned into draft topics by Claude.
CREATE TABLE IF NOT EXISTS imports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  filename TEXT NOT NULL,
  stored_path TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'processing' CHECK (status IN ('processing','ready','failed')),
  error TEXT,
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  created_by INTEGER NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

let db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (db) return db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(SCHEMA);
  const row = db.prepare("SELECT COUNT(*) AS n FROM courses").get() as { n: number };
  if (row.n === 0) seed(db, criminalInvestigation);
  return db;
}

/** One course for the pilot. Fee and instalments are set when payments are built. */
function seed(d: DatabaseSync, t: SeedTopic) {
  d.exec("BEGIN");
  try {
    const { lastInsertRowid: courseId } = d
      .prepare("INSERT INTO courses (slug, title) VALUES (?, ?)")
      .run("bar-2027", "Bar Exam Preparation, September 2027");
    insertTopic(d, Number(courseId), t, { status: "published", questionStatus: "approved", source: "tutor" });

    // Demo accounts for local testing only. Never set SEED_DEMO_USERS in production.
    if (process.env.SEED_DEMO_USERS === "1") {
      const pw = hashPassword("demo-password");
      const tutor = d
        .prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'tutor')")
        .run("tutor@example.com", "Demo Tutor", pw);
      const student = d
        .prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'student')")
        .run("student@example.com", "Demo Student", pw);
      for (const uid of [tutor.lastInsertRowid, student.lastInsertRowid]) {
        for (const doc of ["privacy", "terms"] as const) {
          d.prepare("INSERT INTO consents (user_id, document, version) VALUES (?, ?, ?)").run(uid, doc, LEGAL_VERSIONS[doc]);
        }
      }
      d.prepare("INSERT INTO enrolments (user_id, course_id) VALUES (?, ?)").run(student.lastInsertRowid, courseId);
      if (t.sampleSubmission) {
        const q = d
          .prepare("SELECT id FROM questions ORDER BY id LIMIT 1 OFFSET ?")
          .get(t.sampleSubmission.questionIndex) as { id: number };
        d.prepare("INSERT INTO submissions (question_id, user_id, answer) VALUES (?, ?, ?)").run(
          q.id,
          student.lastInsertRowid,
          t.sampleSubmission.answer,
        );
      }
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

export function insertTopic(
  d: DatabaseSync,
  courseId: number,
  t: Omit<SeedTopic, "sampleSubmission">,
  opts: { status: "draft" | "published"; questionStatus: "draft" | "approved"; source: "tutor" | "ai" },
): number {
  const { lastInsertRowid } = d
    .prepare("INSERT INTO topics (course_id, slug, course, title, summary, status) VALUES (?, ?, ?, ?, ?, ?)")
    .run(courseId, t.slug, t.course, t.title, t.summary, opts.status);
  const topicId = Number(lastInsertRowid);
  const sub = d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)");
  t.subtopics.forEach((s, i) => sub.run(topicId, i + 1, s.title, s.body));
  const auth = d.prepare("INSERT INTO authorities (topic_id, kind, name, citation, note) VALUES (?, ?, ?, ?, ?)");
  t.authorities.forEach((a) => auth.run(topicId, a.kind, a.name, a.citation, a.note));
  const q = d.prepare("INSERT INTO questions (topic_id, level, prompt, outline, status, source) VALUES (?, ?, ?, ?, ?, ?)");
  t.questions.forEach((x) => q.run(topicId, x.level, x.prompt, x.outline, opts.questionStatus, opts.source));
  return topicId;
}
