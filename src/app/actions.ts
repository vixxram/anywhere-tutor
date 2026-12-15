"use server";

import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, insertTopic } from "@/lib/db";
import { getAttempt, getLibrary, getMockPaper, getQuestion, getSubmission } from "@/lib/data";
import { cleanTranscript } from "@/lib/transcript";
import { generateSchedule } from "@/lib/billing";
import { askHelper, draftFeedback, draftOutline, importNotes, importPastPaper, importSyllabus, markAnswer, transcribeSection } from "@/lib/ai";
import { formFiles, loadImportFiles, saveImportFiles, saveMaterialFile, viewableInBrowser } from "@/lib/uploads";
import { checkCitations } from "@/lib/citations";
import { requireUser } from "@/lib/auth";
import { assertAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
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
  assertAccess(user, { questionId });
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
    assertAccess(user, { topicId });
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
    return { question, answer: r.answer, covered: r.covered, flags: courseType(lib.topic.course_type).citationCheck ? checkCitations(r.answer, lib.authorities, classTexts(lib)) : [] };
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
  if (courseType(lib.topic.course_type).citationCheck) marking.citation_check = checkCitations(s.answer, lib.authorities, classTexts(lib));
  getDb()
    .prepare("UPDATE submissions SET ai_marking = ?, status = CASE WHEN status = 'submitted' THEN 'ai_marked' ELSE status END WHERE id = ?")
    .run(JSON.stringify(marking), id);
}

export async function runMarkingAction(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "id");
  assertAccess(user, { submissionId: id });
  await runMarking(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

// ---------- Tutor review ----------

export async function startReview(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "id");
  assertAccess(user, { submissionId: id });
  getDb()
    .prepare("UPDATE submissions SET review_started_at = COALESCE(review_started_at, datetime('now')) WHERE id = ?")
    .run(id);
  revalidatePath(`/tutor/submissions/${id}`);
}

export async function generateFeedback(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "id");
  assertAccess(user, { submissionId: id });
  const notes = textField(fd, "tutor_notes", 5000);
  const s = await getSubmission(id);
  if (!s) throw new Error("Submission not found");
  if (!s.ai_marking) throw new Error("Run the first marking first");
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
  const user = await requireUser("tutor");
  const id = intField(fd, "id");
  assertAccess(user, { submissionId: id });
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

// ---------- Tutor content: import notes, syllabus, past papers (PDF or photos) ----------

type ImportKind = "notes" | "past_paper" | "syllabus" | "section";

async function startImport(fd: FormData, kind: ImportKind) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  let topicId: number | null = null;
  if (kind === "section") {
    topicId = intField(fd, "topic_id");
    assertAccess(user, { topicId });
    const t = getDb().prepare("SELECT course_id FROM topics WHERE id = ?").get(topicId) as { course_id: number } | undefined;
    if (t?.course_id !== courseId) throw new Error("Topic not found");
  }
  const { dir, label } = await saveImportFiles(formFiles(fd, "files"));
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO imports (filename, stored_path, created_by, kind, course_id, topic_id) VALUES (?, ?, ?, ?, ?, ?)")
    .run(label, dir, user.id, kind, courseId, topicId);
  return { importId: Number(lastInsertRowid), dir, label, courseId, topicId };
}

export async function uploadNotes(fd: FormData) {
  const { importId, dir, label, courseId } = await startImport(fd, "notes");
  after(() => processImport(importId, dir, label, courseId));
  revalidatePath("/tutor/topics");
}

export async function uploadPastPaper(fd: FormData) {
  const { importId, dir, label, courseId } = await startImport(fd, "past_paper");
  after(() => processPastPaperImport(importId, dir, label, courseId));
  revalidatePath("/tutor/topics");
}

export async function uploadSyllabus(fd: FormData) {
  const { importId, dir, label, courseId } = await startImport(fd, "syllabus");
  after(() => processSyllabusImport(importId, dir, label, courseId));
  revalidatePath("/tutor/topics");
}

