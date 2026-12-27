"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { endLearningTogether, requireUser, startLearningTogether } from "@/lib/auth";
import { hashPassword, verifyPassword } from "@/lib/password";
import { ageFrom, createChild, installSubject, logActivity, managesChild, mustLearnWithParent, USERNAME_RE } from "@/lib/homeschool";
import { assertAccess, parentsOf, parentTeachesSubmission } from "@/lib/scope";
import { recordStudyDay } from "@/lib/learning";
import { childLibrary, getLibrary, getQuestion, getSubmission } from "@/lib/data";
import { aiConfigured, askChild, draftFeedback, lessonLibrary } from "@/lib/ai";
import { safetyStop } from "@/lib/ask-safety";
import { deliverPending, notify } from "@/lib/notify";
import { stageForGrade, type SubjectId } from "@/content/homeschool/index";
import { askAllowed, helpWithPhoto, photoFrom } from "@/lib/ask-photo";
import { ASK_TOOLS, photoHelpText, type PhotoHelp } from "@/content/ask-tools";
import { ASK_SYSTEM, ASK_TEXT, HOME_SCHOOL_MESSAGES, HOME_SCHOOL_RULES } from "@/content/homeschool";
import { isStepsSubject } from "@/content/steps/levels";
import type { Marking } from "@/lib/types";

// Home schooling: the parent runs their children's accounts and checks their work;
// the child asks the child-safe helper. Every action checks who is signed in.

export type HsState = { error?: string; done?: string };

const SUBJECT_IDS = ["maths", "english", "french", "science", "history_geo", "physics", "chemistry", "biology"] as const;

function subjectsFrom(fd: FormData, grade: number): SubjectId[] {
  const offered = new Set(stageForGrade(grade)?.subjects.map((s) => s.id) ?? []);
  const picked = fd.getAll("subjects").map(String);
  if (picked.some((p) => !(SUBJECT_IDS as readonly string[]).includes(p) || !offered.has(p as SubjectId))) throw new Error("Pick subjects from the list");
  return picked as SubjectId[];
}

const ChildSchema = z.object({
  name: z.string().trim().min(2, "Enter your child's name").max(100),
  birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter your child's date of birth"),
  grade: z.coerce.number().int().min(HOME_SCHOOL_RULES.minGrade).max(HOME_SCHOOL_RULES.maxGrade),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(USERNAME_RE, "Usernames are 3 to 40 letters, numbers, dots or dashes"),
  password: z.string().max(200).optional(),
});

/** A parent adds a child: their account, and the subjects they start with. */
export async function addHomeChild(_prev: HsState, fd: FormData): Promise<HsState> {
  const user = await requireUser("parent");
  const parsed = ChildSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { name, birth_date, grade, username, password } = parsed.data;
  const age = ageFrom(birth_date);
  if (age === null || age < 3 || age > 21) return { error: "Check the date of birth" };
  const alone = !mustLearnWithParent(birth_date);
  if (alone && password && password.length < 8) return { error: "Use at least 8 characters for your child's password" };
  let subjects: SubjectId[];
  try {
    subjects = subjectsFrom(fd, grade);
  } catch (e) {
    return { error: (e as Error).message };
  }
  if (getDb().prepare("SELECT 1 FROM users WHERE email = ?").get(username)) return { error: "That username is taken. Try another." };
  const childId = createChild(user.id, { name, birthDate: birth_date, username, password: alone && password ? password : null });
  for (const s of subjects) installSubject(user.id, childId, name, grade, s);
  revalidatePath("/parent");
  revalidatePath("/parent/school");
  return { done: name };
}

/** Start more subjects for a child the parent runs. */
export async function addHomeSubjects(fd: FormData) {
  const user = await requireUser("parent");
  const childId = Number(fd.get("child_id"));
  const grade = Number(fd.get("grade"));
  if (!Number.isInteger(childId) || !managesChild(user.id, childId)) throw new Error("Not found");
  if (!Number.isInteger(grade) || grade < HOME_SCHOOL_RULES.minGrade || grade > HOME_SCHOOL_RULES.maxGrade) throw new Error("Invalid grade");
  const child = getDb().prepare("SELECT name FROM users WHERE id = ?").get(childId) as { name: string };
  for (const s of subjectsFrom(fd, grade)) installSubject(user.id, childId, child.name, grade, s);
  revalidatePath("/parent/school");
}

