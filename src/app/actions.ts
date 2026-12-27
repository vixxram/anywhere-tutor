"use server";

import fs from "node:fs";
import { randomBytes } from "node:crypto";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb, insertTopic } from "@/lib/db";
import { getAttempt, getLibrary, getMockPaper, getQuestion, getSubmission, markConversationRead, studentCanStudyCard, studentHasHomework } from "@/lib/data";
import { cleanTranscript } from "@/lib/transcript";
import { generateSchedule } from "@/lib/billing";
import { aiConfigured, askHelper, libraryRules, draftFeedback, draftOutline, importNotes, importPastPaper, importSyllabus, markAnswer, transcribeSection } from "@/lib/ai";
import { formFiles, loadImportFiles, saveImportFiles, saveMaterialFile, viewableInBrowser } from "@/lib/uploads";
import { checkCitations } from "@/lib/citations";
import { askAllowed, helpWithPhoto, photoFrom } from "@/lib/ask-photo";
import { ASK_TOOLS, photoHelpText, type PhotoHelp } from "@/content/ask-tools";
import { requireUser } from "@/lib/auth";
import { assertAccess, canAccess, canUseConversation, parentsOf, studentCanSeePost } from "@/lib/scope";
import { deliverPending, learnersOf, normalisePhone, notify, staffOf } from "@/lib/notify";
import { markPaid, paymentsConfigured, startCheckout } from "@/lib/payments";
import { appUrl } from "@/lib/url";
import { localToUtc } from "@/lib/time";
import { MESSAGES } from "@/content/messages";
import { FEATURES_ON } from "@/content/features";
import { calendarToken } from "@/lib/calendar";
import { courseType } from "@/content/course-types";
import type { Marking, QuestionLevel } from "@/lib/types";
import { nextReview, recordStudyDay } from "@/lib/learning";
import { CARD_GRADES, HOMEWORK_KINDS, LEARNING_MESSAGES, type CardGrade, type HomeworkKind } from "@/content/learning";
import { FAMILY_MESSAGES } from "@/content/family";
import { joinHomeSchool, linkParentToCode, removePartner } from "@/lib/family";
import { familyOwner } from "@/lib/household";
import { adoptSyllabus, logActivity, parseSyllabusChoice } from "@/lib/homeschool";
import { EXAM_GRADE, EXAM_PROGRAMMES, type SubjectId } from "@/content/homeschool/index";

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
  recordStudyDay(user.id);
  logActivity(user.id, { kind: "answer", topicId: q.topic_id, courseId: courseOfTopic(q.topic_id), detail: q.prompt });
  // Mark in the background so the student is not kept waiting.
  after(() => runMarking(id).catch((e) => console.error("AI marking failed", id, e)));
  redirect(`/student/submissions/${id}`);
}

export type HelperState = {
  question?: string;
  answer?: string;
  covered?: boolean;
  flags?: { text: string; inLibrary: boolean }[];
  help?: PhotoHelp;
  at?: number;
  error?: string;
};

export async function askHelperAction(_prev: HelperState, fd: FormData): Promise<HelperState> {
  const user = await requireUser();
  try {
    const topicId = intField(fd, "topic_id");
    const photo = await photoFrom(fd);
    const question = photo ? String(fd.get("question") ?? "").trim().slice(0, 2000) : textField(fd, "question", 2000);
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
    if (photo) {
      if (user.role === "student" && !askAllowed(user.id).photo) throw new Error(ASK_TOOLS.photoOff);
      if (!aiConfigured()) return { error: "The study helper is not switched on yet. Please ask your tutor." };
      const r = await helpWithPhoto("helper", libraryRules(lib), photo, question, "The learner is studying this part of the course.", lib.topic.course_id);
      if (!r.safe) return { error: "I can only help with questions from this course." };
      if (!r.readable) return { error: ASK_TOOLS.unreadable };
      const help: PhotoHelp = { read: r.question_read, idea: r.idea, hints: r.covered ? r.hints.slice(0, 4) : [], example: r.covered && r.example_question ? { question: r.example_question, steps: r.example_steps } : null };
      const flags = courseType(lib.topic.course_type).citationCheck ? checkCitations(photoHelpText(help), lib.authorities, classTexts(lib)) : [];
      return { question, help, covered: r.covered, flags, at: Date.now() };
    }
    const r = await askHelper(lib, question);
    return { question, answer: r.answer, covered: r.covered, flags: courseType(lib.topic.course_type).citationCheck ? checkCitations(r.answer, lib.authorities, classTexts(lib)) : [] };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Something went wrong" };
  }
}

function courseOfTopic(topicId: number): number | null {
  return (getDb().prepare("SELECT course_id FROM topics WHERE id = ?").get(topicId) as { course_id: number } | undefined)?.course_id ?? null;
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
  notify([s.user_id], { kind: "feedback", ...MESSAGES.feedbackReleased(s.prompt.slice(0, 80)), url: `/student/submissions/${id}`, key: `feedback:${id}` });
  after(deliverPending);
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
  const d = getDb();
  d.prepare("UPDATE topics SET status = ? WHERE id = ?").run(status, id);
  if (status === "published") {
    const t = d.prepare("SELECT course_id, title FROM topics WHERE id = ?").get(id) as { course_id: number; title: string };
    notify(learnersOf(t.course_id), { kind: "notes", ...MESSAGES.newNotes(t.title), url: `/student/topics/${id}`, key: `topic:${id}` });
    after(deliverPending);
  }
  revalidatePath(`/tutor/topics/${id}`);
}

export async function updateTopic(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "topic_id");
  assertAccess(user, { topicId: id });
  getDb()
    // Clearing content_hash marks the lesson as edited, so syllabus updates leave it alone.
    .prepare("UPDATE topics SET title = ?, course = ?, summary = ?, content_hash = NULL WHERE id = ?")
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
  getDb().prepare("UPDATE topics SET content_hash = NULL WHERE id = ?").run(topicId);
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
  if (!FEATURES_ON.recordings) throw new Error("Class recordings are switched off");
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
  recordStudyDay(user.id);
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
    markPaid(id, "manual", ref);
    after(deliverPending);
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

