import { daysUntil, localToday } from "./time";
import { addDays } from "./dates";

export type PlanWeek = { start: string; revision: boolean; topics: { id: number; title: string }[] };

/**
 * Spread the topics not yet covered evenly over the weeks left before the exam,
 * keeping the last `revisionWeeks` weeks for revision. Week 0 is this week.
 */
export function buildPlan(examOn: string, revisionWeeks: number, topics: { id: number; title: string; done_at: string | null }[]) {
  const daysLeft = daysUntil(examOn);
  const weeksLeft = Math.max(1, Math.ceil((daysLeft + 1) / 7));
  const revision = Math.min(revisionWeeks, weeksLeft - 1);
  const studyWeeks = weeksLeft - revision;
  const todo = topics.filter((t) => !t.done_at);
  const perWeek = todo.length ? Math.ceil(todo.length / studyWeeks) : 0;
  const today = localToday();
  const weeks: PlanWeek[] = Array.from({ length: Math.min(weeksLeft, 60) }, (_, i) => ({
    start: addDays(today, i * 7),
    revision: i >= studyWeeks,
    topics: i < studyWeeks ? todo.slice(i * perWeek, (i + 1) * perWeek) : [],
  }));
  return { daysLeft, perWeek, weeks };
}
