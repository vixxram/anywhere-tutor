"use server";

import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { getLibrary, getQuestion, getScan } from "@/lib/data";
import { reviewScan, type ScanReview } from "@/lib/ai";
import { checkCitations } from "@/lib/citations";
import { requireUser, type User } from "@/lib/auth";
import { assertAccess, canSeeScan } from "@/lib/scope";
import { deliverPending, learnersOf, notify, staffOf } from "@/lib/notify";
import { formFiles, MATERIALS_DIR } from "@/lib/uploads";
import { loadScanPages, pdfPath, removeScanFiles, saveScanPages } from "@/lib/scan-files";
import { recordStudyDay } from "@/lib/learning";
import { courseType } from "@/content/course-types";
import { MESSAGES } from "@/content/messages";
import { SCAN_MESSAGES, SCANNER_TEXT, type ScanKind } from "@/content/scanner";

// The scanner. Learners scan notes or written work and may share it with their
// tutor and ask for feedback; tutors scan notes for the whole course (saved as a
// material) or a learner's work. Feedback follows the same rule as answers: the
// first marking is for the tutor, and the learner sees only what the tutor releases.

export type ScanResult = { ok?: true; href?: string; error?: string };

function int(fd: FormData, key: string): number {
  const n = Number(fd.get(key));
  if (!Number.isInteger(n) || n <= 0) throw new Error(`Invalid ${key}`);
  return n;
}

function optInt(fd: FormData, key: string): number | null {
  const v = String(fd.get(key) ?? "").trim();
  if (!v || v === "0") return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw new Error(`Invalid ${key}`);
  return n;
}

const text = (fd: FormData, key: string, max: number) => String(fd.get(key) ?? "").trim().slice(0, max);
const on = (fd: FormData, key: string) => fd.get(key) === "on";

/** A topic of this course (published, for learners), or null. */
function checkTopic(topicId: number | null, courseId: number, forLearner: boolean): number | null {
  if (!topicId) return null;
  const t = getDb().prepare("SELECT course_id, status FROM topics WHERE id = ?").get(topicId) as { course_id: number; status: string } | undefined;
  if (!t || t.course_id !== courseId || (forLearner && t.status !== "published")) throw new Error("Topic not found");
  return topicId;
}

/** A question of this topic (approved, for learners), or null. */
async function checkQuestion(questionId: number | null, topicId: number | null, forLearner: boolean): Promise<number | null> {
  if (!questionId) return null;
  const q = await getQuestion(questionId, { forTutor: !forLearner });
  if (!q || q.topic_id !== topicId) throw new Error("Question not found");
  return questionId;
}

/** Cost control: feedback requests per learner per 24 hours (SCAN_DAILY_LIMIT, default 10). */
function checkFeedbackLimit(userId: number) {
  const limit = Number(process.env.SCAN_DAILY_LIMIT || 10);
  const used = (
    getDb()
      .prepare("SELECT COUNT(*) AS n FROM scans WHERE student_id = ? AND created_by = student_id AND requested_at >= datetime('now', '-1 day')")
      .get(userId) as { n: number }
  ).n;
  if (used >= limit) throw new Error(SCANNER_TEXT.limit(limit));
}

const kindOf = (fd: FormData): ScanKind => (fd.get("kind") === "notes" ? "notes" : "work");

/** Save a new scan. Called from the scanner in the browser, so it returns errors instead of throwing. */
export async function createScan(fd: FormData): Promise<ScanResult> {
  const user = await requireUser();
  try {
    const courseId = int(fd, "course_id");
    assertAccess(user, { courseId });
    const files = formFiles(fd, "pages");
    const title = text(fd, "title", 200) || `Scan of ${new Date().toISOString().slice(0, 10)}`;
    const message = text(fd, "message", 2000);
    if (user.role === "student") return await learnerScan(user, fd, courseId, files, title, message);
    if (fd.get("target") === "course") return await courseScan(user, fd, courseId, files, title, message);
    return await tutorScanForLearner(user, fd, courseId, files, title, message);
  } catch (e) {
    console.error("Scan failed", e);
    return { error: e instanceof Error ? e.message : "The scan could not be saved. Please try again." };
  }
}