/** A tutor starts (or tops up) a course from a ready-made syllabus. */
export async function adoptReadySyllabus(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const choice = parseSyllabusChoice(fd.get("syllabus"));
  if (!choice) throw new Error("Pick a grade and subject");
  const course = getDb().prepare("SELECT course_type FROM courses WHERE id = ?").get(courseId) as { course_type: string } | undefined;
  if (!course || course.course_type === "homeschool") throw new Error("Not available for this course");
  adoptSyllabus(courseId, choice.grade, choice.subject);
  revalidatePath("/tutor/topics");
}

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
  d.prepare("UPDATE topics SET content_hash = NULL WHERE id = ?").run(topicId);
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
  if (status === "published") materialPublished(getDb().prepare("SELECT last_insert_rowid() AS id").get() as { id: number });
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
    if (action === "publish") materialPublished({ id });
  } else if (action === "view" || action === "download") {
    if (action === "view" && !viewableInBrowser(m.mime)) throw new Error("This kind of file can't be shown in a browser, so it can only be downloadable");
    d.prepare("UPDATE materials SET access = ? WHERE id = ?").run(action, id);
  } else {
    throw new Error("Invalid action");
  }
  revalidatePath("/tutor/materials");
}

function materialPublished({ id }: { id: number }) {
  const m = getDb().prepare("SELECT course_id, classroom_id, title FROM materials WHERE id = ?").get(id) as
    | { course_id: number; classroom_id: number | null; title: string }
    | undefined;
  if (!m) return;
  notify(learnersOf(m.course_id, m.classroom_id), { kind: "material", ...MESSAGES.newMaterial(m.title), url: "/student/materials", key: `material:${id}` });
  after(deliverPending);
}

// ---------- Live classes and the attendance register ----------

const ATTENDANCE = ["present", "late", "absent", "excused"] as const;

/** Schedule a class, optionally repeated weekly (up to 52 times). */
export async function addClassSessions(fd: FormData) {
  const user = await requireUser("tutor");
  const classroomId = intField(fd, "classroom_id");
  assertAccess(user, { classroomId });
  const start = localToUtc(String(fd.get("starts_at") ?? ""));
  if (!start) throw new Error("Choose the date and time of the class");
  const duration = Number(fd.get("duration_minutes") || 60);
  if (!Number.isInteger(duration) || duration < 10 || duration > 600) throw new Error("Length must be 10 to 600 minutes");
  const weeks = Number(fd.get("repeat_weeks") || 1);
  if (!Number.isInteger(weeks) || weeks < 1 || weeks > 52) throw new Error("Repeat for 1 to 52 weeks");
  const title = String(fd.get("title") ?? "").trim().slice(0, 200);
  const ins = getDb().prepare("INSERT INTO class_sessions (classroom_id, starts_at, duration_minutes, title) VALUES (?, ?, ?, ?)");
  for (let w = 0; w < weeks; w++) ins.run(classroomId, new Date(start.getTime() + w * 7 * 864e5).toISOString(), duration, title);
  revalidatePath(`/tutor/classrooms/${classroomId}`);
}

export async function updateClassSession(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "session_id");
  assertAccess(user, { sessionId: id });
  const d = getDb();
  const s = d.prepare("SELECT classroom_id FROM class_sessions WHERE id = ?").get(id) as { classroom_id: number };
  const action = String(fd.get("action"));
  if (action === "cancel" || action === "restore") d.prepare("UPDATE class_sessions SET cancelled = ? WHERE id = ?").run(action === "cancel" ? 1 : 0, id);
  else if (action === "delete") d.prepare("DELETE FROM class_sessions WHERE id = ?").run(id);
  else throw new Error("Invalid action");
  revalidatePath(`/tutor/classrooms/${s.classroom_id}`);
}

/** Save the register: one status per learner in the classroom (blank = not marked). */
export async function saveRegister(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "session_id");
  assertAccess(user, { sessionId: id });
  const d = getDb();
  const members = d
    .prepare("SELECT m.user_id FROM class_sessions s JOIN classroom_members m ON m.classroom_id = s.classroom_id WHERE s.id = ?")
    .all(id) as { user_id: number }[];
  d.exec("BEGIN");
  try {
    for (const { user_id } of members) {
      const v = String(fd.get(`status_${user_id}`) ?? "");
      if (!v) d.prepare("DELETE FROM attendance WHERE session_id = ? AND user_id = ?").run(id, user_id);
      else if ((ATTENDANCE as readonly string[]).includes(v))
        d.prepare(
          `INSERT INTO attendance (session_id, user_id, status, source) VALUES (?, ?, ?, 'tutor')
           ON CONFLICT (session_id, user_id) DO UPDATE SET status = excluded.status, source = 'tutor', marked_at = datetime('now')`,
        ).run(id, user_id, v);
      else throw new Error("Invalid attendance status");
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  revalidatePath(`/tutor/sessions/${id}`);
  redirect(`/tutor/sessions/${id}?saved=1`);
}

// ---------- Quick quizzes (marked against the tutor's answer key) ----------

export async function createQuiz(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const topicId = optionalCourseChild(fd, "topic_id", courseId);
  const r = getDb()
    .prepare("INSERT INTO quizzes (course_id, topic_id, title, description) VALUES (?, ?, ?, ?)")
    .run(courseId, topicId, textField(fd, "title", 200), String(fd.get("description") ?? "").trim().slice(0, 1000));
  redirect(`/tutor/quizzes/${Number(r.lastInsertRowid)}`);
}

export async function updateQuiz(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "quiz_id");
  assertAccess(user, { quizId: id });
  const d = getDb();
  const action = String(fd.get("action"));
  if (action === "details") {
    const q = d.prepare("SELECT course_id FROM quizzes WHERE id = ?").get(id) as { course_id: number };
    d.prepare("UPDATE quizzes SET title = ?, description = ?, topic_id = ? WHERE id = ?").run(
      textField(fd, "title", 200), String(fd.get("description") ?? "").trim().slice(0, 1000), optionalCourseChild(fd, "topic_id", q.course_id), id,
    );
  } else if (action === "publish") {
    const n = (d.prepare("SELECT COUNT(*) AS n FROM quiz_questions WHERE quiz_id = ?").get(id) as { n: number }).n;
    if (n === 0) throw new Error("Add at least one question before publishing");
    d.prepare("UPDATE quizzes SET status = 'published' WHERE id = ?").run(id);
    const q = d.prepare("SELECT course_id, title FROM quizzes WHERE id = ?").get(id) as { course_id: number; title: string };
    notify(learnersOf(q.course_id), { kind: "quiz", ...MESSAGES.newQuiz(q.title), url: `/student/quizzes/${id}`, key: `quiz:${id}` });
    after(deliverPending);
  } else if (action === "unpublish") {
    d.prepare("UPDATE quizzes SET status = 'draft' WHERE id = ?").run(id);
  } else if (action === "delete") {
    d.prepare("DELETE FROM quizzes WHERE id = ?").run(id);
    redirect("/tutor/quizzes");
  } else throw new Error("Invalid action");
  revalidatePath(`/tutor/quizzes/${id}`);
}

