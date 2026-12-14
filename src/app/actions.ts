"use server";

import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, insertTopic } from "@/lib/db";
import { getAttempt, getLibrary, getMockPaper, getQuestion, getSubmission } from "@/lib/data";
import { cleanTranscript } from "@/lib/transcript";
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
    if (user.role === "student") {
      // Cost control: a daily cap per student (HELPER_DAILY_LIMIT, default 30).
      const limit = Number(process.env.HELPER_DAILY_LIMIT || 30);
      const d = getDb();
      const used = (
        d.prepare("SELECT COUNT(*) AS n FROM helper_questions WHERE user_id = ? AND created_at >= datetime('now', '-1 day')").get(user.id) as { n: number }
      ).n;
      if (used >= limit) throw new Error(`You've asked ${limit} study helper questions in the last 24 hours, which is the limit. Try again later, or bring it to the live class.`);
      d.prepare("INSERT INTO helper_questions (user_id) VALUES (?)").run(user.id);
    }
    const r = await askHelper(lib, question);
    return { question, answer: r.answer, covered: r.covered, flags: checkCitations(r.answer, lib.authorities, classTexts(lib)) };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Something went wrong" };
  }
}

// ---------- AI first marking ----------

const classTexts = (lib: Awaited<ReturnType<typeof getLibrary>>) => lib.transcripts.map((r) => r.transcript);

async function runMarking(id: number) {
  const s = await getSubmission(id);
  if (!s) return;
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) return;
  const lib = await getLibrary(q.topic_id);
  const marking: Marking = await markAnswer(lib, q, s.answer);
  marking.citation_check = checkCitations(s.answer, lib.authorities, classTexts(lib));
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
  const markRaw = String(fd.get("final_mark") ?? "").trim();
  const finalMark = markRaw === "" ? null : Number(markRaw);
  if (finalMark !== null && (!Number.isInteger(finalMark) || finalMark < 0 || finalMark > 100)) {
    throw new Error("The mark must be a whole number from 0 to 100");
  }
  const s = await getSubmission(id);
  if (!s) throw new Error("Submission not found");
  const edited = feedback !== (s.feedback ?? "").trim() || corrected !== (s.corrected_answer ?? "").trim();
  getDb()
    .prepare(
      `UPDATE submissions SET feedback = ?, corrected_answer = ?, status = 'released', released_at = datetime('now'),
         edited_by_tutor = ?, final_mark = ?,
         tutor_seconds = CASE WHEN review_started_at IS NULL THEN NULL
                              ELSE CAST(strftime('%s','now') - strftime('%s', review_started_at) AS INTEGER) END
       WHERE id = ?`,
    )
    .run(feedback, corrected, edited ? 1 : 0, finalMark, id);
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

// ---------- Class recordings ----------

const MAX_TRANSCRIPT_CHARS = 400_000;
const MAX_TRANSCRIPT_FILE_BYTES = 3 * 1024 * 1024;

function optionalHttpsUrl(fd: FormData, key: string): string | null {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) return null;
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    throw new Error("The recording link is not a valid web address");
  }
  if (u.protocol !== "https:") throw new Error("The recording link must start with https://");
  return u.toString();
}

function optionalDate(fd: FormData, key: string): string | null {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error("Invalid date");
  return v;
}