async function learnerScan(user: User, fd: FormData, courseId: number, files: File[], title: string, message: string): Promise<ScanResult> {
  const kind = kindOf(fd);
  const topicId = checkTopic(optInt(fd, "topic_id"), courseId, true);
  const questionId = kind === "work" ? await checkQuestion(optInt(fd, "question_id"), topicId, true) : null;
  const wantsFeedback = on(fd, "feedback");
  const shared = on(fd, "share") || wantsFeedback ? 1 : 0;
  if (wantsFeedback && !topicId) throw new Error(`Choose the ${courseType(courseOf(courseId)).terms.topic} this scan is about, so your tutor can give feedback.`);
  if (wantsFeedback) checkFeedbackLimit(user.id);
  const saved = await saveScanPages(files);
  const { lastInsertRowid } = getDb()
    .prepare(
      `INSERT INTO scans (course_id, topic_id, question_id, student_id, created_by, kind, title, message, shared, pages_dir, page_count, pdf_bytes, feedback_status, requested_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ${wantsFeedback ? "datetime('now')" : "NULL"})`,
    )
    .run(courseId, topicId, questionId, user.id, user.id, kind, title, message, shared, saved.dir, saved.pages, saved.pdfBytes, wantsFeedback ? "requested" : "none");
  const id = Number(lastInsertRowid);
  recordStudyDay(user.id);
  if (shared) tellStaff(id, user.name, title, wantsFeedback);
  if (wantsFeedback) after(() => runScanReview(id).catch((e) => console.error("Scan review failed", id, e)));
  revalidatePath("/student/scans");
  return { ok: true, href: `/student/scans/${id}` };
}

/** A tutor's notes or handout for the whole course (or one classroom): saved as a material. */
async function courseScan(user: User, fd: FormData, courseId: number, files: File[], title: string, message: string): Promise<ScanResult> {
  const classroomId = optInt(fd, "classroom_id");
  if (classroomId) {
    const r = getDb().prepare("SELECT course_id FROM classrooms WHERE id = ?").get(classroomId) as { course_id: number } | undefined;
    if (r?.course_id !== courseId) throw new Error("Classroom not found");
  }
  const topicId = checkTopic(optInt(fd, "topic_id"), courseId, false);
  const access = fd.get("access") === "download" ? "download" : "view";
  const publish = on(fd, "publish");
  const saved = await saveScanPages(files);
  fs.mkdirSync(MATERIALS_DIR, { recursive: true });
  const stored = path.join(MATERIALS_DIR, randomUUID());
  fs.copyFileSync(pdfPath(saved.dir), stored);
  removeScanFiles(saved.dir);
  const filename = `${title.replace(/[^\w\- ]+/g, "").trim().slice(0, 100) || "scan"}.pdf`;
  const { lastInsertRowid } = getDb()
    .prepare(
      `INSERT INTO materials (course_id, classroom_id, topic_id, title, description, filename, stored_path, mime, size_bytes, access, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'application/pdf', ?, ?, ?, ?)`,
    )
    .run(courseId, classroomId, topicId, title, message.slice(0, 1000), filename, stored, saved.pdfBytes, access, publish ? "published" : "draft", user.id);
  if (publish) {
    notify(learnersOf(courseId, classroomId), { kind: "material", ...MESSAGES.newMaterial(title), url: "/student/materials", key: `material:${Number(lastInsertRowid)}` });
    after(deliverPending);
  }
  revalidatePath("/tutor/materials");
  return { ok: true, href: "/tutor/materials" };
}