/** Add or edit a multiple choice question: 2 to 6 options, one correct. */
export async function saveQuizQuestion(fd: FormData) {
  const user = await requireUser("tutor");
  const quizId = intField(fd, "quiz_id");
  assertAccess(user, { quizId });
  const prompt = textField(fd, "prompt", 2000);
  const raw = fd.getAll("option").map((o) => String(o).trim().slice(0, 500));
  const correctRaw = Number(fd.get("correct"));
  if (!Number.isInteger(correctRaw) || correctRaw < 0 || correctRaw >= raw.length || !raw[correctRaw]) throw new Error("Tick the correct answer");
  // Drop blank options, keeping track of where the correct one ends up.
  const options = raw.filter(Boolean);
  const correct = raw.slice(0, correctRaw).filter(Boolean).length;
  if (options.length < 2 || options.length > 6) throw new Error("Give 2 to 6 answer options");
  const explanation = String(fd.get("explanation") ?? "").trim().slice(0, 2000);
  const d = getDb();
  const qid = Number(fd.get("question_id") || 0);
  if (qid) {
    const own = d.prepare("SELECT 1 FROM quiz_questions WHERE id = ? AND quiz_id = ?").get(qid, quizId);
    if (!own) throw new Error("Question not found");
    d.prepare("UPDATE quiz_questions SET prompt = ?, options = ?, correct = ?, explanation = ? WHERE id = ?").run(prompt, JSON.stringify(options), correct, explanation, qid);
  } else {
    const next = (d.prepare("SELECT COALESCE(MAX(position), 0) + 1 AS n FROM quiz_questions WHERE quiz_id = ?").get(quizId) as { n: number }).n;
    d.prepare("INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct, explanation) VALUES (?, ?, ?, ?, ?, ?)").run(
      quizId, next, prompt, JSON.stringify(options), correct, explanation,
    );
  }
  revalidatePath(`/tutor/quizzes/${quizId}`);
}

export async function deleteQuizQuestion(fd: FormData) {
  const user = await requireUser("tutor");
  const quizId = intField(fd, "quiz_id");
  assertAccess(user, { quizId });
  getDb().prepare("DELETE FROM quiz_questions WHERE id = ? AND quiz_id = ?").run(intField(fd, "question_id"), quizId);
  revalidatePath(`/tutor/quizzes/${quizId}`);
}

/** Mark a learner's quiz at once against the answer key and show the score. */
export async function submitQuiz(fd: FormData) {
  const user = await requireUser("student");
  const quizId = intField(fd, "quiz_id");
  assertAccess(user, { quizId });
  const d = getDb();
  const quiz = d.prepare("SELECT status FROM quizzes WHERE id = ?").get(quizId) as { status: string } | undefined;
  if (quiz?.status !== "published") throw new Error("Quiz not found");
  const questions = d.prepare("SELECT id, options, correct FROM quiz_questions WHERE quiz_id = ?").all(quizId) as { id: number; options: string; correct: number }[];
  const answers: Record<string, number> = {};
  let score = 0;
  for (const q of questions) {
    const v = fd.get(`q_${q.id}`);
    if (v === null || v === "") continue;
    const choice = Number(v);
    if (!Number.isInteger(choice) || choice < 0 || choice >= (JSON.parse(q.options) as string[]).length) throw new Error("Invalid answer");
    answers[q.id] = choice;
    if (choice === q.correct) score++;
  }
  const r = d.prepare("INSERT INTO quiz_attempts (quiz_id, user_id, answers, score, total) VALUES (?, ?, ?, ?, ?)").run(
    quizId, user.id, JSON.stringify(answers), score, questions.length,
  );
  recordStudyDay(user.id);
  const qz = d.prepare("SELECT course_id, topic_id, title FROM quizzes WHERE id = ?").get(quizId) as { course_id: number; topic_id: number | null; title: string };
  logActivity(user.id, { kind: "quiz", courseId: qz.course_id, topicId: qz.topic_id, detail: qz.title, score, total: questions.length });
  redirect(`/student/quizzes/${quizId}?attempt=${Number(r.lastInsertRowid)}`);
}

// ---------- Class noticeboard ----------

