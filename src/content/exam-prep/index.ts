// Short exam courses for tutors (not tied to a school grade). A course that follows one
// stores grade EXAM_GRADE and the programme's id as its subject, so it uses the same
// ready-made syllabus machinery as the school year plans.

import type { HsLesson, SubjectId } from "../homeschool/types";
import { TCF_TEF_GUIDE, tcfTefLessons, type GuideEntry } from "./tcf-tef";

/** The grade stored on a course that follows an exam course rather than a school year. */
export const EXAM_GRADE = 0;

export type ExamProgramme = {
  /** Shown in the syllabus picker. */
  label: string;
  /** The kind of course it is taught as (wording and AI instructions); set on adoption. */
  courseType: "language" | "professional" | "school";
  lessons: HsLesson[];
  /** Class plans shown only to the tutor. */
  guide: GuideEntry[];
};

export const EXAM_PROGRAMMES: Partial<Record<SubjectId, ExamProgramme>> = {
  tcf_tef: { label: "TCF Canada and TEF Canada: 5-week exam course", courseType: "language", lessons: tcfTefLessons, guide: TCF_TEF_GUIDE },
};

export type { GuideEntry } from "./tcf-tef";
