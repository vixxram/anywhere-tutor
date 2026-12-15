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

// On a host that deploys each release into a new folder (e.g. Hostinger), set DATA_DIR
// to a folder outside the release so the database and uploads survive redeploys.
export const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const DB_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, "app.db");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('student','tutor','owner')),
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
  kind TEXT NOT NULL CHECK (kind IN ('case','statute','source')),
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
-- Recorded live classes. Transcripts become part of the topic's AI library,
-- because about half of what the tutor teaches is said in class, not in the notes.
CREATE TABLE IF NOT EXISTS recordings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  recorded_on TEXT,
  video_url TEXT,
  transcript TEXT NOT NULL DEFAULT '',
  include_in_ai INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Timed mock papers in the exam format: answer N of the questions.
CREATE TABLE IF NOT EXISTS mock_papers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  title TEXT NOT NULL,
  instructions TEXT NOT NULL DEFAULT '',
  duration_minutes INTEGER NOT NULL,
  answers_required INTEGER NOT NULL DEFAULT 4,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS mock_paper_questions (
  paper_id INTEGER NOT NULL REFERENCES mock_papers(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES questions(id),
  position INTEGER NOT NULL,
  PRIMARY KEY (paper_id, question_id)
);
CREATE TABLE IF NOT EXISTS mock_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  paper_id INTEGER NOT NULL REFERENCES mock_papers(id),
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  started_at TEXT NOT NULL,
  deadline_at TEXT NOT NULL,
  submitted_at TEXT,
  late INTEGER NOT NULL DEFAULT 0
);
-- One row per Claude API call, so the tutor can see what the AI costs.
CREATE TABLE IF NOT EXISTS ai_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  task TEXT NOT NULL,
  model TEXT NOT NULL,
  input_tokens INTEGER NOT NULL,
  output_tokens INTEGER NOT NULL,
  cache_read_tokens INTEGER NOT NULL DEFAULT 0,
  cache_write_tokens INTEGER NOT NULL DEFAULT 0,
  est_cost_usd REAL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Study helper questions, counted for the per-student daily limit.
CREATE TABLE IF NOT EXISTS helper_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- One-time password reset links. Only the hash of the token is stored.
-- requested_at without a token: a student asked for a reset and the tutor should issue a link.
CREATE TABLE IF NOT EXISTS password_resets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE,
  expires_at TEXT,
  used_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Failed sign-ins, to slow down password guessing.
CREATE TABLE IF NOT EXISTS login_failures (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS login_failures_email ON login_failures (email, created_at);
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
-- Classrooms: groups of students inside a course, each with its own schedule,
-- live class link and join code. A student is in at most one classroom per course.
CREATE TABLE IF NOT EXISTS classrooms (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  name TEXT NOT NULL,
  schedule TEXT NOT NULL DEFAULT '',
  meeting_url TEXT,
  signup_code TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','archived')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE UNIQUE INDEX IF NOT EXISTS classrooms_signup_code ON classrooms (signup_code COLLATE NOCASE) WHERE signup_code IS NOT NULL;
CREATE TABLE IF NOT EXISTS classroom_members (
  classroom_id INTEGER NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  added_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (classroom_id, user_id)
);
-- Files tutors share with students. 'view' files open in the browser only;
-- 'download' files can be saved. classroom_id NULL means the whole course.
CREATE TABLE IF NOT EXISTS materials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  classroom_id INTEGER REFERENCES classrooms(id) ON DELETE SET NULL,
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  filename TEXT NOT NULL,
  stored_path TEXT NOT NULL,
  mime TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  access TEXT NOT NULL DEFAULT 'view' CHECK (access IN ('view','download')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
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
  migrate(db);
  const row = db.prepare("SELECT COUNT(*) AS n FROM courses").get() as { n: number };
  if (row.n === 0) seed(db, criminalInvestigation);
  return db;
}

/** Columns added after a table was first created. Safe to run on every start. */
function migrate(d: DatabaseSync) {
  const addColumn = (table: string, column: string, ddl: string) => {
    const cols = d.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
    if (!cols.some((c) => c.name === column)) d.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
  };
  // Answers written inside a timed mock paper.
  addColumn("submissions", "mock_attempt_id", "mock_attempt_id INTEGER REFERENCES mock_attempts(id)");
  // The tutor's own mark out of 100, set when releasing feedback.
  addColumn("submissions", "final_mark", "final_mark INTEGER");
  // 'notes' (a topic's notes) or 'past_paper' (a past exam paper).
  addColumn("imports", "kind", "kind TEXT NOT NULL DEFAULT 'notes'");
  // For questions from a past paper, e.g. "Bar Exam 2023, Criminal Law, Q3".
  addColumn("questions", "paper_label", "paper_label TEXT");
  addColumn("questions", "import_id", "import_id INTEGER REFERENCES imports(id) ON DELETE SET NULL");
  // What an import produced, shown in the imports list.
  addColumn("imports", "summary", "summary TEXT");

  // Widened CHECK constraints: the owner role, and 'source' library items for non-law courses.
  rebuildTable(d, "users", "'owner'");
  rebuildTable(d, "authorities", "'source'");

  // Several courses, each with its own type, tutor and join code.
  addColumn("courses", "course_type", "course_type TEXT NOT NULL DEFAULT 'bar_exam'");
  addColumn("courses", "signup_code", "signup_code TEXT");
  addColumn("courses", "tutor_id", "tutor_id INTEGER REFERENCES users(id) ON DELETE SET NULL");
  addColumn("courses", "status", "status TEXT NOT NULL DEFAULT 'active'");
  d.exec("CREATE UNIQUE INDEX IF NOT EXISTS courses_signup_code ON courses (signup_code COLLATE NOCASE) WHERE signup_code IS NOT NULL");
  addColumn("imports", "course_id", "course_id INTEGER REFERENCES courses(id)");
  addColumn("ai_usage", "course_id", "course_id INTEGER");
  // Photo transcriptions wait here (JSON) until the tutor adds or discards them.
  addColumn("imports", "result", "result TEXT");
  addColumn("imports", "resolved_at", "resolved_at TEXT");
}

/**
 * SQLite can't change a CHECK constraint in place, so copy the table into a new one
 * built from the current SCHEMA when its stored definition lacks `marker`.
 */
function rebuildTable(d: DatabaseSync, table: string, marker: string) {
  const row = d.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?").get(table) as { sql: string } | undefined;
  if (!row || row.sql.includes(marker)) return;
  const create = new RegExp(`CREATE TABLE IF NOT EXISTS ${table} \\([\\s\\S]*?\\n\\);`).exec(SCHEMA)?.[0];
  if (!create) throw new Error(`No schema for ${table}`);
  const cols = (d.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[]).map((c) => c.name).join(", ");
  d.exec("PRAGMA foreign_keys = OFF;");
  d.exec("BEGIN");
  try {
    d.exec(create.replace(`CREATE TABLE IF NOT EXISTS ${table} (`, `CREATE TABLE ${table}__new (`));
    d.exec(`INSERT INTO ${table}__new (${cols}) SELECT ${cols} FROM ${table}`);
    d.exec(`DROP TABLE ${table}`);
    d.exec(`ALTER TABLE ${table}__new RENAME TO ${table}`);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  } finally {
    d.exec("PRAGMA foreign_keys = ON;");
  }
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
      const owner = d
        .prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, 'owner')")
        .run("owner@example.com", "Demo Owner", pw);
      for (const uid of [tutor.lastInsertRowid, student.lastInsertRowid, owner.lastInsertRowid]) {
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
