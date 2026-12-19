// Short exam courses for tutors (not tied to a school grade). A course that follows one
// stores grade EXAM_GRADE and the programme's id as its subject, so it uses the same
// ready-made syllabus machinery as the school year plans.

import type { HsLesson, SubjectId } from "../homeschool/types";
import { TCF_TEF_GUIDE, tcfTefLessons } from "./tcf-tef";

/** The grade stored on a course that follows an exam course rather than a school year. */
export const EXAM_GRADE = 0;

export type ExamProgramme = {
  /** Shown in the syllabus picker. */
  label: string;
  lessons: HsLesson[];
  /** Class plans shown only to the tutor. */
  guide: { title: string; body: string }[];
};

export const EXAM_PROGRAMMES: Partial<Record<SubjectId, ExamProgramme>> = {
  tcf_tef: { label: "TCF Canada and TEF Canada: 5-week exam course", lessons: tcfTefLessons, guide: TCF_TEF_GUIDE },
};
