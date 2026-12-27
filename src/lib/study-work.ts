import "server-only";
import { getDb } from "./db";
import { logActivity } from "./homeschool";
import { nextReview, recordStudyDay } from "./learning";
import type { CardGrade } from "@/content/learning";

// Storing a learner's quiz or flashcard answer, whether it comes from the page or from saved
// lessons done offline. The caller checks that the learner may use the quiz or the card.

/** Mark a published quiz against its answer key. `picks` maps a question id to the option chosen. */
export function saveQuizAttempt(userId: number, quizId: number, picks: Record<string, unknown>): number {
  const d = getDb();
  const quiz = d.prepare("SELECT course_id, topic_id, title, status FROM quizzes WHERE id = ?").get(quizId) as { course_id: number; topic_id: number | null; title: string; status: string } | undefined;
  if (quiz?.status !== "published") throw new Error("Quiz not found");
  const questions = d.prepare("SELECT id, options, correct FROM quiz_questions WHERE quiz_id = ?").all(quizId) as { id: number; options: string; correct: number }[];
  const answers: Record<string, number> = {};
  let score = 0;
  for (const q of questions) {
    const choice = picks[q.id];
    if (choice === undefined) continue;
    if (typeof choice !== "number" || !Number.isInteger(choice) || choice < 0 || choice >= (JSON.parse(q.options) as string[]).length) throw new Error("Invalid answer");
    answers[q.id] = choice;
    if (choice === q.correct) score++;
  }
  const r = d.prepare("INSERT INTO quiz_attempts (quiz_id, user_id, answers, score, total) VALUES (?, ?, ?, ?, ?)").run(quizId, userId, JSON.stringify(answers), score, questions.length);
  recordStudyDay(userId);
  logActivity(userId, { kind: "quiz", courseId: quiz.course_id, topicId: quiz.topic_id, detail: quiz.title, score, total: questions.length });
  return Number(r.lastInsertRowid);
}

/** Schedule a card's next review. */
export function saveCardReview(userId: number, cardId: number, grade: CardGrade) {
  const d = getDb();
  const prev = d.prepare("SELECT box FROM flashcard_reviews WHERE user_id = ? AND card_id = ?").get(userId, cardId) as { box: number } | undefined;
  const { box, dueOn } = nextReview(prev?.box ?? 0, grade);
  d.prepare(
    `INSERT INTO flashcard_reviews (user_id, card_id, box, due_on, reps, lapses) VALUES (?, ?, ?, ?, 1, ?)
     ON CONFLICT (user_id, card_id) DO UPDATE SET box = excluded.box, due_on = excluded.due_on, reps = reps + 1,
       lapses = lapses + excluded.lapses, reviewed_at = datetime('now')`,
  ).run(userId, cardId, box, dueOn, grade === "again" ? 1 : 0);
  recordStudyDay(userId);
  // One timeline entry per flashcard session (none in the last 10 minutes), not one per card.
  if (!d.prepare("SELECT 1 FROM activity_events WHERE user_id = ? AND kind = 'cards' AND created_at >= datetime('now', '-10 minutes')").get(userId)) {
    const c = d.prepare("SELECT f.course_id, f.topic_id, t.title FROM flashcards f LEFT JOIN topics t ON t.id = f.topic_id WHERE f.id = ?").get(cardId) as { course_id: number; topic_id: number | null; title: string | null };
    logActivity(userId, { kind: "cards", courseId: c.course_id, topicId: c.topic_id, detail: c.title ?? "Flashcards" });
  }
}