/** A learner's question, a tutor's notice, or a reply from anyone who can see the post. */
export async function postToBoard(fd: FormData) {
  const user = await requireUser();
  if (user.role === "parent") throw new Error("Not found");
  const body = textField(fd, "body", 5000);
  const d = getDb();
  const staff = user.role !== "student";
  const parentId = Number(fd.get("parent_id") || 0);
  let courseId: number;
  let classroomId: number | null;
  let kind: "question" | "notice" | "reply";
  if (parentId) {
    if (!Number.isInteger(parentId) || parentId < 0) throw new Error("Invalid parent_id");
    if (staff) assertAccess(user, { postId: parentId });
    else if (!studentCanSeePost(user.id, parentId)) throw new Error("Not found");
    const p = d.prepare("SELECT course_id, classroom_id, parent_id, user_id FROM board_posts WHERE id = ?").get(parentId) as {
      course_id: number; classroom_id: number | null; parent_id: number | null; user_id: number;
    };
    if (p.parent_id) throw new Error("Reply to the first post of the thread");
    ({ course_id: courseId, classroom_id: classroomId } = p);
    kind = "reply";
  } else {
    courseId = intField(fd, "course_id");
    assertAccess(user, { courseId });
    classroomId = optionalCourseChild(fd, "classroom_id", courseId);
    if (classroomId && !staff) {
      const member = d.prepare("SELECT 1 FROM classroom_members WHERE classroom_id = ? AND user_id = ?").get(classroomId, user.id);
      if (!member) throw new Error("Not found");
    }
    kind = staff ? "notice" : "question";
  }
  const r = d
    .prepare("INSERT INTO board_posts (course_id, classroom_id, user_id, parent_id, kind, body, pinned) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(courseId, classroomId, user.id, parentId || null, kind, body, kind === "notice" && fd.get("pinned") === "on" ? 1 : 0);
  const postId = Number(r.lastInsertRowid);
  const title = (d.prepare("SELECT title FROM courses WHERE id = ?").get(courseId) as { title: string }).title;
  const url = (role: "student" | "tutor") => `/${role}/board?course=${courseId}#post-${parentId || postId}`;
  if (kind === "question") notify(staffOf(courseId), { kind: "board", ...MESSAGES.boardQuestion(user.name, title), url: url("tutor") });
  if (kind === "notice") notify(learnersOf(courseId, classroomId), { kind: "board", ...MESSAGES.boardNotice(title), url: url("student"), key: `notice:${postId}` });
  if (kind === "reply") {
    const p = d.prepare("SELECT user_id FROM board_posts WHERE id = ?").get(parentId) as { user_id: number };
    const author = d.prepare("SELECT role FROM users WHERE id = ?").get(p.user_id) as { role: string };
    if (p.user_id !== user.id) notify([p.user_id], { kind: "board", ...MESSAGES.boardReply(user.name), url: url(author.role === "student" ? "student" : "tutor") });
  }
  after(deliverPending);
  revalidatePath(staff ? "/tutor/board" : "/student/board");
}

/** Authors may delete their own posts; staff may delete or pin any post in their courses. */
export async function moderatePost(fd: FormData) {
  const user = await requireUser();
  const id = intField(fd, "post_id");
  const d = getDb();
  const p = d.prepare("SELECT user_id FROM board_posts WHERE id = ?").get(id) as { user_id: number } | undefined;
  if (!p) throw new Error("Not found");
  const staff = user.role !== "student" && canAccess(user, { postId: id });
  const action = String(fd.get("action"));
  if (action === "delete" && (staff || p.user_id === user.id)) d.prepare("DELETE FROM board_posts WHERE id = ?").run(id);
  else if ((action === "pin" || action === "unpin") && staff) d.prepare("UPDATE board_posts SET pinned = ? WHERE id = ?").run(action === "pin" ? 1 : 0, id);
  else throw new Error("Not allowed");
  revalidatePath(staff ? "/tutor/board" : "/student/board");
}

// ---------- Personal study plan ----------

function isoDateField(fd: FormData, key: string): string {
  const v = String(fd.get(key) ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) throw new Error("Choose a date");
  return v;
}

export async function saveStudyPlan(fd: FormData) {
  const user = await requireUser("student");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const examOn = isoDateField(fd, "exam_on");
  const revision = Number(fd.get("revision_weeks") ?? 2);
  if (!Number.isInteger(revision) || revision < 0 || revision > 12) throw new Error("Revision weeks must be 0 to 12");
  getDb()
    .prepare(
      `INSERT INTO study_plans (user_id, course_id, exam_on, revision_weeks) VALUES (?, ?, ?, ?)
       ON CONFLICT (user_id, course_id) DO UPDATE SET exam_on = excluded.exam_on, revision_weeks = excluded.revision_weeks, updated_at = datetime('now')`,
    )
    .run(user.id, courseId, examOn, revision);
  revalidatePath("/student/plan");
}

export async function toggleTopicDone(fd: FormData) {
  const user = await requireUser("student");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  const d = getDb();
  if (fd.get("done") === "1") {
    const r = d.prepare("INSERT OR IGNORE INTO study_done (user_id, topic_id) VALUES (?, ?)").run(user.id, topicId);
    recordStudyDay(user.id);
    if (r.changes) {
      const t = d.prepare("SELECT course_id, title FROM topics WHERE id = ?").get(topicId) as { course_id: number; title: string };
      logActivity(user.id, { kind: "done", courseId: t.course_id, topicId, detail: t.title });
    }
  } else d.prepare("DELETE FROM study_done WHERE user_id = ? AND topic_id = ?").run(user.id, topicId);
  revalidatePath("/student/plan");
  revalidatePath("/student/homework");
  revalidatePath(`/student/topics/${topicId}`);
}

/** The course exam date, the default for every learner's study plan. */
export async function saveExamDate(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const v = String(fd.get("exam_on") ?? "");
  getDb().prepare("UPDATE courses SET exam_on = ? WHERE id = ?").run(v ? isoDateField(fd, "exam_on") : null, courseId);
  revalidatePath("/tutor/topics");
}

// ---------- Reminders: settings and the in-app list ----------

export async function saveReminderSettings(fd: FormData) {
  const user = await requireUser();
  const rawPhone = String(fd.get("phone") ?? "").trim();
  const phone = rawPhone ? normalisePhone(rawPhone) : null;
  if (rawPhone && !phone) throw new Error("Enter a phone number like 5712 3456 or +230 5712 3456");
  const whatsapp = fd.get("notify_whatsapp") === "on";
  if (whatsapp && !phone) throw new Error("Add your phone number to get WhatsApp reminders");
  getDb()
    .prepare("UPDATE users SET phone = ?, notify_email = ?, notify_whatsapp = ? WHERE id = ?")
    .run(phone, fd.get("notify_email") === "on" ? 1 : 0, whatsapp ? 1 : 0, user.id);
  revalidatePath("/notifications");
  redirect("/notifications?saved=1");
}

export async function markNotificationsRead() {
  const user = await requireUser();
  getDb().prepare("UPDATE notifications SET read_at = datetime('now') WHERE user_id = ? AND read_at IS NULL").run(user.id);
  revalidatePath("/notifications");
}

// ---------- Online payment of an instalment ----------

export async function payInstalment(fd: FormData) {
  const user = await requireUser("student");
  const id = intField(fd, "instalment_id");
  if (!paymentsConfigured()) throw new Error("Online payment is not available yet");
  const url = await startCheckout(id, user.id, await appUrl()); // checks the instalment is the learner's own
  redirect(url);
}

// ---------- Calendar feed ----------

export async function renewCalendarLink() {
  const user = await requireUser();
  calendarToken(user.id, true);
  revalidatePath("/student/classes");
  revalidatePath("/tutor/classrooms");
}

// ---------- Flashcards ----------

/** Add one card, or many pasted as "front | back" (or tab separated), one per line. */
export async function addFlashcards(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const topicId = Number(fd.get("topic_id") || 0) || null;
  if (topicId) {
    assertAccess(user, { topicId });
    const t = getDb().prepare("SELECT course_id FROM topics WHERE id = ?").get(topicId) as { course_id: number } | undefined;
    if (t?.course_id !== courseId) throw new Error("Topic is not in this course");
  }
  const cards: { front: string; back: string }[] = [];
  const front = String(fd.get("front") ?? "").trim();
  const back = String(fd.get("back") ?? "").trim();
  if (front || back) {
    if (!front || !back) throw new Error("Write both sides of the card");
    cards.push({ front, back });
  }
  for (const line of String(fd.get("bulk") ?? "").split(/\r?\n/)) {
    if (!line.trim()) continue;
    const parts = line.includes("\t") ? line.split("\t") : line.split("|");
    if (parts.length < 2 || !parts[0].trim() || !parts.slice(1).join("|").trim()) throw new Error(`Each line needs a front and a back: “${line.slice(0, 60)}”`);
    cards.push({ front: parts[0].trim(), back: parts.slice(1).join("|").trim() });
  }
  if (cards.length === 0) throw new Error("Add at least one card");
  if (cards.length > 300) throw new Error("Add at most 300 cards at a time");
  if (cards.some((c) => c.front.length > 1000 || c.back.length > 3000)) throw new Error("A card is too long");
  const ins = getDb().prepare("INSERT INTO flashcards (course_id, topic_id, front, back) VALUES (?, ?, ?, ?)");
  for (const c of cards) ins.run(courseId, topicId, c.front, c.back);
  revalidatePath("/tutor/cards");
}

export async function updateFlashcard(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "card_id");
  assertAccess(user, { cardId: id });
  const d = getDb();
  if (fd.get("action") === "delete") d.prepare("DELETE FROM flashcards WHERE id = ?").run(id);
  else d.prepare("UPDATE flashcards SET front = ?, back = ? WHERE id = ?").run(textField(fd, "front", 1000), textField(fd, "back", 3000), id);
  revalidatePath("/tutor/cards");
}