/** Photos of a few pages -> a transcribed section the tutor checks before adding it to the topic. */
export async function uploadSectionPhotos(fd: FormData) {
  const { importId, dir, label, courseId, topicId } = await startImport(fd, "section");
  after(() => processSectionImport(importId, dir, label, courseId, topicId!));
  revalidatePath(`/tutor/topics/${topicId}`);
}

function failImport(importId: number, e: unknown) {
  console.error("Import failed", importId, e);
  getDb().prepare("UPDATE imports SET status = 'failed', error = ? WHERE id = ?").run(e instanceof Error ? e.message.slice(0, 500) : "Import failed", importId);
}

async function processSyllabusImport(importId: number, stored: string, label: string, courseId: number) {
  const d = getDb();
  try {
    const s = await importSyllabus(loadImportFiles(stored, label), courseTypeId(courseId), courseId);
    d.exec("BEGIN");
    try {
      s.units.forEach((u, i) => {
        const slug = `${u.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50)}-${importId}-${i + 1}`;
        insertTopic(
          d,
          courseId,
          {
            slug,
            course: u.subject || s.title,
            title: u.title,
            summary: u.summary,
            subtopics: u.sections.map((x) => ({ title: x.title, body: `**From the syllabus:**\n\n${x.outcomes}\n\n_Your notes for this section go here._` })),
            authorities: [],
            questions: [],
          },
          { status: "draft", questionStatus: "draft", source: "ai" },
        );
      });
      d.prepare("UPDATE imports SET status = 'ready', summary = ? WHERE id = ?").run(`${s.title} · ${s.units.length} draft outlines added`.slice(0, 500), importId);
      d.exec("COMMIT");
    } catch (e) {
      d.exec("ROLLBACK");
      throw e;
    }
  } catch (e) {
    failImport(importId, e);
  }
}

async function processSectionImport(importId: number, stored: string, label: string, courseId: number, topicId: number) {
  try {
    const t = getDb().prepare("SELECT title FROM topics WHERE id = ?").get(topicId) as { title: string };
    const r = await transcribeSection(loadImportFiles(stored, label), t.title, courseTypeId(courseId), courseId);
    getDb().prepare("UPDATE imports SET status = 'ready', result = ?, summary = ? WHERE id = ?").run(JSON.stringify(r), r.title.slice(0, 300), importId);
  } catch (e) {
    failImport(importId, e);
  }
}

/** The tutor checked a transcribed section: add it to the topic (possibly edited), or discard it. */
export async function resolveSectionImport(fd: FormData) {
  const user = await requireUser("tutor");
  const importId = intField(fd, "import_id");
  assertAccess(user, { importId });
  const d = getDb();
  const imp = d.prepare("SELECT topic_id FROM imports WHERE id = ? AND kind = 'section' AND resolved_at IS NULL").get(importId) as { topic_id: number | null } | undefined;
  if (!imp?.topic_id) throw new Error("Import not found");
  if (fd.get("decision") === "add") {
    const next = (d.prepare("SELECT COALESCE(MAX(position), 0) + 1 AS n FROM subtopics WHERE topic_id = ?").get(imp.topic_id) as { n: number }).n;
    d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)").run(imp.topic_id, next, textField(fd, "title", 300), textField(fd, "body", 50000));
  }
  d.prepare("UPDATE imports SET resolved_at = datetime('now'), result = NULL WHERE id = ?").run(importId);
  revalidatePath(`/tutor/topics/${imp.topic_id}`);
}

const unsortedSlug = (courseId: number) => `past-papers-unsorted-${courseId}`;
const courseTypeId = (courseId: number) =>
  (getDb().prepare("SELECT course_type FROM courses WHERE id = ?").get(courseId) as { course_type: string } | undefined)?.course_type ?? "bar_exam";
const NO_OUTLINE = "Not written yet. Write the model answer outline before approving this question or using it in a mock: the first marking needs it.";

