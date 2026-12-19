// The shape of the ready-made home school programme. Lessons are data, so more can
// be added (and a French version can follow) without code changes.

export type SubjectId = "maths" | "english" | "french" | "science" | "history_geo" | "physics" | "chemistry" | "biology" | "tcf_tef";

export type HsQuiz = {
  q: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  /** Shown after the quiz: why the right answer is right. */
  why: string;
};

export type HsLesson = {
  /** Unique within its subject and stage. */
  id: string;
  /** The grade this lesson suits best. */
  grade: number;
  title: string;
  summary: string;
  /** Lesson notes, in Markdown. */
  sections: { title: string; body: string }[];
  /** Key facts, rules or formulas: the lesson's library for the Ask helper and marking. */
  facts: { name: string; note: string }[];
  /** Multiple choice, marked at once. */
  quiz: HsQuiz[];
  /** One written question, marked by the parent (with a first marking to help). */
  written: { prompt: string; outline: string };
  /** More written practice questions, marked the same way. */
  practice?: { prompt: string; outline: string }[];
  /** Flashcards: [front, back]. */
  cards: [string, string][];
};

/** A subject a stage offers; its lessons, by grade, live in lessons/ (see year-plans.ts). */
export type HsSubject = { id: SubjectId };

export type HsStage = {
  id: string;
  name: string;
  ages: string;
  grades: number[];
  /** The national milestone at the end of the stage. */
  milestone: string;
  intro: string;
  subjects: HsSubject[];
};
