import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { criminalInvestigation } from "@/content/criminal-investigation";
import type { SeedTopic } from "./types";
import { hashPassword } from "./password";
import { LEGAL_VERSIONS } from "@/content/legal";
import { EXTRA_SCHEMA } from "./schema-extra";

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
  role TEXT NOT NULL CHECK (role IN ('student','tutor','owner','parent')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  -- Columns added later are listed here too, so a rebuild of this table keeps them.
  phone TEXT,
  notify_email INTEGER NOT NULL DEFAULT 1,
  notify_whatsapp INTEGER NOT NULL DEFAULT 0,
  calendar_token TEXT,
  weekly_goal INTEGER NOT NULL DEFAULT 4,
  -- A learner's code that a parent enters to link to their account.
  family_code TEXT,
  -- Home schooling: a child account made and run by a parent. Children sign in with a
  -- username (stored in email, never containing @); under 8 they learn only with the parent.
  birth_date TEXT,
  managed_by INTEGER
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
-- Live class sessions of a classroom, for reminders and the attendance register.
CREATE TABLE IF NOT EXISTS class_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classroom_id INTEGER NOT NULL REFERENCES classrooms(id) ON DELETE CASCADE,
  starts_at TEXT NOT NULL, -- UTC ISO time
  duration_minutes INTEGER NOT NULL DEFAULT 60,
  title TEXT NOT NULL DEFAULT '',
  cancelled INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS class_sessions_room ON class_sessions (classroom_id, starts_at);
-- The register. 'present' may also be set automatically when a learner joins the live class from the app.
CREATE TABLE IF NOT EXISTS attendance (
  session_id INTEGER NOT NULL REFERENCES class_sessions(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('present','late','absent','excused')),
  source TEXT NOT NULL DEFAULT 'tutor' CHECK (source IN ('tutor','joined')),
  marked_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (session_id, user_id)
);
-- Quick quizzes: multiple choice, marked instantly against the tutor's answer key.
CREATE TABLE IF NOT EXISTS quizzes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS quiz_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  prompt TEXT NOT NULL,
  options TEXT NOT NULL, -- JSON array of strings
  correct INTEGER NOT NULL, -- index into options
  explanation TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  answers TEXT NOT NULL, -- JSON object: question id -> chosen option index
  score INTEGER NOT NULL,
  total INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Class noticeboard: learners' questions, replies, and tutor notices.
-- classroom_id NULL means the whole course can see it.
CREATE TABLE IF NOT EXISTS board_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  classroom_id INTEGER REFERENCES classrooms(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id INTEGER REFERENCES board_posts(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'question' CHECK (kind IN ('question','notice','reply')),
  body TEXT NOT NULL,
  pinned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS board_posts_course ON board_posts (course_id, parent_id, created_at);
-- Personal study plan: the learner's exam date and which topics they have covered.
CREATE TABLE IF NOT EXISTS study_plans (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  exam_on TEXT NOT NULL,
  revision_weeks INTEGER NOT NULL DEFAULT 2,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, course_id)
);
CREATE TABLE IF NOT EXISTS study_done (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  done_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, topic_id)
);
-- Reminders and alerts. Shown in the app, and sent by email / WhatsApp when those are set up.
-- dedupe_key stops the same reminder being created twice.
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  url TEXT,
  dedupe_key TEXT UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  read_at TEXT,
  email_status TEXT, -- NULL: not tried yet; 'sent', 'failed', 'off'
  whatsapp_status TEXT
);
CREATE INDEX IF NOT EXISTS notifications_user ON notifications (user_id, created_at);
-- Online payments of instalments through the payment provider.
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  instalment_id INTEGER NOT NULL REFERENCES instalments(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  merchant_ref TEXT NOT NULL UNIQUE,
  checkout_id TEXT,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'started' CHECK (status IN ('started','paid','failed','cancelled')),
  result_code TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  completed_at TEXT
);
-- Flashcards written by the tutor, per topic (topic_id NULL: the whole course).
CREATE TABLE IF NOT EXISTS flashcards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
  front TEXT NOT NULL,
  back TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS flashcards_course ON flashcards (course_id, topic_id);