/** Past paper PDF -> draft exam-style questions, each filed under the topic it tests. */
async function processPastPaperImport(importId: number, stored: string, filename: string, courseId: number) {
  const d = getDb();
  try {
    const topics = d
      .prepare("SELECT id, title, course FROM topics WHERE course_id = ? AND slug != ?")
      .all(courseId, unsortedSlug(courseId)) as { id: number; title: string; course: string }[];
    const paper = await importPastPaper(loadImportFiles(stored, filename), topics, courseTypeId(courseId), courseId);
    const known = new Set(topics.map((t) => t.id));

    // Draft model answer outlines from each matched topic's library (outside the transaction: slow).
    const drafts = [];
    for (const q of paper.questions) {
      const topicId = known.has(q.topic_id) ? q.topic_id : 0;
      let outline = NO_OUTLINE;
      if (topicId) {
        try {
          const o = await draftOutline(await getLibrary(topicId), q.prompt);
          outline = o.gaps.trim() ? `${o.outline}\n\nNot covered in the course notes: ${o.gaps}` : o.outline;
        } catch (e) {
          console.error("Outline draft failed", importId, q.number, e);
        }
      }
      drafts.push({ ...q, topicId, outline });
    }

    d.exec("BEGIN");
    try {
      let unsortedId = 0;
      if (drafts.some((q) => !q.topicId)) {
        const existing = d.prepare("SELECT id FROM topics WHERE slug = ?").get(unsortedSlug(courseId)) as { id: number } | undefined;
        if (existing) unsortedId = existing.id;
        else {
          unsortedId = Number(
            d
              .prepare("INSERT INTO topics (course_id, slug, course, title, summary, status) VALUES (?, ?, ?, ?, ?, 'draft')")
              .run(courseId, unsortedSlug(courseId), "Past papers", "Past paper questions to sort", "Questions from imported past papers that don't fit an existing topic yet. Move each one to its topic.")
              .lastInsertRowid,
          );
        }
      }
      const ins = d.prepare(
        "INSERT INTO questions (topic_id, level, prompt, outline, status, source, paper_label, import_id) VALUES (?, 'exam', ?, ?, 'draft', 'past_paper', ?, ?)",
      );
      for (const q of drafts) {
        ins.run(q.topicId || unsortedId, q.prompt, q.outline, `${paper.paper_label}, Q${q.number}`.slice(0, 300), importId);
      }
      const matched = drafts.filter((q) => q.topicId).length;
      const summary = [
        paper.paper_label,
        `${drafts.length} questions added as drafts`,
        matched < drafts.length ? `${drafts.length - matched} to sort` : "",
        paper.answers_required ? `answer ${paper.answers_required}` : "",
        paper.duration_minutes ? `${paper.duration_minutes} min` : "",
      ]
        .filter(Boolean)
        .join(" · ");
      d.prepare("UPDATE imports SET status = 'ready', summary = ?, topic_id = ? WHERE id = ?").run(summary, unsortedId || null, importId);
      d.exec("COMMIT");
    } catch (e) {
      d.exec("ROLLBACK");
      throw e;
    }
  } catch (e) {
    console.error("Past paper import failed", importId, e);
    d.prepare("UPDATE imports SET status = 'failed', error = ? WHERE id = ?").run(
      e instanceof Error ? e.message.slice(0, 500) : "Import failed",
      importId,
    );
  }
}

