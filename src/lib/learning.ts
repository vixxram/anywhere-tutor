import "server-only";
import { getDb } from "./db";
import { localToday } from "./time";
import { CARD_INTERVAL_DAYS, MASTERY, type CardGrade, type MasteryLevel } from "@/content/learning";

// Study tools shared by pages, actions and reminders: study days (streaks),
// flashcard scheduling (Leitner boxes), topic mastery and homework status.

/** YYYY-MM-DD plus n days. */
export function addDays(isoDate: string, n: number): string {
  return new Date(Date.parse(`${isoDate}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}

/** Count today (local time) as a study day for this learner. */
export function recordStudyDay(userId: number) {
  getDb()
    .prepare("INSERT INTO study_days (user_id, day) VALUES (?, ?) ON CONFLICT (user_id, day) DO UPDATE SET actions = actions + 1")
    .run(userId, localToday());
}

/** Current streak (ending today or yesterday) and best streak, from a list of study days. */
export function streakFrom(days: string[], today = localToday()) {
  const set = new Set(days);
  let current = 0;
  let d = set.has(today) ? today : addDays(today, -1);
  while (set.has(d)) {
    current++;
    d = addDays(d, -1);
  }
  let best = 0;
  let run = 0;
  let prev = "";
  for (const day of [...set].sort()) {
    run = prev && addDays(prev, 1) === day ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return { current, best, studiedToday: set.has(today) };
}

/** Monday of the week containing `isoDate`. */
export function mondayOf(isoDate: string): string {
  const dow = new Date(`${isoDate}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  return addDays(isoDate, -((dow + 6) % 7));
}

/** Next box and due day after a review. "Again" goes back to box 0 and stays due today. */
export function nextReview(box: number, grade: CardGrade, today = localToday()) {
  const max = CARD_INTERVAL_DAYS.length - 1;
  const next = grade === "again" ? 0 : Math.min(max, box + (grade === "easy" ? 2 : 1));
  return { box: next, dueOn: addDays(today, CARD_INTERVAL_DAYS[next]) };
}

/** A card counts as known from this box on. */
export const KNOWN_BOX = 3;

export type MasteryEvidence = {
  mark: number | null; // average released mark out of 100
  quiz: number | null; // average best quiz score, %
  cards: number | null; // share of the topic's flashcards known, %
  started: boolean;
};

/** Khan Academy style level from the evidence available. */
export function masteryLevel(e: MasteryEvidence): { level: MasteryLevel; score: number | null } {
  const scores = [e.mark, e.quiz, e.cards].filter((x): x is number => x != null);
  if (scores.length === 0) return { level: e.started ? "attempted" : "not_started", score: null };
  const score = scores.reduce((a, b) => a + b, 0) / scores.length;
  let level = [...MASTERY].reverse().find((m) => score >= m.min)!.id;
  if (level === "mastered" && scores.length < 2) level = "proficient";
  return { level, score };
}

/**
 * SQL that is true when learner `uid` has done assignment `a`. Quiz and question homework
 * needs fresh work (after it was set; a typed answer or a scan shared with the tutor both count);
 * notes count once marked studied; anything can be ticked off.
 */
export const HOMEWORK_DONE_SQL = (uid: string) => `(
  CASE a.kind
    WHEN 'quiz' THEN EXISTS (SELECT 1 FROM quiz_attempts x WHERE x.quiz_id = a.ref_id AND x.user_id = ${uid} AND x.created_at >= a.created_at)
    WHEN 'question' THEN EXISTS (SELECT 1 FROM submissions x WHERE x.question_id = a.ref_id AND x.user_id = ${uid} AND x.created_at >= a.created_at)
      OR EXISTS (SELECT 1 FROM scans x WHERE x.question_id = a.ref_id AND x.student_id = ${uid} AND x.shared = 1 AND x.created_at >= a.created_at)
    WHEN 'topic' THEN EXISTS (SELECT 1 FROM study_done x WHERE x.topic_id = a.ref_id AND x.user_id = ${uid})
    ELSE 0 END
  OR EXISTS (SELECT 1 FROM assignment_done x WHERE x.assignment_id = a.id AND x.user_id = ${uid}))`;

/** Homework due on `day` that a learner has not done yet, for reminders. */
export function homeworkNotDoneDueOn(day: string) {
  const d = getDb();
  const due = d.prepare("SELECT id, course_id, classroom_id, title, due_on FROM assignments WHERE due_on = ?").all(day) as {
    id: number; course_id: number; classroom_id: number | null; title: string; due_on: string;
  }[];
  const out: { id: number; title: string; due_on: string; user_id: number }[] = [];
  for (const a of due) {
    const rows = d
      .prepare(
        `SELECT e.user_id FROM assignments a JOIN enrolments e ON e.course_id = a.course_id AND e.status = 'active'
         WHERE a.id = ? AND (a.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = a.classroom_id AND m.user_id = e.user_id))
           AND NOT ${HOMEWORK_DONE_SQL("e.user_id")}`,
      )
      .all(a.id) as { user_id: number }[];
    for (const r of rows) out.push({ id: a.id, title: a.title, due_on: a.due_on, user_id: r.user_id });
  }
  return out;
}