/** A learner's answer to "did you know it?": schedules the card's next review. */
export async function reviewFlashcard(fd: FormData) {
  const user = await requireUser("student");
  const cardId = intField(fd, "card_id");
  const grade = String(fd.get("grade")) as CardGrade;
  if (!CARD_GRADES.some((g) => g.id === grade)) throw new Error("Invalid grade");
  if (!studentCanStudyCard(user.id, cardId)) throw new Error("Not found");
  const deck = String(fd.get("deck") ?? "all");
  if (!/^(all|[tc]\d+)$/.test(deck)) throw new Error("Invalid deck");
  const d = getDb();
  const prev = d.prepare("SELECT box FROM flashcard_reviews WHERE user_id = ? AND card_id = ?").get(user.id, cardId) as { box: number } | undefined;
  const { box, dueOn } = nextReview(prev?.box ?? 0, grade);
  d.prepare(
    `INSERT INTO flashcard_reviews (user_id, card_id, box, due_on, reps, lapses) VALUES (?, ?, ?, ?, 1, ?)
     ON CONFLICT (user_id, card_id) DO UPDATE SET box = excluded.box, due_on = excluded.due_on, reps = reps + 1,
       lapses = lapses + excluded.lapses, reviewed_at = datetime('now')`,
  ).run(user.id, cardId, box, dueOn, grade === "again" ? 1 : 0);
  recordStudyDay(user.id);
  // One timeline entry per flashcard session (none in the last 10 minutes), not one per card.
  if (!d.prepare("SELECT 1 FROM activity_events WHERE user_id = ? AND kind = 'cards' AND created_at >= datetime('now', '-10 minutes')").get(user.id)) {
    const c = d.prepare("SELECT f.course_id, f.topic_id, t.title FROM flashcards f LEFT JOIN topics t ON t.id = f.topic_id WHERE f.id = ?").get(cardId) as { course_id: number; topic_id: number | null; title: string | null };
    logActivity(user.id, { kind: "cards", courseId: c.course_id, topicId: c.topic_id, detail: c.title ?? "Flashcards" });
  }
  redirect(`/student/cards/study?deck=${deck}`);
}

// ---------- Streak goal and private notes ----------

export async function saveWeeklyGoal(fd: FormData) {
  const user = await requireUser("student");
  const goal = Number(fd.get("weekly_goal"));
  if (!Number.isInteger(goal) || goal < 1 || goal > 7) throw new Error("Choose 1 to 7 days");
  getDb().prepare("UPDATE users SET weekly_goal = ? WHERE id = ?").run(goal, user.id);
  revalidatePath("/student");
  revalidatePath("/student/progress");
}

