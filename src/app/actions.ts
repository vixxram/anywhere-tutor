"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { getLibrary, getQuestion, getSubmission } from "@/lib/data";
import { askHelper, draftFeedback, markAnswer } from "@/lib/ai";
import { checkCitations } from "@/lib/citations";
import type { Marking } from "@/lib/types";

// NOTE: there are no accounts yet. Before real students use this, every action
// must check who is signed in and whether they are the student or the tutor.

const DEMO_STUDENT = "Demo student";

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
  const questionId = intField(fd, "question_id");
  const answer = textField(fd, "answer");
  const q = await getQuestion(questionId);
  if (!q) throw new Error("Question not found");
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO submissions (question_id, student_name, answer) VALUES (?, ?, ?)")
    .run(questionId, DEMO_STUDENT, answer);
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
  try {
    const topicId = intField(fd, "topic_id");
    const question = textField(fd, "question", 2000);
    const lib = await getLibrary(topicId);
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
  const q = await getQuestion(s.question_id);
  if (!q) return;
  const lib = await getLibrary(q.topic_id);
  const marking: Marking = await markAnswer(lib, q, s.answer);
  marking.citation_check = checkCitations(s.answer, lib.authorities);
  getDb()
    .prepare("UPDATE submissions SET ai_marking = ?, status = CASE WHEN status = 'submitted' THEN 'ai_marked' ELSE status END WHERE id = ?")
    .run(JSON.stringify(marking), id);
}

export async function runMarkingAction(fd: FormData) {
  const id = intField(fd, "id");
  await runMarking(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

// ---------- Tutor review ----------

export async function startReview(fd: FormData) {
  const id = intField(fd, "id");
  getDb()
    .prepare("UPDATE submissions SET review_started_at = COALESCE(review_started_at, datetime('now')) WHERE id = ?")
    .run(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

export async function generateFeedback(fd: FormData) {
  const id = intField(fd, "id");
  const notes = textField(fd, "tutor_notes", 5000);
  const s = await getSubmission(id);
  if (!s) throw new Error("Submission not found");
  if (!s.ai_marking) throw new Error("Run the AI marking first");
  const q = await getQuestion(s.question_id);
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
