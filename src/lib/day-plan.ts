// Suggested lessons for one day of home school: from the child's progress and the
// minutes the family has today. Pure, so it can be tested without a database.

import type { LessonTime } from "@/content/homeschool/timing";

export type PlanLesson = {
  id: number;
  title: string;
  done: number;
  best: number | null;
  total: number | null;
  /** Seconds already spent on the lesson. */
  seconds: number;
  time: LessonTime;
};
export type PlanSubject = { course_id: number; subject: string; grade: number | null; lessons: PlanLesson[]; last_at: string | null };

export type PlanKind = "continue" | "review" | "next";
export type PlanItem = {
  kind: PlanKind;
  course_id: number;
  subject: string;
  lesson: { id: number; title: string };
  /** Child's minutes for this item today. */
  minutes: number;
  /** Parent's minutes for this item today. */
  parentMinutes: number;
  /** True when only part of the lesson fits today. */
  part: boolean;
  /** Continue: minutes already spent. Review: best quiz score as a percentage. */
  spent?: number;
  score?: number;
  /** Days since the subject was last studied, null if never. */
  idleDays: number | null;
};

/** Below this share of quiz questions right, a finished lesson is worth revising. */
export const REVIEW_BELOW = 0.7;
/** The shortest piece of a lesson worth starting. */
export const MIN_PART = 15;

const round5 = (m: number) => Math.max(5, Math.round(m / 5) * 5);

function idleDays(lastAt: string | null, now: Date): number | null {
  if (!lastAt) return null;
  const t = Date.parse(`${lastAt.replace(" ", "T")}Z`);
  return Number.isNaN(t) ? null : Math.max(0, Math.floor((now.getTime() - t) / 86_400_000));
}

/**
 * Pick lessons that fit `minutes` today. Order: lessons already started, then finished
 * lessons with a low quiz score, then the next lesson in each subject, starting with the
 * subjects left longest. One item per subject per round, so the day is balanced; more
 * rounds fill longer days. If the next item doesn't fit but at least MIN_PART minutes
 * are left, it is suggested as a part of a lesson.
 */
export function planDay(subjects: PlanSubject[], minutes: number, opts: { withParent?: boolean; now?: Date } = {}): PlanItem[] {
  const now = opts.now ?? new Date();
  let left = Math.max(0, Math.floor(minutes));
  const items: PlanItem[] = [];
  const used = new Set<number>();
  // Subjects not studied for longest come first; never studied counts as longest.
  const byStaleness = [...subjects].sort((a, b) => (a.last_at ?? "").localeCompare(b.last_at ?? ""));
  const parentFor = (l: PlanLesson, m: number) =>
    opts.withParent ? m : round5((l.time.parent * m) / Math.max(l.time.child, 1));

  const add = (s: PlanSubject, l: PlanLesson, kind: PlanKind, full: number, extra: Partial<PlanItem> = {}): boolean => {
    if (used.has(l.id) || left < 5) return false;
    let m = full;
    let part = false;
    if (full > left) {
      if (kind === "review" || left < MIN_PART) return false;
      m = left;
      part = true;
    }
    items.push({ kind, course_id: s.course_id, subject: s.subject, lesson: { id: l.id, title: l.title }, minutes: m, parentMinutes: parentFor(l, m), part, idleDays: idleDays(s.last_at, now), ...extra });
    used.add(l.id);
    left -= m;
    return true;
  };

  // 1. Lessons already started and not finished.
  for (const s of byStaleness) {
    const l = s.lessons.find((x) => !x.done && x.seconds >= 60);
    if (!l) continue;
    const spent = Math.round(l.seconds / 60);
    add(s, l, "continue", Math.max(10, round5(l.time.child - spent)), { spent });
  }
  // 2. Finished lessons with a weak quiz: revise the notes, flip the cards, retake the quiz.
  const weak = subjects
    .flatMap((s) => s.lessons.filter((l) => l.done && l.best != null && l.total).map((l) => ({ s, l, score: (l.best as number) / (l.total as number) })))
    .filter((x) => x.score < REVIEW_BELOW)
    .sort((a, b) => a.score - b.score);
  const reviewed = new Set<number>();
  for (const { s, l, score } of weak) {
    if (reviewed.has(s.course_id)) continue; // at most one revision per subject a day
    if (add(s, l, "review", Math.max(10, round5(l.time.child * 0.35)), { score: Math.round(score * 100) })) reviewed.add(s.course_id);
  }
  // 3. New lessons, one per subject per round.
  for (let round = 0; round < 4 && left >= 5; round++) {
    let added = false;
    for (const s of byStaleness) {
      // Never start a later lesson while an earlier one in the subject is only partly planned.
      if (items.some((i) => i.course_id === s.course_id && i.part)) continue;
      const l = s.lessons.find((x) => !x.done && !used.has(x.id));
      if (l && add(s, l, "next", l.time.child)) added = true;
      if (left < 5) break;
    }
    if (!added) break;
  }
  return items;
}