-- Each learner's spaced review of a card: box 0..5 (Leitner), next due day (local date).
CREATE TABLE IF NOT EXISTS flashcard_reviews (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_id INTEGER NOT NULL REFERENCES flashcards(id) ON DELETE CASCADE,
  box INTEGER NOT NULL DEFAULT 0,
  due_on TEXT NOT NULL,
  reps INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  reviewed_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, card_id)
);
-- One row per learner per local day they studied, for streaks and the weekly goal.
CREATE TABLE IF NOT EXISTS study_days (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  actions INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (user_id, day)
);
-- A learner's private notes on a topic. Only they can see them.
CREATE TABLE IF NOT EXISTS topic_notes (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, topic_id)
);
-- Homework set by the tutor, with a due date. kind says what "done" means:
-- quiz (an attempt), question (an answer), topic (marked studied), task (the learner ticks it).
CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  classroom_id INTEGER REFERENCES classrooms(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('quiz','question','topic','task')),
  ref_id INTEGER,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL DEFAULT '',
  due_on TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS assignment_done (
  assignment_id INTEGER NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  done_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (assignment_id, user_id)
);
-- Retries of quiz questions a learner got wrong ("Review my mistakes").
CREATE TABLE IF NOT EXISTS quiz_retries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id INTEGER NOT NULL REFERENCES quiz_questions(id) ON DELETE CASCADE,
  chosen INTEGER NOT NULL,
  correct INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS quiz_retries_user ON quiz_retries (user_id, question_id, created_at);
