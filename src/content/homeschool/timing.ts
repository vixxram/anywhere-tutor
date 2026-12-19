// How long a lesson usually takes: the child's time to work through it once, and the
// parent's time to help. Estimates from the lesson's size, so they stay right when
// lessons grow or a tutor edits one. Numbers are deliberately round ("about 45 min").

import type { HsLesson } from "./types";

/** What a lesson holds, counted the same way for ready-made lessons and saved topics. */
export type LessonSize = {
  /** Words of lesson notes. */
  words: number;
  quiz: number;
  cards: number;
  /** Written questions, including extra practice ones (the first is the main one). */
  questions: number;
  grade: number | null | undefined;
  subject?: string | null;
};

export type LessonTime = {
  /** Child's minutes: read the notes, try the examples, do the quiz, flashcards and the written answer. */
  child: number;
  /** Parent's minutes: introduce the lesson, sit with the child for part of it, check the written answer. */
  parent: number;
  /** Optional extra written practice, in minutes. */
  practice: number;
};

// Study reading speed (words a minute) for lesson notes, which is slower than reading a story.
const STUDY_WPM: Record<number, number> = { 6: 60, 7: 65, 8: 70, 9: 75, 10: 80, 11: 85, 12: 90, 13: 95 };
// Subjects with worked examples the child should try on paper take longer to read through.
const WORKED = new Set(["maths", "physics", "chemistry"]);

const clampGrade = (g: number | null | undefined) => Math.min(13, Math.max(6, Math.round(g ?? 10)));
const round5 = (m: number) => Math.max(5, Math.round(m / 5) * 5);

/** Minutes for one written answer, by grade. */
function writtenMinutes(g: number) {
  return g <= 8 ? 15 : g <= 11 ? 20 : 25;
}

/**
 * Usual time for a lesson. `withParent`: the child learns only with the parent (under 8),
 * so the parent's time is the whole lesson.
 */
export function lessonTime(s: LessonSize, opts: { withParent?: boolean } = {}): LessonTime {
  const g = clampGrade(s.grade);
  const read = (s.words / STUDY_WPM[g]) * (WORKED.has(s.subject ?? "") ? (g >= 10 ? 1.8 : 1.5) : 1.1);
  const quiz = s.quiz * (g <= 8 ? 1 : 0.8);
  const cards = s.cards * 0.5;
  const written = Math.min(1, s.questions) * writtenMinutes(g);
  const child = round5(read + quiz + cards + written);
  const practice = Math.max(0, s.questions - 1) * (writtenMinutes(g) - 5);
  // Younger children need a parent beside them for more of the reading.
  const share = g <= 7 ? 0.4 : g <= 9 ? 0.25 : g <= 11 ? 0.15 : 0.1;
  const check = s.questions ? (g <= 11 ? 10 : 15) : 0;
  const parent = opts.withParent ? child : round5(5 + read * share + check);
  return { child, parent, practice: practice ? round5(practice) : 0 };
}

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** The size of a ready-made lesson. */
export function sizeOf(lesson: HsLesson, subject: string): LessonSize {
  return {
    words: lesson.sections.reduce((n, s) => n + wordCount(s.body), 0),
    quiz: lesson.quiz.length,
    cards: lesson.cards.length,
    questions: 1 + (lesson.practice?.length ?? 0),
    grade: lesson.grade,
    subject,
  };
}

/** "45 min", "1 h 10 min". */
export function formatMinutes(m: number): string {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

/** School weeks in a Mauritian school year, used to spread the year's lessons. */
export const SCHOOL_WEEKS = 36;