/** Change the password of a child the parent runs (8 and over only). */
export async function setChildPassword(_prev: HsState, fd: FormData): Promise<HsState> {
  const user = await requireUser("parent");
  const childId = Number(fd.get("child_id"));
  if (!Number.isInteger(childId) || !managesChild(user.id, childId)) return { error: "Not found" };
  const c = getDb().prepare("SELECT birth_date FROM users WHERE id = ?").get(childId) as { birth_date: string | null };
  if (mustLearnWithParent(c.birth_date)) return { error: `Children under ${HOME_SCHOOL_RULES.aloneFromAge} learn only with you.` };
  const password = String(fd.get("password") ?? "");
  if (password.length < 8 || password.length > 200) return { error: "Use at least 8 characters" };
  getDb().prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hashPassword(password), childId);
  getDb().prepare("DELETE FROM sessions WHERE user_id = ?").run(childId);
  return { done: "1" };
}

/** Open a child's lessons on this device, with the parent's session kept aside. */
export async function learnTogether(fd: FormData) {
  const user = await requireUser("parent");
  const childId = Number(fd.get("child_id"));
  if (!Number.isInteger(childId) || !managesChild(user.id, childId)) throw new Error("Not found");
  await startLearningTogether(user.id, childId);
  // From the day planner: open the suggested lesson (the lesson page checks access).
  const topicId = Number(fd.get("topic_id"));
  // From Prof Lakaz: open today's sheets, or one subject.
  const steps = fd.get("steps");
  if (steps !== null) redirect(isStepsSubject(steps) ? `/student/prof-lakaz/${steps}` : "/student/prof-lakaz");
  redirect(Number.isInteger(topicId) && topicId > 0 ? `/student/topics/${topicId}` : "/student");
}

/** Back to the parent's account: needs the parent's password. */
export async function backToParent(_prev: HsState, fd: FormData): Promise<HsState> {
  const password = String(fd.get("password") ?? "");
  const ok = await endLearningTogether((hash) => verifyPassword(password, hash));
  if (!ok) return { error: "That password is not right." };
  redirect("/parent/school");
}

// ---------- The parent checks written answers ----------

/** Turn the parent's short notes into written feedback (a draft the parent edits). */
export async function parentDraftFeedback(fd: FormData) {
  const user = await requireUser("parent");
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id) || !parentTeachesSubmission(user.id, id)) throw new Error("Not found");
  const notes = String(fd.get("notes") ?? "").trim().slice(0, 5000);
  if (!notes) throw new Error("Write a few notes first");
  const s = await getSubmission(id);
  if (!s?.ai_marking) throw new Error("The first marking is not ready yet");
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) throw new Error("Not found");
  const lib = await getLibrary(q.topic_id);
  const draft = await draftFeedback(lib, q, s.answer, JSON.parse(s.ai_marking) as Marking, notes);
  getDb()
    .prepare(
      `UPDATE submissions SET tutor_notes = ?, feedback = ?, corrected_answer = ?, status = 'feedback_drafted',
         review_started_at = COALESCE(review_started_at, datetime('now')) WHERE id = ?`,
    )
    .run(notes, draft.feedback, draft.corrected_answer, id);
  revalidatePath(`/parent/school/review/${id}`);
}

/** The parent releases their feedback (and an optional mark) to the child. */
export async function parentRelease(fd: FormData) {
  const user = await requireUser("parent");
  const id = Number(fd.get("id"));
  if (!Number.isInteger(id) || !parentTeachesSubmission(user.id, id)) throw new Error("Not found");
  const feedback = String(fd.get("feedback") ?? "").trim();
  if (!feedback || feedback.length > 20000) throw new Error("Write your feedback first");
  const corrected = String(fd.get("corrected_answer") ?? "").trim().slice(0, 20000);
  const markRaw = String(fd.get("final_mark") ?? "").trim();
  const finalMark = markRaw === "" ? null : Number(markRaw);
  if (finalMark !== null && (!Number.isInteger(finalMark) || finalMark < 0 || finalMark > 100)) throw new Error("The mark must be a whole number from 0 to 100");
  const s = await getSubmission(id);
  if (!s) throw new Error("Not found");
  const edited = feedback !== (s.feedback ?? "").trim() || corrected !== (s.corrected_answer ?? "").trim();
  getDb()
    .prepare(
      `UPDATE submissions SET feedback = ?, corrected_answer = ?, status = 'released', released_at = datetime('now'),
         edited_by_tutor = ?, final_mark = ? WHERE id = ?`,
    )
    .run(feedback, corrected, edited ? 1 : 0, finalMark, id);
  notify([s.user_id], { kind: "feedback", ...HOME_SCHOOL_MESSAGES.feedback(s.prompt.slice(0, 80)), url: `/student/submissions/${id}`, key: `feedback:${id}` });
  revalidatePath("/parent/school/review");
  redirect("/parent/school/review");
}

