import "server-only";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { criminalInvestigation } from "@/content/criminal-investigation";
import type { SeedTopic } from "./types";

// Local SQLite for the prototype. The schema is plain SQL so it can move to
// Postgres (e.g. Supabase) when the pilot needs hosting and accounts.

const DB_PATH = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "app.db");

const SCHEMA = `
CREATE TABLE IF NOT EXISTS topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  course TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS subtopics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS authorities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  kind TEXT NOT NULL CHECK (kind IN ('case','statute')),
  name TEXT NOT NULL,
  citation TEXT NOT NULL,
  note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_id INTEGER NOT NULL REFERENCES topics(id),
  level TEXT NOT NULL CHECK (level IN ('recall','scenario','exam')),
  prompt TEXT NOT NULL,
  outline TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question_id INTEGER NOT NULL REFERENCES questions(id),
  student_name TEXT NOT NULL,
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
`;

let db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (db) return db;
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec(SCHEMA);
  const row = db.prepare("SELECT COUNT(*) AS n FROM topics").get() as { n: number };
  if (row.n === 0) seed(db, criminalInvestigation);
  return db;
}

function seed(d: DatabaseSync, t: SeedTopic) {
  d.exec("BEGIN");
  try {
    const { lastInsertRowid: topicId } = d
      .prepare("INSERT INTO topics (slug, course, title, summary) VALUES (?, ?, ?, ?)")
      .run(t.slug, t.course, t.title, t.summary);
    const sub = d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)");
    t.subtopics.forEach((s, i) => sub.run(topicId, i + 1, s.title, s.body));
    const auth = d.prepare("INSERT INTO authorities (topic_id, kind, name, citation, note) VALUES (?, ?, ?, ?, ?)");
    t.authorities.forEach((a) => auth.run(topicId, a.kind, a.name, a.citation, a.note));
    const q = d.prepare("INSERT INTO questions (topic_id, level, prompt, outline) VALUES (?, ?, ?, ?)");
    const qIds = t.questions.map((x) => q.run(topicId, x.level, x.prompt, x.outline).lastInsertRowid);
    if (t.sampleSubmission) {
      d.prepare("INSERT INTO submissions (question_id, student_name, answer) VALUES (?, ?, ?)").run(
        qIds[t.sampleSubmission.questionIndex],
        t.sampleSubmission.studentName,
        t.sampleSubmission.answer,
      );
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}