export async function saveRecording(fd: FormData) {
  await requireUser("tutor");
  const topicId = intField(fd, "topic_id");
  const id = Number(fd.get("recording_id") || 0);
  const title = textField(fd, "title", 200);
  const recordedOn = optionalDate(fd, "recorded_on");
  const videoUrl = optionalHttpsUrl(fd, "video_url");

  // A caption file (.vtt/.srt/.txt) replaces whatever is in the text box.
  let transcript = String(fd.get("transcript") ?? "");
  const file = fd.get("transcript_file");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_TRANSCRIPT_FILE_BYTES) throw new Error("The transcript file is larger than 3 MB");
    if (!/\.(vtt|srt|txt)$/i.test(file.name)) throw new Error("Upload a .vtt, .srt or .txt transcript");
    transcript = await file.text();
  }
  transcript = cleanTranscript(transcript);
  if (transcript.length > MAX_TRANSCRIPT_CHARS) throw new Error("The transcript is too long (over 400,000 characters)");

  const includeInAi = fd.get("include_in_ai") === "on" ? 1 : 0;
  const status = fd.get("status") === "published" ? "published" : "draft";
  const d = getDb();
  if (id > 0) {
    d.prepare(
      `UPDATE recordings SET title = ?, recorded_on = ?, video_url = ?, transcript = ?, include_in_ai = ?, status = ?
       WHERE id = ? AND topic_id = ?`,
    ).run(title, recordedOn, videoUrl, transcript, includeInAi, status, id, topicId);
  } else {
    d.prepare(
      `INSERT INTO recordings (topic_id, title, recorded_on, video_url, transcript, include_in_ai, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ).run(topicId, title, recordedOn, videoUrl, transcript, includeInAi, status);
  }
  revalidatePath(`/tutor/topics/${topicId}`);
}

export async function deleteRecording(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "recording_id");
  const topicId = intField(fd, "topic_id");
  getDb().prepare("DELETE FROM recordings WHERE id = ? AND topic_id = ?").run(id, topicId);
  revalidatePath(`/tutor/topics/${topicId}`);
}

// ---------- Mock exams: tutor ----------

function paperFields(fd: FormData) {
  const duration = intField(fd, "duration_minutes");
  const required = intField(fd, "answers_required");
  if (duration > 600) throw new Error("Duration must be 600 minutes or less");
  if (required > 20) throw new Error("Too many required answers");
  return {
    title: textField(fd, "title", 200),
    instructions: String(fd.get("instructions") ?? "").trim().slice(0, 5000),
    duration,
    required,
  };
}

export async function createMockPaper(fd: FormData) {
  await requireUser("tutor");
  const f = paperFields(fd);
  const d = getDb();
  const course = d.prepare("SELECT id FROM courses ORDER BY id LIMIT 1").get() as { id: number };
  const { lastInsertRowid } = d
    .prepare("INSERT INTO mock_papers (course_id, title, instructions, duration_minutes, answers_required) VALUES (?, ?, ?, ?, ?)")
    .run(course.id, f.title, f.instructions, f.duration, f.required);
  redirect(`/tutor/mocks/${Number(lastInsertRowid)}`);
}

export async function updateMockPaper(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "paper_id");
  const f = paperFields(fd);
  const questionIds = fd
    .getAll("question_ids")
    .map((v) => Number(v))
    .filter((n) => Number.isInteger(n) && n > 0);
  const d = getDb();
  const current = await getMockPaper(id, { forTutor: true });
  if (!current) throw new Error("Paper not found");
  const currentIds = current.questions.map((q) => q.id);
  const changed = currentIds.length !== questionIds.length || currentIds.some((q, i) => q !== questionIds[i]);
  const attempts = (d.prepare("SELECT COUNT(*) AS n FROM mock_attempts WHERE paper_id = ?").get(id) as { n: number }).n;
  if (changed && attempts > 0) throw new Error("Students have sat this paper, so its questions can't change. Make a new paper instead.");
  if (current.paper.status === "published" && questionIds.length < f.required) {
    throw new Error("A published paper needs at least as many questions as answers required");
  }

  d.exec("BEGIN");
  try {
    d.prepare("UPDATE mock_papers SET title = ?, instructions = ?, duration_minutes = ?, answers_required = ? WHERE id = ?").run(
      f.title, f.instructions, f.duration, f.required, id,
    );
    if (changed) {
      d.prepare("DELETE FROM mock_paper_questions WHERE paper_id = ?").run(id);
      const ins = d.prepare("INSERT INTO mock_paper_questions (paper_id, question_id, position) VALUES (?, ?, ?)");
      const exists = d.prepare("SELECT 1 FROM questions WHERE id = ?");
      questionIds.forEach((qid, i) => {
        if (!exists.get(qid)) throw new Error("Question not found");
        ins.run(id, qid, i + 1);
      });
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  revalidatePath(`/tutor/mocks/${id}`);
}

export async function setMockStatus(fd: FormData) {
  await requireUser("tutor");
  const id = intField(fd, "paper_id");
  const status = fd.get("status") === "published" ? "published" : "draft";
  const p = await getMockPaper(id, { forTutor: true });
  if (!p) throw new Error("Paper not found");
  if (status === "published" && p.questions.length < p.paper.answers_required) {
    throw new Error(`Add at least ${p.paper.answers_required} questions before publishing`);
  }
  getDb().prepare("UPDATE mock_papers SET status = ? WHERE id = ?").run(status, id);
  revalidatePath(`/tutor/mocks/${id}`);
}

// ---------- Mock exams: student ----------

/** Answers sent up to this long after the deadline still count but are flagged late. */
const GRACE_MS = 2 * 60 * 1000;

export async function startMockAttempt(fd: FormData) {
  const user = await requireUser("student");
  const paperId = intField(fd, "paper_id");
  const p = await getMockPaper(paperId, { forTutor: false });
  if (!p) throw new Error("Paper not found");
  const d = getDb();
  const open = d
    .prepare("SELECT id FROM mock_attempts WHERE paper_id = ? AND user_id = ? AND submitted_at IS NULL")
    .get(paperId, user.id) as { id: number } | undefined;
  if (open) redirect(`/student/mocks/attempts/${open.id}`);
  const now = new Date();
  const deadline = new Date(now.getTime() + p.paper.duration_minutes * 60_000);
  const { lastInsertRowid } = d
    .prepare("INSERT INTO mock_attempts (paper_id, user_id, started_at, deadline_at) VALUES (?, ?, ?, ?)")
    .run(paperId, user.id, now.toISOString(), deadline.toISOString());
  redirect(`/student/mocks/attempts/${Number(lastInsertRowid)}`);
}

export async function submitMockAttempt(fd: FormData) {
  const user = await requireUser("student");
  const attemptId = intField(fd, "attempt_id");
  const attempt = await getAttempt(attemptId, user.id);
  if (!attempt) throw new Error("Attempt not found");
  if (attempt.submitted_at) redirect(`/student/mocks/attempts/${attemptId}`);
  const p = await getMockPaper(attempt.paper_id, { forTutor: true });
  if (!p) throw new Error("Paper not found");

  const answers = p.questions
    .map((q) => ({ questionId: q.id, text: String(fd.get(`answer_${q.id}`) ?? "").trim() }))
    .filter((a) => a.text.length > 0);
  if (answers.length > p.paper.answers_required) {
    throw new Error(`Answer only ${p.paper.answers_required} questions. Clear the extra answers and submit again.`);
  }
  if (answers.some((a) => a.text.length > 20000)) throw new Error("An answer is too long");
  const late = Date.now() > new Date(attempt.deadline_at).getTime() + GRACE_MS ? 1 : 0;

  const d = getDb();
  const ids: number[] = [];
  d.exec("BEGIN");
  try {
    const ins = d.prepare("INSERT INTO submissions (question_id, user_id, answer, mock_attempt_id) VALUES (?, ?, ?, ?)");
    for (const a of answers) ids.push(Number(ins.run(a.questionId, user.id, a.text, attemptId).lastInsertRowid));
    d.prepare("UPDATE mock_attempts SET submitted_at = ?, late = ? WHERE id = ?").run(new Date().toISOString(), late, attemptId);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  after(async () => {
    for (const id of ids) await runMarking(id).catch((e) => console.error("AI marking failed", id, e));
  });
  redirect(`/student/mocks/attempts/${attemptId}`);
}
