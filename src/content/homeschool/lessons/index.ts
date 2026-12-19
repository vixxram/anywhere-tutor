// Lessons written for the full-year plans (src/content/homeschool/year-plans.ts), by
// grade and subject. Each file exports the lessons of one grade and subject; units
// whose lesson already sits in a stage file (grade-6.ts and so on) are not repeated.

import type { HsLesson, SubjectId } from "../types";

export const YEAR_LESSONS: Record<number, Partial<Record<SubjectId, HsLesson[]>>> = {};
