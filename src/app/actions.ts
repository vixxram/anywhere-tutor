"use server";

import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, insertTopic } from "@/lib/db";
import { getLibrary, getQuestion, getSubmission } from "@/lib/data";
import { askHelper, draftFeedback, importNotesPdf, markAnswer } from "@/lib/ai";
import { checkCitations } from "@/lib/citations";
import { requireUser } from "@/lib/auth";
import type { Marking, QuestionLevel } from "@/lib/types";

// Every action checks who is signed in and their role. Server actions are
// reachable by direct POST, so page-level checks are not enough.

function intField(fd: FormData, key: string): number {
  const n = Number(fd.get(key));
  if (!Number.isInteger(n) || n <= 0) throw new Error(`Invalid ${key}`);
  return n;
}

function textField(fd: FormData, key: string, max = 20000): string {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) throw new Error(`${key} is required`);
  if (v.length > max) throw new Error(`${key} is too long`);
  return v;
}

// ---------- Student ----------

export async function submitAnswer(fd: FormData) {
  const user = await requireUser("student");
  const questionId = intField(fd, "question_id");
  const answer = textField(fd, "answer");
  const q = await getQuestion(questionId, { forTutor: false });
  if (!q) throw new Error("Question not found");
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO submissions (question_id, user_id, answer) VALUES (?, ?, ?)")
    .run(questionId, user.id, answer);
  const id = Number(lastInsertRowid);
  // Mark in the background so the student is not kept waiting.
  after(() => runMarking(id).catch((e) => console.error("AI marking failed", id, e)));
  redirect(`/student/submissions/${id}`);
}

export type HelperState = {
  question?: string;
  answer?: string;
  covered?: boolean;
  flags?: { text: string; inLibrary: boolean }[];
  error?: string;
};

export async function askHelperAction(_prev: HelperState, fd: FormData): Promise<HelperState> {
  const user = await requireUser();
  try {
    const topicId = intField(fd, "topic_id");
    const question = textField(fd, "question", 2000);
    const lib = await getLibrary(topicId);
    if (user.role === "student" && lib.topic.status !== "published") throw new Error("Topic not found");
    const r = await askHelper(lib, question);
    return { question, answer: r.answer, covered: r.covered, flags: checkCitations(r.answer, lib.authorities) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Something went wrong" };
  }
}

// ---------- AI first marking ----------

async function runMarking(id: number) {
  const s = await getSubmission(id);
  if (!s) return;
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) return;
  const lib = await getLibrary(q.topic_id);
  const marking: Marking = await markAnswer(lib, q, s.answer);
  marking.citation_check = checkCitations(s.answer, lib.authorities);
  getDb()
    .prepare("UPDATE submissions SET ai_marking = ?, status = CASE WHEN status = 'submitted' THEN 'ai_marked' ELSE status END WHERE id = ?")
    .run(JSON.stringify(marking), id);
}

export async function runMarkingAction(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "id");
  await runMarking(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

// ---------- Tutor review ----------

export async function startReview(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "id");
  getDb()
    .prepare("UPDATE submissions SET review_started_at = COALESCE(review_started_at, datetime('now')) WHERE id = ?")
    .run(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

export async function generateFeedback(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "id");
  const notes = textField(fd, "tutor_notes", 5000);
  const s = await getSubmission(id);
  if (!s) throw new Error("Submission not found");
  if (!s.ai_marking) throw new Error("Run the AI marking first");
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) throw new Error("Question not found");
  const lib = await getLibrary(q.topic_id);
  const marking = JSON.parse(s.ai_marking) as Marking;
  const draft = await draftFeedback(lib, q, s.answer, marking, notes);
  getDb()
    .prepare(
      `UPDATE submissions SET tutor_notes = ?, feedback = ?, corrected_answer = ?, status = 'feedback_drafted',
         review_started_at = COALESCE(review_started_at, datetime('now')) WHERE id = ?`,
    )
    .run(notes, draft.feedback, draft.corrected_answer, id);
  revalidatePath(`/tutor/submissions/${id}`);
}

export async function approveAndRelease(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "id");
  const feedback = textField(fd, "feedback");
  const corrected = textField(fd, "corrected_answer");
  const s = await getSubmission(id);
  if (!s) throw new Error("Submission not found");
  const edited = feedback !== (s.feedback ?? "").trim() || corrected !== (s.corrected_answer ?? "").trim();
  getDb()
    .prepare(
      `UPDATE submissions SET feedback = ?, corrected_answer = ?, status = 'released', released_at = datetime('now'),
         edited_by_tutor = ?,
         tutor_seconds = CASE WHEN review_started_at IS NULL THEN NULL
                              ELSE CAST(strftime('%s','now') - strftime('%s', review_started_at) AS INTEGER) END
       WHERE id = ?`,
    )
    .run(feedback, corrected, edited ? 1 : 0, id);
  revalidatePath("/tutor");
  redirect("/tutor");
}

// ---------- Tutor content: PDF import ----------