export async function saveTopicNote(fd: FormData) {
  const user = await requireUser("student");
  const topicId = intField(fd, "topic_id");
  assertAccess(user, { topicId });
  const d = getDb();
  const t = d.prepare("SELECT status FROM topics WHERE id = ?").get(topicId) as { status: string } | undefined;
  if (t?.status !== "published") throw new Error("Not found");
  const body = String(fd.get("body") ?? "").trim();
  if (body.length > 50000) throw new Error("Notes are too long");
  if (!body) d.prepare("DELETE FROM topic_notes WHERE user_id = ? AND topic_id = ?").run(user.id, topicId);
  else {
    d.prepare(
      `INSERT INTO topic_notes (user_id, topic_id, body) VALUES (?, ?, ?)
       ON CONFLICT (user_id, topic_id) DO UPDATE SET body = excluded.body, updated_at = datetime('now')`,
    ).run(user.id, topicId, body);
    recordStudyDay(user.id);
  }
  revalidatePath(`/student/topics/${topicId}`);
  revalidatePath("/student/notes");
}

// ---------- Homework ----------

export async function createHomework(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const d = getDb();
  const [kind, refRaw] = String(fd.get("what") ?? "").split(":");
  if (!(kind in HOMEWORK_KINDS)) throw new Error("Choose what to set");
  const refId = kind === "task" ? null : Number(refRaw);
  if (refId !== null && (!Number.isInteger(refId) || refId <= 0)) throw new Error("Choose what to set");
  // The work must be in this course and visible to learners.
  const ref =
    kind === "quiz" ? d.prepare("SELECT title FROM quizzes WHERE id = ? AND course_id = ? AND status = 'published'").get(refId, courseId)
    : kind === "topic" ? d.prepare("SELECT title FROM topics WHERE id = ? AND course_id = ? AND status = 'published'").get(refId, courseId)
    : kind === "question" ? d.prepare(
        "SELECT substr(q.prompt, 1, 80) AS title FROM questions q JOIN topics t ON t.id = q.topic_id WHERE q.id = ? AND t.course_id = ? AND t.status = 'published' AND q.status = 'approved'",
      ).get(refId, courseId)
    : { title: "" };
  if (!ref) throw new Error("That item is not published in this course");
  const classroomId = Number(fd.get("classroom_id") || 0) || null;
  if (classroomId) {
    const r = d.prepare("SELECT course_id FROM classrooms WHERE id = ?").get(classroomId) as { course_id: number } | undefined;
    if (r?.course_id !== courseId) throw new Error("Classroom is not in this course");
  }
  const typed = String(fd.get("title") ?? "").trim().slice(0, 200);
  const title = typed || (ref as { title: string }).title;
  if (!title) throw new Error("Give the task a title");
  const dueOn = isoDateField(fd, "due_on");
  const instructions = String(fd.get("instructions") ?? "").trim().slice(0, 5000);
  const r = d
    .prepare("INSERT INTO assignments (course_id, classroom_id, kind, ref_id, title, instructions, due_on, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(courseId, classroomId, kind as HomeworkKind, refId, title, instructions, dueOn, user.id);
  notify(learnersOf(courseId, classroomId), {
    kind: "homework", ...LEARNING_MESSAGES.homeworkSet(title, dueOn), url: "/student/homework", key: `homework:${Number(r.lastInsertRowid)}`,
  });
  after(() => deliverPending().catch((e) => console.error("Reminder delivery failed", e)));
  revalidatePath("/tutor/homework");
}

/**
 * One click after class: set a ready-made exam course's homework for the week (the
 * week's notes, quiz and writing task, plus its tasks), due on the date the tutor picks.
 * Items already set for the same group are not set twice.
 */
export async function setSyllabusHomework(fd: FormData) {
  const user = await requireUser("tutor");
  const courseId = intField(fd, "course_id");
  assertAccess(user, { courseId });
  const d = getDb();
  const course = d.prepare("SELECT grade, subject FROM courses WHERE id = ?").get(courseId) as { grade: number | null; subject: string | null } | undefined;
  if (!course || course.grade !== EXAM_GRADE || !course.subject) throw new Error("This course does not follow an exam course");
  const lessonId = String(fd.get("lesson") ?? "");
  const entry = EXAM_PROGRAMMES[course.subject as SubjectId]?.guide.find((g) => g.homework?.lesson === lessonId);
  if (!entry?.homework) throw new Error("Choose a week");
  const classroomId = Number(fd.get("classroom_id") || 0) || null;
  if (classroomId) {
    const r = d.prepare("SELECT course_id FROM classrooms WHERE id = ?").get(classroomId) as { course_id: number } | undefined;
    if (r?.course_id !== courseId) throw new Error("Classroom is not in this course");
  }
  const dueOn = isoDateField(fd, "due_on");
  const topic = d
    .prepare("SELECT id, title FROM topics WHERE course_id = ? AND slug = ? AND status = 'published'")
    .get(courseId, `hs-${courseId}-${lessonId}`) as { id: number; title: string } | undefined;
  const items: { kind: HomeworkKind; refId: number | null; title: string }[] = [];
  if (topic) {
    items.push({ kind: "topic", refId: topic.id, title: `Read: ${topic.title}` });
    const quiz = d.prepare("SELECT id, title FROM quizzes WHERE topic_id = ? AND status = 'published' ORDER BY id LIMIT 1").get(topic.id) as { id: number; title: string } | undefined;
    if (quiz) items.push({ kind: "quiz", refId: quiz.id, title: quiz.title });
    const q = d.prepare("SELECT id, prompt FROM questions WHERE topic_id = ? AND status = 'approved' ORDER BY id LIMIT 1").get(topic.id) as { id: number; prompt: string } | undefined;
    if (q) items.push({ kind: "question", refId: q.id, title: `Writing task: ${q.prompt.slice(0, 120)}` });
  }
  for (const t of entry.homework.tasks) items.push({ kind: "task", refId: null, title: t.slice(0, 200) });
  const exists = d.prepare(
    "SELECT 1 FROM assignments WHERE course_id = ? AND classroom_id IS ? AND kind = ? AND ref_id IS ? AND title = ? AND due_on >= date('now')",
  );
  const ins = d.prepare("INSERT INTO assignments (course_id, classroom_id, kind, ref_id, title, instructions, due_on, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  let added = 0;
  d.exec("BEGIN");
  try {
    for (const it of items) {
      if (exists.get(courseId, classroomId, it.kind, it.refId, it.title)) continue;
      ins.run(courseId, classroomId, it.kind, it.refId, it.title, "", dueOn, user.id);
      added++;
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  if (added) {
    const title = topic ? topic.title : entry.title;
    notify(learnersOf(courseId, classroomId), {
      kind: "homework", ...LEARNING_MESSAGES.homeworkSet(title, dueOn), url: "/student/homework", key: `homework-week:${courseId}:${classroomId ?? 0}:${lessonId}:${dueOn}`,
    });
    after(() => deliverPending().catch((e) => console.error("Reminder delivery failed", e)));
  }
  revalidatePath("/tutor/homework");
  revalidatePath("/tutor/topics");
}

export async function deleteHomework(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "assignment_id");
  assertAccess(user, { assignmentId: id });
  getDb().prepare("DELETE FROM assignments WHERE id = ?").run(id);
  revalidatePath("/tutor/homework");
}

/** A learner ticks homework off (or un-ticks it). Reading homework also marks the notes studied. */
export async function markHomeworkDone(fd: FormData) {
  const user = await requireUser("student");
  const id = intField(fd, "assignment_id");
  if (!studentHasHomework(user.id, id)) throw new Error("Not found");
  const d = getDb();
  const a = d.prepare("SELECT kind, ref_id FROM assignments WHERE id = ?").get(id) as { kind: string; ref_id: number | null };
  if (fd.get("done") === "1") {
    d.prepare("INSERT OR IGNORE INTO assignment_done (assignment_id, user_id) VALUES (?, ?)").run(id, user.id);
    if (a.kind === "topic" && a.ref_id) d.prepare("INSERT OR IGNORE INTO study_done (user_id, topic_id) VALUES (?, ?)").run(user.id, a.ref_id);
    recordStudyDay(user.id);
  } else d.prepare("DELETE FROM assignment_done WHERE assignment_id = ? AND user_id = ?").run(id, user.id);
  revalidatePath("/student/homework");
  revalidatePath("/student");
}

// ---------- Review my mistakes ----------

export async function retryMistakes(fd: FormData) {
  const user = await requireUser("student");
  const d = getDb();
  const ids = fd.getAll("question_id").map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 50);
  let tried = 0;
  let fixed = 0;
  const ins = d.prepare("INSERT INTO quiz_retries (user_id, question_id, chosen, correct) VALUES (?, ?, ?, ?)");
  for (const qid of ids) {
    const v = fd.get(`q_${qid}`);
    if (v === null || v === "") continue;
    const q = d.prepare("SELECT q.quiz_id, q.options, q.correct, z.status FROM quiz_questions q JOIN quizzes z ON z.id = q.quiz_id WHERE q.id = ?").get(qid) as
      | { quiz_id: number; options: string; correct: number; status: string } | undefined;
    if (!q || q.status !== "published" || !canAccess(user, { quizId: q.quiz_id })) throw new Error("Not found");
    const chosen = Number(v);
    if (!Number.isInteger(chosen) || chosen < 0 || chosen >= (JSON.parse(q.options) as string[]).length) throw new Error("Invalid answer");
    ins.run(user.id, qid, chosen, chosen === q.correct ? 1 : 0);
    tried++;
    if (chosen === q.correct) fixed++;
  }
  if (tried) recordStudyDay(user.id);
  redirect(`/student/mistakes?tried=${tried}&fixed=${fixed}`);
}

// ---------- Comment bank ----------

export async function saveComment(fd: FormData) {
  const user = await requireUser("tutor");
  const body = textField(fd, "body", 1000);
  const d = getDb();
  const n = (d.prepare("SELECT COUNT(*) AS n FROM comment_bank WHERE user_id = ?").get(user.id) as { n: number }).n;
  if (n >= 200) throw new Error("You can keep up to 200 comments. Delete some first.");
  d.prepare("INSERT INTO comment_bank (user_id, body) VALUES (?, ?)").run(user.id, body);
  revalidatePath("/tutor/submissions/[id]", "page");
}

export async function deleteComment(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "comment_id");
  getDb().prepare("DELETE FROM comment_bank WHERE id = ? AND user_id = ?").run(id, user.id);
  revalidatePath("/tutor/submissions/[id]", "page");
}

// ---------- Class recap ----------

/** What was covered in class, shown to the classroom's learners; optionally set as homework too. */
export async function saveSessionRecap(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "session_id");
  assertAccess(user, { sessionId: id });
  const d = getDb();
  const s = d
    .prepare("SELECT s.recap_at, s.classroom_id, r.course_id, r.name FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id WHERE s.id = ?")
    .get(id) as { recap_at: string | null; classroom_id: number; course_id: number; name: string };
  const recap = String(fd.get("recap") ?? "").trim();
  if (recap.length > 20000) throw new Error("Class notes are too long");
  d.prepare("UPDATE class_sessions SET recap = ?, recap_at = COALESCE(recap_at, CASE WHEN ? <> '' THEN datetime('now') END) WHERE id = ?").run(recap || null, recap, id);
  const learners = learnersOf(s.course_id, s.classroom_id);
  if (recap && !s.recap_at) notify(learners, { kind: "class", ...LEARNING_MESSAGES.classRecap(s.name), url: "/student/classes", key: `recap:${id}` });
  const homework = String(fd.get("homework") ?? "").trim().slice(0, 200);
  if (homework) {
    const dueOn = isoDateField(fd, "due_on");
    const r = d
      .prepare("INSERT INTO assignments (course_id, classroom_id, kind, ref_id, title, instructions, due_on, created_by) VALUES (?, ?, 'task', NULL, ?, '', ?, ?)")
      .run(s.course_id, s.classroom_id, homework, dueOn, user.id);
    notify(learners, { kind: "homework", ...LEARNING_MESSAGES.homeworkSet(homework, dueOn), url: "/student/homework", key: `homework:${Number(r.lastInsertRowid)}` });
  }
  after(() => deliverPending().catch((e) => console.error("Reminder delivery failed", e)));
  revalidatePath(`/tutor/sessions/${id}`);
  redirect(`/tutor/sessions/${id}?saved=recap`);
}

