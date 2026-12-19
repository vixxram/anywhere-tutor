// Lessons written for the full-year plans (src/content/homeschool/year-plans.ts), by
// grade and subject. Each file exports the lessons of one grade and subject; units
// whose lesson already sits in a stage file (grade-6.ts and so on) are not repeated.

import type { HsLesson, SubjectId } from "../types";
import { g6Maths } from "./g6-maths";
import { g6English } from "./g6-english";
import { g6French } from "./g6-french";
import { g6Science } from "./g6-science";
import { g6HistoryGeo } from "./g6-history-geo";

export const YEAR_LESSONS: Record<number, Partial<Record<SubjectId, HsLesson[]>>> = {
  6: { maths: g6Maths, english: g6English, french: g6French, science: g6Science, history_geo: g6HistoryGeo },
};