/** A tutor's scan for one learner: their marked script, or notes just for them. */
async function tutorScanForLearner(user: User, fd: FormData, courseId: number, files: File[], title: string, message: string): Promise<ScanResult> {
  const studentId = int(fd, "student_id");
  const enrolled = getDb()
    .prepare("SELECT 1 FROM enrolments e JOIN users u ON u.id = e.user_id WHERE e.course_id = ? AND e.user_id = ? AND e.status = 'active' AND u.role = 'student'")
    .get(courseId, studentId);
  if (!enrolled) throw new Error("Choose a learner on this course");
  const kind = kindOf(fd);
  const topicId = checkTopic(optInt(fd, "topic_id"), courseId, false);
  const questionId = kind === "work" ? await checkQuestion(optInt(fd, "question_id"), topicId, false) : null;
  const mark = on(fd, "mark");
  if (mark && !topicId) throw new Error(`Choose the ${courseType(courseOf(courseId)).terms.topic}, so the first marking can use its notes.`);
  const saved = await saveScanPages(files);
  const { lastInsertRowid } = getDb()
    .prepare(
      `INSERT INTO scans (course_id, topic_id, question_id, student_id, created_by, kind, title, message, shared, pages_dir, page_count, pdf_bytes, feedback_status, requested_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ${mark ? "datetime('now')" : "NULL"})`,
    )
    .run(courseId, topicId, questionId, studentId, user.id, kind, title, message, saved.dir, saved.pages, saved.pdfBytes, mark ? "requested" : "none");
  const id = Number(lastInsertRowid);
  notify([studentId], { kind: "scan", ...SCAN_MESSAGES.sentToLearner(title), url: `/student/scans/${id}`, key: `scan-sent:${id}` });
  after(deliverPending);
  if (mark) after(() => runScanReview(id).catch((e) => console.error("Scan review failed", id, e)));
  revalidatePath("/tutor/scans");
  return { ok: true, href: `/tutor/scans/${id}` };
}

function courseOf(courseId: number): string {
  return (getDb().prepare("SELECT course_type FROM courses WHERE id = ?").get(courseId) as { course_type: string } | undefined)?.course_type ?? "bar_exam";
}

function tellStaff(id: number, name: string, title: string, feedback: boolean) {
  const s = getDb().prepare("SELECT course_id FROM scans WHERE id = ?").get(id) as { course_id: number };
  const msg = feedback ? SCAN_MESSAGES.feedbackAsked(name, title) : SCAN_MESSAGES.shared(name, title);
  notify(staffOf(s.course_id), { kind: "scan", ...msg, url: `/tutor/scans/${id}`, key: `scan-${feedback ? "ask" : "share"}:${id}` });
  after(deliverPending);
}

/** Prepare the first marking of a scan for the tutor. */
async function runScanReview(id: number) {
  const s = await getScan(id);
  if (!s || !s.topic_id) return;
  try {
    const lib = await getLibrary(s.topic_id);
    const question = s.question_id ? await getQuestion(s.question_id, { forTutor: true }) : null;
    const review: ScanReview = await reviewScan(lib, loadScanPages(s.pages_dir, s.page_count), { kind: s.kind, question, message: s.message });
    if (courseType(lib.topic.course_type).citationCheck) {
      review.citation_check = checkCitations(`${review.transcription}\n\n${review.draft_feedback}`, lib.authorities, lib.transcripts.map((r) => r.transcript));
    }
    getDb()
      .prepare("UPDATE scans SET review = ?, review_error = NULL, feedback_status = CASE WHEN feedback_status = 'released' THEN 'released' ELSE 'drafted' END WHERE id = ?")
      .run(JSON.stringify(review), id);
  } catch (e) {
    getDb().prepare("UPDATE scans SET review_error = ? WHERE id = ?").run(e instanceof Error ? e.message.slice(0, 500) : "Failed", id);
    throw e;
  }
}

async function scanFor(user: User, fd: FormData) {
  const id = int(fd, "scan_id");
  if (!canSeeScan(user, id)) throw new Error("Not found");
  const s = await getScan(id);
  if (!s) throw new Error("Not found");
  return s;
}