const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");
const MAX_PDF_BYTES = 25 * 1024 * 1024; // the API's request cap is 32 MB including base64 overhead

export async function uploadNotesPdf(fd: FormData) {
  const user = await requireUser("tutor");
  const file = fd.get("pdf");
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose a PDF file");
  if (file.size > MAX_PDF_BYTES) throw new Error("The PDF is larger than 25 MB. Split it into smaller files.");
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") throw new Error("That file is not a PDF");

  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  const stored = path.join(UPLOAD_DIR, `${randomUUID()}.pdf`); // never trust the uploaded name for paths
  fs.writeFileSync(stored, bytes);
  const filename = file.name.slice(0, 200);
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO imports (filename, stored_path, created_by) VALUES (?, ?, ?)")
    .run(filename, stored, user.id);
  const importId = Number(lastInsertRowid);

  after(() => processImport(importId, stored, filename));
  revalidatePath("/tutor/topics");
}

async function processImport(importId: number, stored: string, filename: string) {
  const d = getDb();
  try {
    const t = await importNotesPdf(fs.readFileSync(stored).toString("base64"), filename);
    const course = d.prepare("SELECT id FROM courses ORDER BY id LIMIT 1").get() as { id: number };
    const slug = `${t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60)}-${importId}`;
    d.exec("BEGIN");
    try {
      const topicId = insertTopic(
        d,
        course.id,
        {
          slug,
          course: t.course,
          title: t.title,
          summary: t.inconsistencies.length
            ? `${t.summary}\n\nTo check in the notes: ${t.inconsistencies.join(" ")}`
            : t.summary,
          subtopics: t.subtopics,
          authorities: t.authorities,
          questions: t.questions,
        },
        { status: "draft", questionStatus: "draft", source: "ai" },
      );
      d.prepare("UPDATE imports SET status = 'ready', topic_id = ? WHERE id = ?").run(topicId, importId);
      d.exec("COMMIT");
    } catch (e) {
      d.exec("ROLLBACK");
      throw e;
    }
  } catch (e) {
    console.error("PDF import failed", importId, e);
    d.prepare("UPDATE imports SET status = 'failed', error = ? WHERE id = ?").run(
      e instanceof Error ? e.message.slice(0, 500) : "Import failed",
      importId,
    );
  }
}

// ---------- Tutor content: review and publish ----------

export async function setTopicStatus(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "topic_id");
  const status = fd.get("status") === "published" ? "published" : "draft";
  getDb().prepare("UPDATE topics SET status = ? WHERE id = ?").run(status, id);
  revalidatePath(`/tutor/topics/${id}`);
}

export async function updateTopic(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "topic_id");
  getDb()
    .prepare("UPDATE topics SET title = ?, course = ?, summary = ? WHERE id = ?")
    .run(textField(fd, "title", 200), textField(fd, "course", 200), textField(fd, "summary", 4000), id);
  revalidatePath(`/tutor/topics/${id}`);
}

export async function updateSubtopic(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "subtopic_id");
  const topicId = intField(fd, "topic_id");
  getDb()
    .prepare("UPDATE subtopics SET title = ?, body = ? WHERE id = ? AND topic_id = ?")
    .run(textField(fd, "title", 300), textField(fd, "body", 50000), id, topicId);
  revalidatePath(`/tutor/topics/${topicId}`);
}

const LEVELS: QuestionLevel[] = ["recall", "scenario", "exam"];

export async function saveQuestion(fd: FormData) {
  await requireUser("tutor");
  const topicId = intField(fd, "topic_id");
  const level = String(fd.get("level")) as QuestionLevel;
  if (!LEVELS.includes(level)) throw new Error("Invalid level");
  const prompt = textField(fd, "prompt", 5000);
  const outline = textField(fd, "outline", 10000);
  const status = fd.get("status") === "approved" ? "approved" : "draft";
  const id = Number(fd.get("question_id") || 0);
  const d = getDb();
  if (id > 0) {
    d.prepare("UPDATE questions SET level = ?, prompt = ?, outline = ?, status = ? WHERE id = ? AND topic_id = ?").run(
      level, prompt, outline, status, id, topicId,
    );
  } else {
    d.prepare("INSERT INTO questions (topic_id, level, prompt, outline, status, source) VALUES (?, ?, ?, ?, ?, 'tutor')").run(
      topicId, level, prompt, outline, status,
    );
  }
  revalidatePath(`/tutor/topics/${topicId}`);
}

export async function deleteQuestion(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "question_id");
  const topicId = intField(fd, "topic_id");
  const d = getDb();
  const used = d.prepare("SELECT 1 FROM submissions WHERE question_id = ? LIMIT 1").get(id);
  if (used) throw new Error("Students have answered this question; set it back to draft instead of deleting it.");
  d.prepare("DELETE FROM questions WHERE id = ? AND topic_id = ?").run(id, topicId);
  revalidatePath(`/tutor/topics/${topicId}`);
}
