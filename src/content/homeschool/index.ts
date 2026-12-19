// The ready-made home school programme, by age group, following the Mauritian
// school stages (Grade 6 to Grade 13), with a full-year plan for every grade.

import type { HsLesson, HsStage, SubjectId } from "./types";
import { upperPrimary } from "./grade-6";
import { lowerSecondary } from "./grades-7-9";
import { upperSecondary } from "./grades-10-11";
import { hsc } from "./grades-12-13";
import { YEAR_PLANS, type PlanUnit } from "./year-plans";
import { YEAR_LESSONS } from "./lessons";

export const STAGES: HsStage[] = [upperPrimary, lowerSecondary, upperSecondary, hsc];

export function stageForGrade(grade: number): HsStage | undefined {
  return STAGES.find((s) => s.grades.includes(grade));
}

/** The year plan of one grade and subject, each unit with its lesson if it is written. */
export function yearPlan(grade: number, subject: SubjectId): (PlanUnit & { lesson: HsLesson | null })[] {
  const units = YEAR_PLANS[grade]?.[subject] ?? [];
  const stageLessons = stageForGrade(grade)?.subjects.find((s) => s.id === subject)?.lessons ?? [];
  const extra = YEAR_LESSONS[grade]?.[subject] ?? [];
  return units.map((u) => ({
    ...u,
    lesson: extra.find((l) => l.id === u.id) ?? stageLessons.find((l) => l.id === u.id && l.grade === grade) ?? null,
  }));
}

/**
 * The lessons a child in this grade gets for a subject, in year order with their term.
 * Grades without a plan fall back to every lesson of the stage.
 */
export function lessonsFor(grade: number, subject: SubjectId): { lesson: HsLesson; term: number | null; position: number }[] {
  const plan = yearPlan(grade, subject);
  if (plan.length) {
    return plan.flatMap((u, i) => (u.lesson ? [{ lesson: u.lesson, term: u.term, position: i + 1 }] : []));
  }
  const all = stageForGrade(grade)?.subjects.find((s) => s.id === subject)?.lessons ?? [];
  return all.map((lesson, i) => ({ lesson, term: null, position: i + 1 }));
}

export { YEAR_PLANS, TERMS } from "./year-plans";
export type { PlanUnit } from "./year-plans";
export * from "./types";