/** Turn an imported past paper into a draft mock paper with the same questions. */
export async function createMockFromImport(fd: FormData) {
  const user = await requireUser("tutor");
  const importId = intField(fd, "import_id");
  assertAccess(user, { importId });
  const d = getDb();
  const imp = d.prepare("SELECT summary, course_id FROM imports WHERE id = ? AND kind = 'past_paper' AND status = 'ready'").get(importId) as
    | { summary: string | null; course_id: number }
    | undefined;
  if (!imp) throw new Error("Import not found");
  const qs = d.prepare("SELECT id, paper_label FROM questions WHERE import_id = ? ORDER BY id").all(importId) as { id: number; paper_label: string }[];
  if (qs.length === 0) throw new Error("This paper has no questions left");
  const title = `Mock: ${(imp.summary ?? "Past paper").split(" · ")[0]}`.slice(0, 200);
  const course = d.prepare("SELECT id, course_type FROM courses WHERE id = ?").get(imp.course_id) as { id: number; course_type: string };
  const defaults = courseType(course.course_type).mockDefaults;
  let paperId = 0;
  d.exec("BEGIN");
  try {
    paperId = Number(
      d
        .prepare("INSERT INTO mock_papers (course_id, title, instructions, duration_minutes, answers_required) VALUES (?, ?, ?, ?, ?)")
        .run(course.id, title, defaults.instructions, defaults.durationMinutes, Math.min(defaults.answersRequired, qs.length)).lastInsertRowid,
    );
    const ins = d.prepare("INSERT INTO mock_paper_questions (paper_id, question_id, position) VALUES (?, ?, ?)");
    qs.forEach((q, i) => ins.run(paperId, q.id, i + 1));
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  redirect(`/tutor/mocks/${paperId}`);
}

async function processImport(importId: number, stored: string, filename: string, courseId: number) {
  const d = getDb();
  try {
    const t = await importNotes(loadImportFiles(stored, filename), courseTypeId(courseId), courseId);
    const slug = `${t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60)}-${importId}`;
    d.exec("BEGIN");
    try {
      const topicId = insertTopic(
        d,
        courseId,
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
  const user = await requireUser("tutor");
  const id = intField(fd, "topic_id");
  assertAccess(user, { topicId: id });
  const status = fd.get("status") === "published" ? "published" : "draft";
  getDb().prepare("UPDATE topics SET status = ? WHERE id = ?").run(status, id);
  revalidatePath(`/tutor/topics/${id}`);
}

export async function updateTopic(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "topic_id");
  assertAccess(user, { topicId: id });
  getDb()
    .prepare("UPDATE topics SET title = ?, course = ?, summary = ? WHERE id = ?")
    .run(textField(fd, "title", 200), textField(fd, "course", 200), String(fd.get("summary") ?? "").trim().slice(0, 4000), id);
  revalidatePath(`/tutor/topics/${id}`);
}

export async function updateSubtopic(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "subtopic_id");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  getDb()
    .prepare("UPDATE subtopics SET title = ?, body = ? WHERE id = ? AND topic_id = ?")
    .run(textField(fd, "title", 300), textField(fd, "body", 50000), id, topicId);
  revalidatePath(`/tutor/topics/${topicId}`);
}

const LEVELS: QuestionLevel[] = ["recall", "scenario", "exam"];

export async function saveQuestion(fd: FormData) {
  const user = await requireUser("tutor");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  const level = String(fd.get("level")) as QuestionLevel;
  if (!LEVELS.includes(level)) throw new Error("Invalid level");
  const prompt = textField(fd, "prompt", 5000);
  const outline = textField(fd, "outline", 10000);
  const status = fd.get("status") === "approved" ? "approved" : "draft";
  const id = Number(fd.get("question_id") || 0);
  const d = getDb();
  const moveTo = Number(fd.get("move_to_topic_id") || 0);
  if (moveTo > 0 && moveTo !== topicId) assertAccess(user, { topicId: moveTo });
  if (id > 0) {
    d.prepare("UPDATE questions SET level = ?, prompt = ?, outline = ?, status = ?, topic_id = ? WHERE id = ? AND topic_id = ?").run(
      level, prompt, outline, status, moveTo > 0 ? moveTo : topicId, id, topicId,
    );
    if (moveTo > 0 && moveTo !== topicId) revalidatePath(`/tutor/topics/${moveTo}`);
  } else {
    d.prepare("INSERT INTO questions (topic_id, level, prompt, outline, status, source) VALUES (?, ?, ?, ?, ?, 'tutor')").run(
      topicId, level, prompt, outline, status,
    );
  }
  revalidatePath(`/tutor/topics/${topicId}`);
}

export async function deleteQuestion(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "question_id");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  const d = getDb();
  const used = d.prepare("SELECT 1 FROM submissions WHERE question_id = ? LIMIT 1").get(id);
  if (used) throw new Error("Students have answered this question; set it back to draft instead of deleting it.");
  d.prepare("DELETE FROM questions WHERE id = ? AND topic_id = ?").run(id, topicId);
  revalidatePath(`/tutor/topics/${topicId}`);
}

// ---------- Class recordings ----------

const MAX_TRANSCRIPT_CHARS = 400_000;
const MAX_TRANSCRIPT_FILE_BYTES = 3 * 1024 * 1024;

function optionalHttpsUrl(fd: FormData, key: string, what = "The recording link"): string | null {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) return null;
  let u: URL;
  try {
    u = new URL(v);
  } catch {
    throw new Error(`${what} is not a valid web address`);
  }
  if (u.protocol !== "https:") throw new Error(`${what} must start with https://`);
  return u.toString();
}