// ---------- Learner ----------

export async function shareScan(fd: FormData) {
  const user = await requireUser("student");
  const s = await scanFor(user, fd);
  if (s.created_by !== user.id) throw new Error("Not found");
  if (!s.shared) {
    getDb().prepare("UPDATE scans SET shared = 1 WHERE id = ?").run(s.id);
    tellStaff(s.id, user.name, s.title, false);
  }
  revalidatePath(`/student/scans/${s.id}`);
}

export async function requestScanFeedback(fd: FormData) {
  const user = await requireUser("student");
  const s = await scanFor(user, fd);
  if (s.created_by !== user.id) throw new Error("Not found");
  if (s.feedback_status !== "none") return;
  const topicId = checkTopic(optInt(fd, "topic_id") ?? s.topic_id, s.course_id, true);
  if (!topicId) throw new Error(`Choose the ${courseType(s.course_type).terms.topic} this scan is about`);
  checkFeedbackLimit(user.id);
  getDb()
    .prepare("UPDATE scans SET topic_id = ?, shared = 1, feedback_status = 'requested', requested_at = datetime('now') WHERE id = ?")
    .run(topicId, s.id);
  tellStaff(s.id, user.name, s.title, true);
  after(() => runScanReview(s.id).catch((e) => console.error("Scan review failed", s.id, e)));
  revalidatePath(`/student/scans/${s.id}`);
}

// ---------- Tutor ----------

export async function runScanReviewAction(fd: FormData) {
  const user = await requireUser("tutor");
  const s = await scanFor(user, fd);
  const topicId = checkTopic(optInt(fd, "topic_id") ?? s.topic_id, s.course_id, false);
  if (!topicId) throw new Error(`Choose the ${courseType(s.course_type).terms.topic} first`);
  getDb()
    .prepare(
      `UPDATE scans SET topic_id = ?, feedback_status = CASE WHEN feedback_status = 'none' THEN 'requested' ELSE feedback_status END,
         requested_at = COALESCE(requested_at, datetime('now')) WHERE id = ?`,
    )
    .run(topicId, s.id);
  await runScanReview(s.id);
  revalidatePath(`/tutor/scans/${s.id}`);
}

export async function releaseScanFeedback(fd: FormData) {
  const user = await requireUser("tutor");
  const s = await scanFor(user, fd);
  const feedback = text(fd, "feedback", 20000);
  if (!feedback) throw new Error("Write the feedback first");
  const markRaw = text(fd, "final_mark", 10);
  const finalMark = markRaw === "" ? null : Number(markRaw);
  if (finalMark !== null && (!Number.isInteger(finalMark) || finalMark < 0 || finalMark > 100)) throw new Error("The mark must be a whole number from 0 to 100");
  getDb()
    .prepare(
      "UPDATE scans SET feedback = ?, final_mark = ?, feedback_status = 'released', released_at = datetime('now'), reviewed_by = ?, shared = 1 WHERE id = ?",
    )
    .run(feedback, s.kind === "work" ? finalMark : null, user.id, s.id);
  notify([s.student_id], { kind: "feedback", ...SCAN_MESSAGES.feedbackReleased(s.title), url: `/student/scans/${s.id}`, key: `scan-feedback:${s.id}` });
  after(deliverPending);
  revalidatePath(`/tutor/scans/${s.id}`);
  redirect("/tutor/scans");
}

// ---------- Both ----------

export async function deleteScan(fd: FormData) {
  const user = await requireUser();
  const s = await scanFor(user, fd);
  if (s.created_by !== user.id && user.role !== "owner") throw new Error("Only the person who made a scan can delete it");
  getDb().prepare("DELETE FROM scans WHERE id = ?").run(s.id);
  removeScanFiles(s.pages_dir);
  redirect(user.role === "student" ? "/student/scans" : "/tutor/scans");
}