-- A parent linked to a learner (the learner shares their family code). Read-only view.
CREATE TABLE IF NOT EXISTS family_links (
  parent_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (parent_id, student_id)
);
-- Home schooling run by two parents: the partner shares the owner's home school (its
-- children, courses and answers to check). A parent belongs to at most one household.
CREATE TABLE IF NOT EXISTS family_partners (
  partner_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- One-time codes an owner gives their partner to join the home school.
CREATE TABLE IF NOT EXISTS partner_codes (
  owner_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  code TEXT NOT NULL UNIQUE COLLATE NOCASE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Private messages: one conversation per learner per course, between the learner,
-- their linked parents and the course's tutor (and the owner).
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sender_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS messages_thread ON messages (course_id, student_id, id);
-- The last message each reader has seen in a conversation.
CREATE TABLE IF NOT EXISTS message_reads (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER NOT NULL,
  student_id INTEGER NOT NULL,
  last_read_id INTEGER NOT NULL,
  PRIMARY KEY (user_id, course_id, student_id)
);
-- Scanned pages (notes or written work) shared between a learner and their tutor.
-- student_id is the learner the scan belongs to. A learner's own scan is private
-- until shared = 1; a tutor's scan for a learner is always visible to that learner.
-- Feedback: the first marking (review) is for the tutor only; the learner sees only
-- the feedback the tutor released.
CREATE TABLE IF NOT EXISTS scans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER NOT NULL REFERENCES courses(id),
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  question_id INTEGER REFERENCES questions(id) ON DELETE SET NULL,
  student_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL DEFAULT 'work' CHECK (kind IN ('work','notes')),
  title TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  shared INTEGER NOT NULL DEFAULT 0,
  pages_dir TEXT NOT NULL,
  page_count INTEGER NOT NULL,
  pdf_bytes INTEGER NOT NULL DEFAULT 0,
  feedback_status TEXT NOT NULL DEFAULT 'none' CHECK (feedback_status IN ('none','requested','drafted','released')),
  review TEXT,
  review_error TEXT,
  feedback TEXT,
  final_mark INTEGER,
  reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  requested_at TEXT,
  released_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS scans_course ON scans (course_id, feedback_status);
CREATE INDEX IF NOT EXISTS scans_student ON scans (student_id, created_at);
-- A tutor's saved marking comments, inserted into notes with one tap.
-- Home schooling: what a learner did, when, for the parent's detailed progress view.
-- kind: lesson (opened), quiz, answer, cards, ask, done (lesson marked finished).
CREATE TABLE IF NOT EXISTS activity_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER,
  topic_id INTEGER REFERENCES topics(id) ON DELETE SET NULL,
  kind TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  score INTEGER,
  total INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS activity_events_user ON activity_events (user_id, created_at);
-- Seconds a learner spent with a lesson open and active, per local day.
CREATE TABLE IF NOT EXISTS time_on_task (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  day TEXT NOT NULL,
  seconds INTEGER NOT NULL DEFAULT 0,
  last_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, topic_id, day)
);
-- Every question a child asked the child-safe Ask helper and what it answered.
-- The child's parents can read all of it. blocked: the question or answer was stopped.
CREATE TABLE IF NOT EXISTS ask_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER,
  question TEXT NOT NULL,
  answer TEXT NOT NULL DEFAULT '',
  blocked INTEGER NOT NULL DEFAULT 0,
  reason TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS ask_log_user ON ask_log (user_id, created_at);
CREATE TABLE IF NOT EXISTS comment_bank (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Prof Lakaz: a child's plan (one per child), run by the parent who manages the child.
CREATE TABLE IF NOT EXISTS steps_plans (
  child_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  grade INTEGER NOT NULL, -- level index for the child's school grade (content/steps/levels.ts)
  pace TEXT NOT NULL DEFAULT 'standard',
  starts_on TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- Where the child is in each subject. status: placing (level check to do), active, paused.
-- placement: the rounds of the level check so far, as JSON.
CREATE TABLE IF NOT EXISTS steps_tracks (
  child_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  level INTEGER NOT NULL,
  step INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'placing',
  start_level INTEGER,
  start_step INTEGER,
  placement TEXT NOT NULL DEFAULT '[]',
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (child_id, subject)
);
-- One worksheet. The questions are made again from the seed. answers: first try, JSON.
CREATE TABLE IF NOT EXISTS steps_sheets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  child_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  level INTEGER NOT NULL,
  step INTEGER NOT NULL,
  kind TEXT NOT NULL,
  seed INTEGER NOT NULL,
  answers TEXT,
  score INTEGER,
  total INTEGER,
  seconds INTEGER,
  passed INTEGER,
  reason TEXT,
  day TEXT, -- local day it was finished
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  finished_at TEXT
);
CREATE INDEX IF NOT EXISTS steps_sheets_child ON steps_sheets (child_id, subject, finished_at);
-- ACCA school (content in src/content/acca). A learner opens it at sign-up or from Learn.
CREATE TABLE IF NOT EXISTS acca_learners (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS acca_papers (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paper TEXT NOT NULL,
  exam_on TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, paper)
);
-- Every practice answer. qkey is "<paper>.<unit>.<n>", or "<paper>.<unit>~<name>" for a calculation.
CREATE TABLE IF NOT EXISTS acca_answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paper TEXT NOT NULL,
  unit TEXT NOT NULL,
  qkey TEXT NOT NULL,
  correct INTEGER NOT NULL,
  day TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS acca_answers_user ON acca_answers (user_id, day);
-- Where each question stands for a learner, and when to show it again.
CREATE TABLE IF NOT EXISTS acca_items (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  qkey TEXT NOT NULL,
  paper TEXT NOT NULL,
  unit TEXT NOT NULL,
  streak INTEGER NOT NULL,
  last_correct INTEGER NOT NULL,
  due_on TEXT NOT NULL,
  PRIMARY KEY (user_id, qkey)
);
CREATE TABLE IF NOT EXISTS acca_mocks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  paper TEXT NOT NULL,
  minutes INTEGER NOT NULL,
  -- JSON: [{key, seed, options}] in the order shown; the answers are never sent before the end.
  questions TEXT NOT NULL,
  -- JSON: the option picked for each question, or null.
  picked TEXT,
  score INTEGER,
  total INTEGER NOT NULL,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  -- 1 to 10 for a numbered mock, null for a random one.
  number INTEGER,
  -- 1 when each answer is shown at once and there is no clock.
  instant INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS acca_listens (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  episode TEXT NOT NULL,
  done_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, episode)
);
-- Mauritian School (content in src/content/school): work done while signed in. Visitors keep theirs in the browser.
CREATE TABLE IF NOT EXISTS school_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  grade INTEGER NOT NULL,
  subject TEXT NOT NULL,
  chapter TEXT NOT NULL,
  title TEXT NOT NULL,
  right INTEGER NOT NULL,
  total INTEGER NOT NULL,
  xp INTEGER NOT NULL,
  day TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS school_events_user ON school_events (user_id, id);
-- How the latest answers on each chapter went ("<grade>.<subject>.<chapter>").
CREATE TABLE IF NOT EXISTS school_topics (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  title TEXT NOT NULL,
  right REAL NOT NULL,
  total REAL NOT NULL,
  PRIMARY KEY (user_id, topic)
);
-- Questions answered wrongly and not yet right since. The seed rebuilds a made question.
CREATE TABLE IF NOT EXISTS school_wrong (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  qkey TEXT NOT NULL,
  seed INTEGER,
  PRIMARY KEY (user_id, qkey)
);
`;

let db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (db) return db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(SCHEMA);
  db.exec(EXTRA_SCHEMA);
  migrate(db);
  const row = db.prepare("SELECT COUNT(*) AS n FROM courses").get() as { n: number };
  if (row.n === 0) seed(db, criminalInvestigation);
  return db;
}

/** Columns added after a table was first created. Safe to run on every start. */
function migrate(d: DatabaseSync) {
  const addColumn = (table: string, column: string, ddl: string) => {
    const cols = d.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
    if (cols.some((c) => c.name === column)) return false;
    d.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
    return true;
  };
  // The numbered ACCA mocks, taken in exam mode or with instant feedback.
  addColumn("acca_mocks", "number", "number INTEGER");
  addColumn("acca_mocks", "instant", "instant INTEGER NOT NULL DEFAULT 0");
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

  // Widened CHECK constraints: the owner and parent roles, and 'source' library items for non-law courses.
  rebuildTable(d, "users", "'parent'");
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

  // Reminders: phone number for WhatsApp and the learner's choices.
  addColumn("assignments", "link", "link TEXT");
  addColumn("notifications", "push_status", "push_status TEXT");
  addColumn("ask_log", "via", "via TEXT NOT NULL DEFAULT 'text'");
  addColumn("classrooms", "league", "league INTEGER NOT NULL DEFAULT 0");
  addColumn("users", "phone", "phone TEXT");
  addColumn("users", "notify_email", "notify_email INTEGER NOT NULL DEFAULT 1");
  addColumn("users", "notify_whatsapp", "notify_whatsapp INTEGER NOT NULL DEFAULT 0");
  // The course's exam date, the default for learners' study plans.
  addColumn("courses", "exam_on", "exam_on TEXT");
  // Receipt number, given when an instalment is paid.
  addColumn("instalments", "receipt_no", "receipt_no TEXT");
  // Secret for the learner's or tutor's calendar feed (classes in their own calendar app).
  addColumn("users", "calendar_token", "calendar_token TEXT");
  d.exec("CREATE UNIQUE INDEX IF NOT EXISTS users_calendar_token ON users (calendar_token) WHERE calendar_token IS NOT NULL");
  // Days a week the learner aims to study (the weekly goal).
  addColumn("users", "weekly_goal", "weekly_goal INTEGER NOT NULL DEFAULT 4");
  // What was covered in a class, written by the tutor afterwards.
  addColumn("class_sessions", "recap", "recap TEXT");
  addColumn("class_sessions", "recap_at", "recap_at TEXT");
  // Family view: the learner's code for linking a parent.
  addColumn("users", "family_code", "family_code TEXT");
  // Home schooling: child accounts run by a parent, and courses that belong to a family.
  addColumn("users", "birth_date", "birth_date TEXT");
  addColumn("users", "managed_by", "managed_by INTEGER");
  addColumn("courses", "family_id", "family_id INTEGER");
  addColumn("courses", "grade", "grade INTEGER");
  addColumn("courses", "subject", "subject TEXT");
  // Home school year plan: a lesson's term (1 to 3) and its place in the year.
  addColumn("topics", "term", "term INTEGER");
  addColumn("topics", "position", "position INTEGER");
  // Which version of the ready-made syllabus a course was last filled from (see syncSyllabusCourses).
  addColumn("courses", "programme_size", "programme_size TEXT");
  // Fingerprint of the ready-made lesson a topic holds; cleared when someone edits it by hand.
  if (addColumn("topics", "content_hash", "content_hash TEXT")) {
    // Home school lessons installed before fingerprints existed are unedited: let them update.
    d.exec(
      "UPDATE topics SET content_hash = 'legacy' WHERE slug LIKE 'hs-%' AND course_id IN (SELECT id FROM courses WHERE course_type = 'homeschool')",
    );
  }
  d.exec("CREATE UNIQUE INDEX IF NOT EXISTS users_family_code ON users (family_code COLLATE NOCASE) WHERE family_code IS NOT NULL");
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
    // Never drop data: every existing column must be in the new definition.
    const kept = new Set((d.prepare(`PRAGMA table_info(${table}__new)`).all() as { name: string }[]).map((c) => c.name));
    const lost = cols.split(", ").filter((c) => !kept.has(c));
    if (lost.length) throw new Error(`Rebuilding ${table} would drop ${lost.join(", ")}; add them to SCHEMA`);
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