function optionalDate(fd: FormData, key: string): string | null {
  const v = String(fd.get(key) ?? "").trim();
  if (!v) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error("Invalid date");
  return v;
}

export async function saveRecording(fd: FormData) {
  const user = await requireUser("tutor");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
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
  const user = await requireUser("tutor");
  const id = intField(fd, "recording_id");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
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
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const f = paperFields(fd);
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO mock_papers (course_id, title, instructions, duration_minutes, answers_required) VALUES (?, ?, ?, ?, ?)")
    .run(courseId, f.title, f.instructions, f.duration, f.required);
  redirect(`/tutor/mocks/${Number(lastInsertRowid)}`);
}

export async function updateMockPaper(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "paper_id");
  assertAccess(user, { paperId: id });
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
      // Only questions from this paper's own course.
      const exists = d.prepare("SELECT 1 FROM questions q JOIN topics t ON t.id = q.topic_id WHERE q.id = ? AND t.course_id = ?");
      questionIds.forEach((qid, i) => {
        if (!exists.get(qid, current.paper.course_id)) throw new Error("Question not found");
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
  const user = await requireUser("tutor");
  const id = intField(fd, "paper_id");
  assertAccess(user, { paperId: id });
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
  assertAccess(user, { paperId });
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

// ---------- Fees: plan, schedules, payments recorded by hand ----------

export async function saveFeePlan(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const rupees = Number(String(fd.get("fee_total") ?? "").replace(/[,\s]/g, ""));
  if (!Number.isFinite(rupees) || rupees <= 0 || rupees > 10_000_000) throw new Error("Enter the whole-course fee in rupees");
  const count = intField(fd, "instalment_count");
  if (count > 24) throw new Error("At most 24 instalments");
  const startsOn = optionalDate(fd, "starts_on");
  if (!startsOn) throw new Error("Choose the date the first instalment is due");
  getDb()
    .prepare("UPDATE courses SET fee_total_cents = ?, instalment_count = ?, starts_on = ? WHERE id = ?")
    .run(Math.round(rupees * 100), count, startsOn, courseId);
  revalidatePath("/tutor/fees");
}

/** Give every active student without a schedule one, from the current course plan. */
export async function generateSchedules(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const d = getDb();
  const course = d.prepare("SELECT id, fee_total_cents, instalment_count, starts_on FROM courses WHERE id = ?").get(courseId) as {
    id: number;
    fee_total_cents: number | null;
    instalment_count: number | null;
    starts_on: string | null;
  };
  if (!course.fee_total_cents || !course.instalment_count || !course.starts_on) throw new Error("Save the fee plan first");
  d.exec("BEGIN");
  try {
    // Students who enrolled before the plan was set get the current plan.
    d.prepare(
      "UPDATE enrolments SET fee_total_cents = ?, instalment_count = ? WHERE course_id = ? AND (fee_total_cents IS NULL OR instalment_count IS NULL)",
    ).run(course.fee_total_cents, course.instalment_count, course.id);
    const ids = d
      .prepare("SELECT id FROM enrolments WHERE course_id = ? AND status = 'active' AND id NOT IN (SELECT enrolment_id FROM instalments)")
      .all(course.id) as { id: number }[];
    for (const { id } of ids) generateSchedule(d, id);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  revalidatePath("/tutor/fees");
}

export async function recordInstalment(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "instalment_id");
  assertAccess(user, { instalmentId: id });
  const action = String(fd.get("action"));
  const ref = String(fd.get("ref") ?? "").trim().slice(0, 200) || null;
  const d = getDb();
  if (action === "paid") {
    d.prepare("UPDATE instalments SET status = 'paid', paid_at = datetime('now'), provider = 'manual', provider_ref = ? WHERE id = ?").run(ref, id);
  } else if (action === "waived") {
    d.prepare("UPDATE instalments SET status = 'waived', paid_at = NULL, provider = 'manual', provider_ref = ? WHERE id = ?").run(ref, id);
  } else if (action === "undo") {
    d.prepare("UPDATE instalments SET status = 'due', paid_at = NULL, provider = NULL, provider_ref = NULL WHERE id = ?").run(id);
  } else {
    throw new Error("Invalid action");
  }
  revalidatePath("/tutor/fees");
}

// ---------- Tutor content: write a topic by hand ----------

export async function createTopic(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const title = textField(fd, "title", 200);
  const subject = textField(fd, "subject", 200);
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50)}-${Date.now().toString(36)}`;
  const { lastInsertRowid } = getDb()
    .prepare("INSERT INTO topics (course_id, slug, course, title, summary, status) VALUES (?, ?, ?, ?, ?, 'draft')")
    .run(courseId, slug, subject, title, String(fd.get("summary") ?? "").trim().slice(0, 4000));
  redirect(`/tutor/topics/${Number(lastInsertRowid)}`);
}

export async function addSubtopic(fd: FormData) {
  const user = await requireUser("tutor");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  const d = getDb();
  const next = (d.prepare("SELECT COALESCE(MAX(position), 0) + 1 AS n FROM subtopics WHERE topic_id = ?").get(topicId) as { n: number }).n;
  d.prepare("INSERT INTO subtopics (topic_id, position, title, body) VALUES (?, ?, ?, ?)").run(
    topicId, next, textField(fd, "title", 300), textField(fd, "body", 50000),
  );
  revalidatePath(`/tutor/topics/${topicId}`);
}

// ---------- Classrooms: groups of students inside a course ----------

/** A short join code no course or classroom uses yet, e.g. "K7M2QX9A". */
function newJoinCode(): string {
  const d = getDb();
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L
  for (;;) {
    const code = Array.from(randomBytes(8), (b) => alphabet[b % alphabet.length]).join("");
    const used =
      d.prepare("SELECT 1 FROM courses WHERE signup_code = ? COLLATE NOCASE").get(code) ||
      d.prepare("SELECT 1 FROM classrooms WHERE signup_code = ? COLLATE NOCASE").get(code);
    if (!used) return code;
  }
}

export async function saveClassroom(fd: FormData) {
  const user = await requireUser("tutor");
  const id = Number(fd.get("classroom_id") || 0);
  const name = textField(fd, "name", 120);
  const schedule = String(fd.get("schedule") ?? "").trim().slice(0, 300);
  const meetingUrl = optionalHttpsUrl(fd, "meeting_url", "The live class link");
  const d = getDb();
  if (id) {
    assertAccess(user, { classroomId: id });
    const status = fd.get("status") === "archived" ? "archived" : "active";
    d.prepare("UPDATE classrooms SET name = ?, schedule = ?, meeting_url = ?, status = ? WHERE id = ?").run(name, schedule, meetingUrl, status, id);
    revalidatePath(`/tutor/classrooms/${id}`);
    return;
  }
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const r = d
    .prepare("INSERT INTO classrooms (course_id, name, schedule, meeting_url, signup_code) VALUES (?, ?, ?, ?, ?)")
    .run(courseId, name, schedule, meetingUrl, newJoinCode());
  redirect(`/tutor/classrooms/${Number(r.lastInsertRowid)}`);
}

export async function newClassroomCode(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "classroom_id");
  assertAccess(user, { classroomId: id });
  getDb().prepare("UPDATE classrooms SET signup_code = ? WHERE id = ?").run(newJoinCode(), id);
  revalidatePath(`/tutor/classrooms/${id}`);
}

/** Put students of the course into this classroom (moving them from another one), or take them out. */
export async function setClassroomMembers(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "classroom_id");
  assertAccess(user, { classroomId: id });
  const d = getDb();
  const room = d.prepare("SELECT course_id FROM classrooms WHERE id = ?").get(id) as { course_id: number };
  const userIds = fd.getAll("user_id").map(Number).filter((n) => Number.isInteger(n) && n > 0);
  if (userIds.length === 0) throw new Error("Choose at least one student");
  const remove = fd.get("action") === "remove";
  d.exec("BEGIN");
  try {
    for (const uid of userIds) {
      const enrolled = d.prepare("SELECT 1 FROM enrolments WHERE user_id = ? AND course_id = ? AND status = 'active'").get(uid, room.course_id);
      if (!enrolled) throw new Error("That student is not in this course");
      d.prepare("DELETE FROM classroom_members WHERE user_id = ? AND classroom_id IN (SELECT id FROM classrooms WHERE course_id = ?)").run(uid, room.course_id);
      if (!remove) d.prepare("INSERT INTO classroom_members (classroom_id, user_id) VALUES (?, ?)").run(id, uid);
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  revalidatePath(`/tutor/classrooms/${id}`);
}

// ---------- Materials: files for students, view-only or downloadable ----------

/** A classroom or topic id from the form that must belong to the course, or null for "whole course". */
function optionalCourseChild(fd: FormData, key: "classroom_id" | "topic_id", courseId: number): number | null {
  const v = Number(fd.get(key) || 0);
  if (!v) return null;
  if (!Number.isInteger(v) || v < 0) throw new Error(`Invalid ${key}`);
  const table = key === "classroom_id" ? "classrooms" : "topics";
  const row = getDb().prepare(`SELECT course_id FROM ${table} WHERE id = ?`).get(v) as { course_id: number } | undefined;
  if (row?.course_id !== courseId) throw new Error(`Invalid ${key}`);
  return v;
}

export async function uploadMaterial(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const classroomId = optionalCourseChild(fd, "classroom_id", courseId);
  const topicId = optionalCourseChild(fd, "topic_id", courseId);
  const file = formFiles(fd, "file")[0];
  if (!file) throw new Error("Choose a file");
  const access = fd.get("access") === "download" ? "download" : "view";
  const { stored, mime, size, filename } = await saveMaterialFile(file);
  const finalAccess = access === "view" && !viewableInBrowser(mime) ? "download" : access; // Word etc. can't be shown in a browser
  const title = String(fd.get("title") ?? "").trim().slice(0, 200) || filename.replace(/\.[^.]+$/, "");
  const status = fd.get("publish") === "on" ? "published" : "draft";
  getDb()
    .prepare(
      `INSERT INTO materials (course_id, classroom_id, topic_id, title, description, filename, stored_path, mime, size_bytes, access, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(courseId, classroomId, topicId, title, String(fd.get("description") ?? "").trim().slice(0, 1000), filename, stored, mime, size, finalAccess, status, user.id);
  revalidatePath("/tutor/materials");
}

export async function updateMaterial(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "material_id");
  assertAccess(user, { materialId: id });
  const d = getDb();
  const m = d.prepare("SELECT mime, stored_path, status, access FROM materials WHERE id = ?").get(id) as { mime: string; stored_path: string; status: string; access: string };
  const action = String(fd.get("action"));
  if (action === "delete") {
    d.prepare("DELETE FROM materials WHERE id = ?").run(id);
    fs.rmSync(m.stored_path, { force: true });
  } else if (action === "publish" || action === "unpublish") {
    d.prepare("UPDATE materials SET status = ? WHERE id = ?").run(action === "publish" ? "published" : "draft", id);
  } else if (action === "view" || action === "download") {
    if (action === "view" && !viewableInBrowser(m.mime)) throw new Error("This kind of file can't be shown in a browser, so it can only be downloadable");
    d.prepare("UPDATE materials SET access = ? WHERE id = ?").run(action, id);
  } else {
    throw new Error("Invalid action");
  }
  revalidatePath("/tutor/materials");
}