// ---------- Private messages ----------

/** Where each kind of reader opens a conversation. */
function conversationUrl(role: string, courseId: number, studentId: number): string {
  if (role === "student") return `/student/messages?course=${courseId}`;
  if (role === "parent") return `/parent/messages?child=${studentId}&course=${courseId}`;
  return `/tutor/messages?course=${courseId}&student=${studentId}`;
}

export async function sendMessage(fd: FormData) {
  const user = await requireUser();
  const courseId = intField(fd, "course_id");
  const studentId = intField(fd, "student_id");
  const body = textField(fd, "body", 5000);
  if (!canUseConversation(user, courseId, studentId)) throw new Error("Not found");
  const d = getDb();
  d.prepare("INSERT INTO messages (course_id, student_id, sender_id, body) VALUES (?, ?, ?, ?)").run(courseId, studentId, user.id, body);
  markConversationRead(user.id, courseId, studentId);

  // Tell everyone else in the conversation. One alert per person per half hour is enough.
  const course = d.prepare("SELECT title FROM courses WHERE id = ?").get(courseId) as { title: string };
  const note = { kind: "message", ...FAMILY_MESSAGES.newMessage(user.name, course.title), key: `msg:${courseId}:${studentId}:${user.id}:${Math.floor(Date.now() / 1_800_000)}` };
  const others = (ids: number[]) => ids.filter((id) => id !== user.id);
  notify(others([studentId]), { ...note, url: conversationUrl("student", courseId, studentId) });
  notify(others(parentsOf(studentId)), { ...note, url: conversationUrl("parent", courseId, studentId) });
  notify(others(staffOf(courseId)), { ...note, url: conversationUrl("tutor", courseId, studentId) });
  after(deliverPending);

  revalidatePath("/", "layout");
  redirect(`${conversationUrl(user.role, courseId, studentId)}#latest`);
}

