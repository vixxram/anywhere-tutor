"use server";

import fs from "node:fs";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { getLibrary } from "@/lib/data";
import { requireUser, type User } from "@/lib/auth";
import { assertAccess } from "@/lib/scope";
import { aiConfigured } from "@/lib/ai";
import { makeDraft } from "@/lib/ai-make";
import { checkCitations } from "@/lib/citations";
import { bodyText, cleanBody } from "@/lib/maker";
import { formFiles, loadImportFiles, saveImportFiles } from "@/lib/uploads";
import { choice, dateField, errorText, intField, optionalInt, optionalText, rangeField, textField } from "@/lib/form";
import { deliverPending, learnersOf, notify } from "@/lib/notify";
import { courseType } from "@/content/course-types";
import { blankBody, makerKind, MAKER_TEXT, type CardsBody, type MakerKind, type QuizBody } from "@/content/maker";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import { setTask } from "@/lib/homework";
import type { ActionState } from "@/components/action-form";

const KINDS = ["quiz", "cards", "worksheet"] as const;

function topicInCourse(user: User, courseId: number, topicId: number | null) {
  assertAccess(user, { courseId });
  if (!topicId) return;
  const t = getDb().prepare("SELECT course_id FROM topics WHERE id = ?").get(topicId) as { course_id: number } | undefined;
  if (t?.course_id !== courseId) throw new Error("Choose a topic from this course");
}

function roomInCourse(courseId: number, classroomId: number | null) {
  if (!classroomId) return;
  const r = getDb().prepare("SELECT course_id FROM classrooms WHERE id = ?").get(classroomId) as { course_id: number } | undefined;
  if (r?.course_id !== courseId) throw new Error("Choose a classroom from this course");
}