// ---------- The child-safe Ask helper ----------

export type AskState = { question?: string; answer?: string; notice?: string; error?: string; help?: PhotoHelp; at?: number };

/**
 * A home schooled child asks a question. Checked before and after the model, answered
 * only from the child's lessons, and logged in full for their parents.
 */
export async function askAction(_prev: AskState, fd: FormData): Promise<AskState> {
  const user = await requireUser("student");
  const typed = String(fd.get("question") ?? "").trim();
  const allowed = askAllowed(user.id);
  const hasPhoto = fd.get("photo") instanceof File && (fd.get("photo") as File).size > 0;
  if (hasPhoto && !allowed.photo) return { error: ASK_TOOLS.photoOff, question: typed };
  if (!typed && !hasPhoto) return {};
  let question = typed || ASK_TOOLS.photo;
  const via = hasPhoto ? "photo" : fd.get("via") === "voice" ? "voice" : "text";
  if (question.length > 500) return { error: "Please ask a shorter question.", question };
  const d = getDb();
  const lessons = await childLibrary(user.id);
  if (lessons.length === 0) return { error: ASK_TEXT.off };
  const limit = Number(process.env.ASK_DAILY_LIMIT || 20);
  const used = (d.prepare("SELECT COUNT(*) AS n FROM ask_log WHERE user_id = ? AND created_at >= datetime('now', '-1 day')").get(user.id) as { n: number }).n;
  if (used >= limit) return { error: ASK_TEXT.limit(limit) };

  const log = (answer: string, blocked: boolean, reason: string | null) => {
    d.prepare("INSERT INTO ask_log (user_id, question, answer, blocked, reason, via) VALUES (?, ?, ?, ?, ?, ?)").run(user.id, question, answer, blocked ? 1 : 0, reason, via);
    logActivity(user.id, { kind: "ask", detail: question });
    revalidatePath("/student/ask");
  };
  const stopped = (reason: "worried" | "unsafe" | "personal" | "off_topic"): AskState => {
    const notice = reason === "worried" ? ASK_TEXT.worried : reason === "personal" ? ASK_TEXT.personalInfo : reason === "off_topic" ? ASK_TEXT.offTopic : ASK_TEXT.unsafe;
    log(notice, true, reason);
    if (reason === "worried") {
      // A child who may be in distress: tell their parents straight away.
      notify(parentsOf(user.id), {
        kind: "family",
        title: `${user.name} may need you`,
        body: `${user.name} asked something that suggests they may be upset or unsafe. Please talk with them. You can read the question under Progress.`,
        url: `/parent/progress?child=${user.id}`,
      });
      after(deliverPending);
    }
    return { question, notice };
  };

  const before = safetyStop(question);
  if (before) return stopped(before);
  if (!aiConfigured()) {
    log(ASK_TEXT.off, false, "off");
    return { question, notice: ASK_TEXT.off };
  }
  const me = d.prepare("SELECT birth_date FROM users WHERE id = ?").get(user.id) as { birth_date: string | null };
  const grade = Math.max(...lessons.map((l) => l.grade ?? 0)) || null;
  if (hasPhoto) {
    try {
      const photo = (await photoFrom(fd))!;
      const r = await helpWithPhoto("ask", `${ASK_SYSTEM}\n\n${lessonLibrary(lessons)}`, photo, typed, `<child age="${ageFrom(me.birth_date) ?? "unknown"}" grade="${grade ?? "unknown"}" />`, null);
      if (r.question_read.trim()) question = r.question_read.trim().slice(0, 1500);
      if (!r.safe || r.category !== "ok") return stopped(r.category === "ok" ? "unsafe" : r.category);
      if (!r.readable) return { question: typed, error: ASK_TOOLS.unreadable };
      const inPhoto = safetyStop(r.question_read, { personal: false });
      if (inPhoto) return stopped(inPhoto);
      const help: PhotoHelp = {
        read: r.question_read, idea: r.covered ? r.idea : `${r.idea}\n\n_${ASK_TEXT.notCovered}_`, hints: r.covered ? r.hints.slice(0, 4) : [],
        example: r.covered && r.example_question ? { question: r.example_question, steps: r.example_steps } : null,
      };
      if (safetyStop(photoHelpText(help), { personal: false })) return stopped("unsafe");
      log(photoHelpText(help), false, null);
      return { question, help, at: Date.now() };
    } catch (e) {
      console.error("Ask with a photo failed", e);
      return { question: typed, error: e instanceof Error && /photo/i.test(e.message) ? e.message : "Something went wrong. Please try again in a moment." };
    }
  }
  try {
    const r = await askChild(ASK_SYSTEM, lessons, { age: ageFrom(me.birth_date), grade }, question);
    if (!r.safe || r.category !== "ok") return stopped(r.category === "ok" ? "unsafe" : r.category);
    if (safetyStop(r.answer, { personal: false })) return stopped("unsafe");
    const answer = r.covered ? r.answer : `${r.answer}\n\n_${ASK_TEXT.notCovered}_`;
    log(answer, false, null);
    return { question, answer };
  } catch (e) {
    console.error("Ask failed", e);
    return { question, error: "Something went wrong. Please try again in a moment." };
  }
}

