// Lessons written for the full-year plans (src/content/homeschool/year-plans.ts), by
// grade and subject. Each file exports the lessons of one grade and subject; units
// whose lesson already sits in a stage file (grade-6.ts and so on) are not repeated.

import type { HsLesson, SubjectId } from "../types";
import { g10Biology } from "./g10-biology";
import { g10Chemistry } from "./g10-chemistry";
import { g10English } from "./g10-english";
import { g10French } from "./g10-french";
import { g10Maths } from "./g10-maths";
import { g10Physics } from "./g10-physics";
import { g11Biology } from "./g11-biology";
import { g11Chemistry } from "./g11-chemistry";
import { g11English } from "./g11-english";
import { g11French } from "./g11-french";
import { g11Maths } from "./g11-maths";
import { g11Physics } from "./g11-physics";
import { g12Biology } from "./g12-biology";
import { g12Chemistry } from "./g12-chemistry";
import { g12English } from "./g12-english";
import { g12Maths } from "./g12-maths";
import { g12Physics } from "./g12-physics";
import { g13Biology } from "./g13-biology";
import { g13Chemistry } from "./g13-chemistry";
import { g13English } from "./g13-english";
import { g13Maths } from "./g13-maths";
import { g13Physics } from "./g13-physics";
import { g6English } from "./g6-english";
import { g6French } from "./g6-french";
import { g6HistoryGeo } from "./g6-history-geo";
import { g6Maths } from "./g6-maths";
import { g6Science } from "./g6-science";
import { g7English } from "./g7-english";
import { g7French } from "./g7-french";
import { g7HistoryGeo } from "./g7-history-geo";
import { g7Maths } from "./g7-maths";
import { g7Science } from "./g7-science";
import { g8English } from "./g8-english";
import { g8French } from "./g8-french";
import { g8HistoryGeo } from "./g8-history-geo";
import { g8Maths } from "./g8-maths";
import { g8Science } from "./g8-science";
import { g9English } from "./g9-english";
import { g9French } from "./g9-french";
import { g9HistoryGeo } from "./g9-history-geo";
import { g9Maths } from "./g9-maths";
import { g9Science } from "./g9-science";

export const YEAR_LESSONS: Record<number, Partial<Record<SubjectId, HsLesson[]>>> = {
  6: { english: g6English, french: g6French, history_geo: g6HistoryGeo, maths: g6Maths, science: g6Science },
  7: { english: g7English, french: g7French, history_geo: g7HistoryGeo, maths: g7Maths, science: g7Science },
  8: { english: g8English, french: g8French, history_geo: g8HistoryGeo, maths: g8Maths, science: g8Science },
  9: { english: g9English, french: g9French, history_geo: g9HistoryGeo, maths: g9Maths, science: g9Science },
  10: { biology: g10Biology, chemistry: g10Chemistry, english: g10English, french: g10French, maths: g10Maths, physics: g10Physics },
  11: { biology: g11Biology, chemistry: g11Chemistry, english: g11English, french: g11French, maths: g11Maths, physics: g11Physics },
  12: { biology: g12Biology, chemistry: g12Chemistry, english: g12English, maths: g12Maths, physics: g12Physics },
  13: { biology: g13Biology, chemistry: g13Chemistry, english: g13English, maths: g13Maths, physics: g13Physics },
};