// ---------- Family view ----------

const FAMILY_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** A learner creates (or replaces) the code a parent uses to link to them. */
export async function createFamilyCode() {
  const user = await requireUser("student");
  const d = getDb();
  for (let i = 0; i < 5; i++) {
    const bytes = randomBytes(8);
    const code = Array.from(bytes, (b) => FAMILY_ALPHABET[b % FAMILY_ALPHABET.length]).join("");
    const clash = d.prepare("SELECT 1 FROM users WHERE family_code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM partner_codes WHERE code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM courses WHERE signup_code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM classrooms WHERE signup_code = ? COLLATE NOCASE").get(code);
    if (clash) continue;
    d.prepare("UPDATE users SET family_code = ? WHERE id = ?").run(code, user.id);
    revalidatePath("/student/family");
    return;
  }
  throw new Error("Could not make a code. Try again.");
}

/** A learner removes a linked parent. */
export async function unlinkParent(fd: FormData) {
  const user = await requireUser("student");
  const parentId = intField(fd, "parent_id");
  getDb().prepare("DELETE FROM family_links WHERE parent_id = ? AND student_id = ?").run(parentId, user.id);
  revalidatePath("/student/family");
}

/** A signed-in parent adds another child with the child's family code. */
export async function linkChild(fd: FormData) {
  const user = await requireUser("parent");
  const code = String(fd.get("code") ?? "").trim().slice(0, 40);
  const child = code ? linkParentToCode(user.id, user.name, code) : null;
  if (!child) {
    // Not a child's family code: maybe a partner code for a home school.
    const joined = code ? joinHomeSchool(user.id, user.name, code) : "bad_code";
    if (joined === "joined") {
      revalidatePath("/parent", "layout");
      redirect("/parent/school");
    }
    redirect(`/parent/family?error=${joined === "bad_code" ? "code" : joined}`);
  }
  revalidatePath("/parent", "layout");
  redirect(`/parent?child=${child}`);
}

/** A home school owner creates (or replaces) the one-time code their partner joins with. */
export async function createPartnerCode() {
  const user = await requireUser("parent");
  if (familyOwner(user.id) !== user.id) throw new Error("Only the parent who started the home school can invite a partner");
  const d = getDb();
  for (let i = 0; i < 5; i++) {
    const code = Array.from(randomBytes(8), (b) => FAMILY_ALPHABET[b % FAMILY_ALPHABET.length]).join("");
    const clash = d.prepare("SELECT 1 FROM users WHERE family_code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM partner_codes WHERE code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM courses WHERE signup_code = ? COLLATE NOCASE").get(code)
      || d.prepare("SELECT 1 FROM classrooms WHERE signup_code = ? COLLATE NOCASE").get(code);
    if (clash) continue;
    d.prepare("INSERT INTO partner_codes (owner_id, code) VALUES (?, ?) ON CONFLICT(owner_id) DO UPDATE SET code = excluded.code, created_at = datetime('now')").run(user.id, code);
    revalidatePath("/parent/school");
    return;
  }
  throw new Error("Could not make a code. Try again.");
}

/** A home school owner removes their partner. */
export async function removePartnerAction(fd: FormData) {
  const user = await requireUser("parent");
  removePartner(user.id, intField(fd, "partner_id"));
  revalidatePath("/parent", "layout");
}

/** A parent stops following a child. */
export async function unlinkChild(fd: FormData) {
  const user = await requireUser("parent");
  const studentId = intField(fd, "student_id");
  getDb().prepare("DELETE FROM family_links WHERE parent_id = ? AND student_id = ?").run(user.id, studentId);
  revalidatePath("/parent", "layout");
  redirect("/parent/family");
}