// ---------- Kid view: quiz answered one question at a time ----------

/** Save a child's finished quiz from the tap-to-answer lesson view. Marked on the server. */
export async function saveKidQuiz(quizId: number, answers: Record<string, number>): Promise<{ score: number; total: number }> {
  const user = await requireUser("student");
  if (!Number.isInteger(quizId) || quizId <= 0) throw new Error("Invalid quiz");
  assertAccess(user, { quizId });
  const d = getDb();
  const quiz = d.prepare("SELECT course_id, topic_id, title, status FROM quizzes WHERE id = ?").get(quizId) as
    | { course_id: number; topic_id: number | null; title: string; status: string }
    | undefined;
  if (quiz?.status !== "published") throw new Error("Quiz not found");
  const questions = d.prepare("SELECT id, options, correct FROM quiz_questions WHERE quiz_id = ?").all(quizId) as { id: number; options: string; correct: number }[];
  const clean: Record<string, number> = {};
  let score = 0;
  for (const q of questions) {
    const v = answers?.[String(q.id)];
    if (v === undefined) continue;
    if (!Number.isInteger(v) || v < 0 || v >= (JSON.parse(q.options) as string[]).length) throw new Error("Invalid answer");
    clean[q.id] = v;
    if (v === q.correct) score++;
  }
  d.prepare("INSERT INTO quiz_attempts (quiz_id, user_id, answers, score, total) VALUES (?, ?, ?, ?, ?)").run(quizId, user.id, JSON.stringify(clean), score, questions.length);
  recordStudyDay(user.id);
  logActivity(user.id, { kind: "quiz", courseId: quiz.course_id, topicId: quiz.topic_id, detail: quiz.title, score, total: questions.length });
  revalidatePath("/student");
  return { score, total: questions.length };
}

/** What a child may use in Ask: photos and voice. Set by the parent who runs the account. */
export async function saveAskSettings(fd: FormData) {
  const user = await requireUser("parent");
  const childId = Number(fd.get("child_id"));
  if (!Number.isInteger(childId) || !managesChild(user.id, childId)) throw new Error("Not found");
  getDb()
    .prepare("INSERT INTO child_settings (user_id, voice, photo) VALUES (?, ?, ?) ON CONFLICT (user_id) DO UPDATE SET voice = excluded.voice, photo = excluded.photo")
    .run(childId, fd.get("voice") ? 1 : 0, fd.get("photo") ? 1 : 0);
  revalidatePath("/parent/family");
}
