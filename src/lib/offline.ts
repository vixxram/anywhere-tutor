import "server-only";
import { z } from "zod";
import { getDb } from "./db";
import type { User } from "./auth";
import { canAccess } from "./scope";
import { getTopic, kidLessonExtras, studentCanStudyCard } from "./data";
import { saveAnswers } from "./acca";
import { saveWork } from "./school";
import { saveCardReview, saveQuizAttempt } from "./study-work";
import { askFor, episodesOf, keysOf, unitOf } from "@/content/acca";
import { isPaper, paperInfo } from "@/content/acca/info";
import { askFor as schoolAsk, boardOf, chapterOf, keysOf as chapterKeys } from "@/content/school";
import { isSubject, subjectInfo } from "@/content/school/info";
import { CARD_GRADES, cardMarkdown, type CardGrade } from "@/content/learning";
import { OFFLINE } from "@/content/offline";
import type { Bundle, OfflineAsk } from "@/components/offline/types";

// Saved lessons: everything of one lesson in one piece, and the work done on it while offline.
// Only released content goes in, and only what this learner can open on the site.

/** Keys: acca.bt.a1, school.7.maths.fractions, topic.12 */
export async function bundleFor(user: User, key: string): Promise<Bundle | null> {
  if (user.role !== "student") return null;
  const [kind, a, b, ...rest] = key.split(".");
  if (kind === "acca") return isPaper(a) ? accaBundle(key, a, b) : null;
  if (kind === "school") return schoolBundle(key, Number(a), b, rest.join("."));
  if (kind === "topic" && /^\d{1,9}$/.test(a ?? "") && b === undefined) return topicBundle(user, key, Number(a));
  return null;
}

function accaBundle(key: string, paper: Parameters<typeof unitOf>[0], unitId: string): Bundle | null {
  const u = unitOf(paper, unitId);
  if (!u) return null;
  const info = paperInfo(paper);
  const episode = episodesOf(paper).find((e) => e.unit === u.id);
  // Three rounds of each calculation, with different numbers.
  const asks = keysOf(paper, u.id).flatMap((k) => (k.includes("~") ? [0, 1, 2] : [0]).flatMap(() => askFor(k) ?? []));
  return {
    key, group: OFFLINE.where.acca, place: `${info.code} ${info.name}`, title: u.title, url: `/student/exams/${paper}/${u.id}`,
    notes: [{ title: "", md: u.notes }],
    asks: asks.map((q) => ({ ref: q.key, seed: q.seed, q: q.q, options: q.options, right: q.right, why: q.why })),
    quiz: null, cards: [], audio: episode ? { src: episode.src, seconds: episode.seconds } : null, lang: "en",
  };
}

function schoolBundle(key: string, grade: number, subject: string, id: string): Bundle | null {
  if (!isSubject(subject) || !subjectInfo(subject).grades.includes(grade)) return null;
  const c = chapterOf(grade, subject, id);
  if (!c) return null;
  const info = subjectInfo(subject);
  const asks: OfflineAsk[] = chapterKeys(c).flatMap((k) => (k.includes("~") ? [0, 1, 2, 3] : [0]).flatMap(() => {
    const q = schoolAsk(k);
    // Questions about a drawing stay on the site, where the drawing is.
    return q && !q.pic ? [{ ref: q.key, seed: q.seed, q: q.q, show: q.show, passage: q.passage, options: q.options, right: q.right, why: q.why }] : [];
  }));
  return {
    key, group: OFFLINE.where.school, place: `Grade ${grade} ${info.name}`, title: c.title, url: `/school/${grade}/${subject}/${c.id}`,
    notes: boardOf(c).flatMap((s) => (s.kind === "talk" ? [{ title: s.title, md: s.lines.join("\n\n") }] : [])),
    asks, quiz: null, cards: [], audio: null, lang: info.lang,
  };
}

async function topicBundle(user: User, key: string, id: number): Promise<Bundle | null> {
  if (!canAccess(user, { topicId: id })) return null;
  const data = await getTopic(id, { forTutor: false });
  if (!data) return null;
  const x = await kidLessonExtras(id);
  return {
    key, group: OFFLINE.where.course, place: data.topic.course_title, title: data.topic.title, url: `/student/topics/${id}`,
    notes: data.subtopics.map((s) => ({ title: s.title, md: s.body })),
    asks: x.questions.map((q) => ({ ref: String(q.id), seed: null, q: q.prompt, options: q.options, right: q.options[q.correct], why: q.explanation })),
    quiz: x.quizId, cards: x.cards.map((c) => ({ id: c.id, front: cardMarkdown(c.front), back: cardMarkdown(c.back) })), audio: null, lang: "en",
  };
}

// ---------- Work done offline ----------

const Answers = z.array(z.object({ key: z.string().max(80), seed: z.number().int().positive().max(2 ** 31).nullable(), picked: z.string().max(400) })).min(1).max(200);
const Work = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("acca"), answers: Answers }),
  z.object({ kind: z.literal("school"), grade: z.number().int().min(1).max(13), subject: z.string().max(40), chapter: z.string().max(60), answers: Answers }),
  z.object({ kind: z.literal("quiz"), quiz: z.number().int().positive(), picks: z.record(z.string().regex(/^\d+$/), z.number().int().min(0).max(20)) }),
  z.object({ kind: z.literal("card"), card: z.number().int().positive(), grade: z.string().max(20) }),
]);
export const SyncSchema = z.array(z.object({ id: z.string().min(8).max(60), work: z.unknown() })).min(1).max(100);

/** Store work sent by a device. Returns the ids the device can forget: stored, stored before, or not valid any more. */
export function storeOfflineWork(user: User, items: z.infer<typeof SyncSchema>): string[] {
  const d = getDb();
  const first = d.prepare("INSERT OR IGNORE INTO offline_done (id, user_id) VALUES (?, ?)");
  const undo = d.prepare("DELETE FROM offline_done WHERE id = ? AND user_id = ?");
  d.prepare("DELETE FROM offline_done WHERE created_at < datetime('now', '-90 days')").run();
  const done: string[] = [];
  for (const { id, work } of items) {
    const w = Work.safeParse(work);
    if (!w.success) { done.push(id); continue; }
    // The same work may arrive twice if the reply was lost on the way.
    if (!first.run(id, user.id).changes) { done.push(id); continue; }
    try {
      store(user, w.data);
      done.push(id);
    } catch (e) {
      undo.run(id, user.id);
      console.error("Offline work not stored", id, e);
    }
  }
  return done;
}

function store(user: User, w: z.infer<typeof Work>) {
  if (w.kind === "acca") saveAnswers(user.id, w.answers);
  else if (w.kind === "school") {
    if (isSubject(w.subject)) saveWork(user.id, { kind: "practice", grade: w.grade, subject: w.subject, chapter: w.chapter, answers: w.answers });
  } else if (w.kind === "quiz") {
    // A quiz taken down or changed since the lesson was saved is dropped, not kept waiting for ever.
    const open = canAccess(user, { quizId: w.quiz }) && getDb().prepare("SELECT 1 FROM quizzes WHERE id = ? AND status = 'published'").get(w.quiz);
    if (open) {
      try {
        saveQuizAttempt(user.id, w.quiz, w.picks);
      } catch (e) {
        if (!(e instanceof Error) || e.message !== "Invalid answer") throw e;
      }
    }
  } else if (CARD_GRADES.some((g) => g.id === w.grade) && studentCanStudyCard(user.id, w.card)) saveCardReview(user.id, w.card, w.grade as CardGrade);
}