export async function startDraft(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let id: number;
  try {
    const kind = choice(fd, "kind", KINDS);
    const courseId = intField(fd, "course_id");
    const topicId = optionalInt(fd, "topic_id");
    topicInCourse(user, courseId, topicId);
    const course = getDb().prepare("SELECT course_type FROM courses WHERE id = ?").get(courseId) as { course_type: string };
    const ins = getDb().prepare("INSERT INTO maker_drafts (course_id, topic_id, kind, title, source, body, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    const k = makerKind(kind);
    if (fd.get("blank")) {
      id = Number(ins.run(courseId, topicId, kind, `New ${k.label.toLowerCase()}`, "Started from a blank page", JSON.stringify(blankBody(kind)), "ready", user.id).lastInsertRowid);
    } else {
      if (!aiConfigured()) return { error: MAKER_TEXT.off };
      const files = formFiles(fd, "files");
      const pasted = optionalText(fd, "pasted", 60000);
      const lib = topicId ? await getLibrary(topicId) : null;
      const topicText = lib ? lib.subtopics.reduce((n, s) => n + s.body.length, 0) : 0;
      if (files.length === 0 && pasted.length < 80 && topicText < 80) {
        return { error: lib ? "This topic has no notes yet. Add notes to it, or give pages or text below." : "Choose a topic, upload your pages, or paste some text (a few sentences at least)." };
      }
      // A tutor's own pages are the only source when given; the topic just says where the result belongs.
      const own = files.length > 0 || pasted.length >= 80;
      const saved = files.length ? await saveImportFiles(files) : null;
      const today = (getDb().prepare("SELECT COUNT(*) AS n FROM maker_drafts WHERE created_by = ? AND created_at >= datetime('now', '-1 day')").get(user.id) as { n: number }).n;
      if (today >= Number(process.env.MAKER_DAILY_LIMIT || 40)) return { error: "You have made many drafts today. Please continue tomorrow." };
      const source = own ? (saved ? `Your pages: ${saved.label}` : "Text you pasted") : `Notes of “${lib!.topic.title}”`;
      id = Number(ins.run(courseId, topicId, kind, `New ${k.label.toLowerCase()}`, source, JSON.stringify(blankBody(kind)), "making", user.id).lastInsertRowid);
      const draftId = id;
      const request = {
        kind, count: rangeField(fd, "count", k.min, k.max, k.usual), difficulty: choice(fd, "difficulty", ["easy", "mixed", "hard"] as const),
        wishes: optionalText(fd, "wishes", 1000), typeId: course.course_type, courseId, pasted, lib: own ? null : lib,
      };
      after(async () => {
        const d = getDb();
        try {
          const r = await makeDraft({ ...request, files: saved ? loadImportFiles(saved.dir, saved.label) : [] });
          const flags = lib && courseType(course.course_type).citationCheck ? checkCitations(bodyText(r.body), lib.authorities, lib.transcripts.map((x) => x.transcript)).filter((f) => !f.inLibrary) : [];
          d.prepare("UPDATE maker_drafts SET title = ?, body = ?, flags = ?, status = 'ready' WHERE id = ?").run(r.title.slice(0, 200) || k.label, JSON.stringify(r.body), JSON.stringify(flags), draftId);
        } catch (e) {
          console.error("Maker draft failed", draftId, e);
          d.prepare("UPDATE maker_drafts SET status = 'failed', error = ? WHERE id = ?").run(errorText(e).slice(0, 300), draftId);
        } finally {
          if (saved) fs.rmSync(saved.dir, { recursive: true, force: true });
        }
      });
    }
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(`/tutor/make/${id}`);
}

function draftOf(user: User, id: number) {
  const r = getDb().prepare("SELECT id, course_id, topic_id, kind, status FROM maker_drafts WHERE id = ?").get(id) as
    | { id: number; course_id: number; topic_id: number | null; kind: MakerKind; status: string } | undefined;
  if (!r) throw new Error("Not found");
  assertAccess(user, { courseId: r.course_id });
  if (r.status === "making") throw new Error("This draft is still being written");
  if (r.status === "saved") throw new Error("This draft was already saved");
  return r;
}

const parse = (fd: FormData): unknown => {
  const raw = String(fd.get("body") ?? "");
  if (raw.length > 400_000) throw new Error("This is too long to save");
  return JSON.parse(raw);
};

/** Keep the tutor's edits without sharing anything. */
export async function keepDraft(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const r = draftOf(user, intField(fd, "draft_id"));
    getDb().prepare("UPDATE maker_drafts SET title = ?, body = ?, status = 'ready' WHERE id = ?").run(textField(fd, "title", 200, "The title"), JSON.stringify(cleanBody(r.kind, parse(fd), false)), r.id);
    revalidatePath("/tutor/make");
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function deleteDraft(fd: FormData) {
  const user = await requireUser("tutor");
  const id = intField(fd, "draft_id");
  const r = getDb().prepare("SELECT course_id FROM maker_drafts WHERE id = ?").get(id) as { course_id: number } | undefined;
  if (!r) redirect("/tutor/make");
  assertAccess(user, { courseId: r.course_id });
  getDb().prepare("DELETE FROM maker_drafts WHERE id = ?").run(id);
  redirect("/tutor/make");
}

/** Turn a checked draft into a quiz, flashcards or a worksheet, and share it if the tutor says so. */
export async function finishDraft(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let to: string;
  try {
    const r = draftOf(user, intField(fd, "draft_id"));
    const title = textField(fd, "title", 200, "The title");
    const share = fd.get("share") === "1";
    const classroomId = optionalInt(fd, "classroom_id");
    roomInCourse(r.course_id, classroomId);
    const due = share && String(fd.get("due_on") ?? "") ? dateField(fd, "due_on") : null;
    const body = cleanBody(r.kind, parse(fd), true);
    const d = getDb();
    d.exec("BEGIN IMMEDIATE");
    try {
      if (r.kind === "quiz") {
        const quizId = Number(d.prepare("INSERT INTO quizzes (course_id, topic_id, title, status) VALUES (?, ?, ?, ?)").run(r.course_id, r.topic_id, title, share ? "published" : "draft").lastInsertRowid);
        const ins = d.prepare("INSERT INTO quiz_questions (quiz_id, position, prompt, options, correct, explanation) VALUES (?, ?, ?, ?, ?, ?)");
        (body as QuizBody).questions.forEach((q, i) => ins.run(quizId, i + 1, q.prompt, JSON.stringify(q.options), q.correct, q.explanation));
        if (share && due) setTask({ courseId: r.course_id, classroomId, kind: "quiz", refId: quizId, title, dueOn: due, by: user.id });
        else if (share) notify(learnersOf(r.course_id, classroomId), { kind: "quiz", ...FEATURE_MESSAGES.newQuiz(title), url: `/student/quizzes/${quizId}`, key: `quiz:${quizId}` });
        to = `/tutor/quizzes/${quizId}`;
      } else if (r.kind === "cards") {
        const ins = d.prepare("INSERT INTO flashcards (course_id, topic_id, front, back) VALUES (?, ?, ?, ?)");
        for (const c of (body as CardsBody).cards) ins.run(r.course_id, r.topic_id, c.front, c.back);
        to = `/tutor/cards?course=${r.course_id}${r.topic_id ? `&topic=${r.topic_id}` : ""}`;
      } else {
        const sheetId = Number(
          d.prepare("INSERT INTO worksheets (course_id, classroom_id, topic_id, title, body, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .run(r.course_id, classroomId, r.topic_id, title, JSON.stringify(body), share ? "published" : "draft", user.id).lastInsertRowid,
        );
        if (share) shareSheet({ id: sheetId, courseId: r.course_id, classroomId, title, due, by: user.id });
        to = `/tutor/worksheets/${sheetId}`;
      }
      d.prepare("UPDATE maker_drafts SET status = 'saved', title = ? WHERE id = ?").run(title, r.id);
      d.exec("COMMIT");
    } catch (e) {
      d.exec("ROLLBACK");
      throw e;
    }
    if (share) after(() => deliverPending().catch((e) => console.error("Reminder delivery failed", e)));
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(to);
}

function shareSheet(s: { id: number; courseId: number; classroomId: number | null; title: string; due: string | null; by: number }) {
  const url = `/student/worksheets/${s.id}`;
  if (s.due) setTask({ courseId: s.courseId, classroomId: s.classroomId, kind: "task", refId: null, title: s.title, dueOn: s.due, by: s.by, link: url });
  else notify(learnersOf(s.courseId, s.classroomId), { kind: "material", ...FEATURE_MESSAGES.newWorksheet(s.title), url, key: `worksheet:${s.id}` });
}

export async function updateWorksheet(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  const id = intField(fd, "worksheet_id");
  const d = getDb();
  const w = d.prepare("SELECT id, course_id, topic_id, classroom_id, title, body, status FROM worksheets WHERE id = ?").get(id) as
    | { id: number; course_id: number; topic_id: number | null; classroom_id: number | null; title: string; body: string; status: string } | undefined;
  if (!w) return { error: "Not found" };
  assertAccess(user, { courseId: w.course_id });
  const act = choice(fd, "action", ["share", "hide", "answers", "delete", "copy"] as const);
  let to = "";
  try {
    if (act === "share") {
      const classroomId = optionalInt(fd, "classroom_id");
      roomInCourse(w.course_id, classroomId);
      const due = String(fd.get("due_on") ?? "") ? dateField(fd, "due_on") : null;
      d.prepare("UPDATE worksheets SET status = 'published', classroom_id = ? WHERE id = ?").run(classroomId, id);
      shareSheet({ id, courseId: w.course_id, classroomId, title: w.title, due, by: user.id });
      after(() => deliverPending().catch((e) => console.error("Reminder delivery failed", e)));
    } else if (act === "hide") d.prepare("UPDATE worksheets SET status = 'draft', show_answers = 0 WHERE id = ?").run(id);
    else if (act === "answers") d.prepare("UPDATE worksheets SET show_answers = 1 - show_answers WHERE id = ?").run(id);
    else if (act === "copy") {
      const r = d.prepare("INSERT INTO maker_drafts (course_id, topic_id, kind, title, source, body, status, created_by) VALUES (?, ?, 'worksheet', ?, ?, ?, 'ready', ?)")
        .run(w.course_id, w.topic_id, `${w.title} (copy)`.slice(0, 200), `Copy of “${w.title}”`, w.body, user.id);
      to = `/tutor/make/${Number(r.lastInsertRowid)}`;
    } else {
      d.prepare("DELETE FROM worksheets WHERE id = ?").run(id);
      d.prepare("DELETE FROM assignments WHERE link = ?").run(`/student/worksheets/${id}`);
      to = "/tutor/make";
    }
  } catch (e) {
    return { error: errorText(e) };
  }
  if (to) redirect(to);
  revalidatePath(`/tutor/worksheets/${id}`);
  return { ok: act === "share" ? "Shared." : "Saved." };
}
