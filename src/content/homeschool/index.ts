// The ready-made home school programme, by age group, following the Mauritian
// school stages (Grade 6 to Grade 13), with a full-year plan for every grade.

import type { HsLesson, HsStage, SubjectId } from "./types";
import { upperPrimary } from "./grade-6";
import { lowerSecondary } from "./grades-7-9";
import { upperSecondary } from "./grades-10-11";
import { hsc } from "./grades-12-13";
import { YEAR_PLANS, type PlanUnit } from "./year-plans";
import { YEAR_LESSONS } from "./lessons";
import { EXAM_GRADE, EXAM_PROGRAMMES } from "../exam-prep";

export const STAGES: HsStage[] = [upperPrimary, lowerSecondary, upperSecondary, hsc];

export function stageForGrade(grade: number): HsStage | undefined {
  return STAGES.find((s) => s.grades.includes(grade));
}

/** The year plan of one grade and subject, each unit with its lesson if it is written. */
export function yearPlan(grade: number, subject: SubjectId): (PlanUnit & { lesson: HsLesson | null })[] {
  const units = YEAR_PLANS[grade]?.[subject] ?? [];
  const lessons = YEAR_LESSONS[grade]?.[subject] ?? [];
  return units.map((u) => ({ ...u, lesson: lessons.find((l) => l.id === u.id) ?? null }));
}

/** The lessons of a grade and subject, in year order with their term. */
export function lessonsFor(grade: number, subject: SubjectId): { lesson: HsLesson; term: number | null; position: number }[] {
  if (grade === EXAM_GRADE) return (EXAM_PROGRAMMES[subject]?.lessons ?? []).map((lesson, i) => ({ lesson, term: null, position: i + 1 }));
  return yearPlan(grade, subject).flatMap((u, i) => (u.lesson ? [{ lesson: u.lesson, term: u.term, position: i + 1 }] : []));
}

/** Every grade and subject that has a ready-made syllabus (school years, then exam courses), for pickers. */
export function syllabusOptions(): { grade: number; subject: SubjectId; units: number }[] {
  return [
    ...Object.entries(YEAR_PLANS).flatMap(([g, plan]) =>
      (Object.keys(plan) as SubjectId[]).map((subject) => ({ grade: Number(g), subject, units: lessonsFor(Number(g), subject).length })),
    ),
    ...(Object.keys(EXAM_PROGRAMMES) as SubjectId[]).map((subject) => ({ grade: EXAM_GRADE, subject, units: lessonsFor(EXAM_GRADE, subject).length })),
  ];
}

/** Whether a grade and subject has a ready-made syllabus a course can follow. */
export function hasSyllabus(grade: number, subject: SubjectId): boolean {
  return grade === EXAM_GRADE ? Boolean(EXAM_PROGRAMMES[subject]) : Boolean(YEAR_PLANS[grade]?.[subject]);
}

export { YEAR_PLANS, TERMS } from "./year-plans";
export { EXAM_GRADE, EXAM_PROGRAMMES } from "../exam-prep";
export type { PlanUnit } from "./year-plans";
export * from "./types";
