// Course types: everything that changes between kinds of teaching lives here as
// data (wording, question styles, marking style, AI instructions), so a new kind
// of course is a new entry, not new code. English first; French can follow.

import type { QuestionLevel } from "@/lib/types";

export type CourseTypeId = "bar_exam" | "school" | "language" | "professional" | "homeschool";

export interface CourseType {
  id: CourseTypeId;
  name: string;
  description: string;
  /** Who runs this kind of course, for the public landing page. */
  audience: string;
  /** What the people and units are called in the UI. */
  terms: {
    learner: string;
    learners: string;
    tutor: string;
    topic: string;
    topics: string;
  };
  /** Labels for the three question levels stored in the database. */
  levels: Record<QuestionLevel, string>;
  /** Shown above the answer box for exam-level questions. */
  examGuidance: string;
  /** Marks scale the tutor uses on release, shown as a hint. */
  markHint: string;
  /** Example provisional grade wording for the AI's first marking. */
  gradeFormat: string;
  /** Who the AI is helping and what good answers look like. */
  aiContext: string;
  /** Accuracy rules for every AI request in this kind of course (the closed-library rule). */
  accuracyRules: string[];
  /** Extra instruction for the AI's first marking. */
  markingFocus: string;
  /** Check case names in answers and AI output against the library (law courses). */
  citationCheck: boolean;
  /** What "sources" are called in the library: authorities, formulas, vocabulary... */
  sourcesLabel: string;
  mockDefaults: { durationMinutes: number; answersRequired: number; instructions: string };
  /** How the AI should turn a notes PDF into content. */
  importContext: string;
}

export const COURSE_TYPES: Record<CourseTypeId, CourseType> = {
  bar_exam: {
    id: "bar_exam",
    name: "Bar exam preparation",
    description: "Law graduates preparing for professional Bar examinations: problem scenarios answered as a practising lawyer.",
    audience: "Bar exam tutors and law coaches",
    terms: { learner: "candidate", learners: "candidates", tutor: "tutor", topic: "topic", topics: "topics" },
    levels: { recall: "Recall", scenario: "Scenario", exam: "Exam-style" },
    examGuidance: "Exam conditions: answer as a practising lawyer. Identify the issues, state the law with authority, apply it to the facts, and conclude.",
    markHint: "Mark out of 100 (pass mark 50 unless your exam body says otherwise).",
    gradeFormat: "e.g. 'Pass (55-59)', 'Fail (40-44)'",
    aiContext:
      "You support a tutor who prepares law graduates for the Bar examinations. Examiners set open-ended problem scenarios and expect answers written as a practising lawyer would: identify the issues, state the law with authority, apply it to the facts, and conclude.",
    accuracyRules: [
      "Use only the law and authorities in the course library below. Do not rely on outside knowledge of the law.",
      'Never invent a case, statute or section number. If a point is not covered by the library, say "not covered in the course material" instead of guessing.',
      "When you name an authority, use its name and citation exactly as the library gives it.",
      "If the candidate cites an authority that is not in the library, do not treat it as good law; flag it for the tutor to check.",
    ],
    markingFocus: "Judge application of law to the facts, not only recall. Note structure and whether there is a clear conclusion. Flag any authority the candidate cites that is not in the course library.",
    citationCheck: true,
    sourcesLabel: "Authorities",
    mockDefaults: { durationMinutes: 180, answersRequired: 4, instructions: "Answer FOUR questions. All questions carry equal marks. Cite relevant authorities." },
    importContext: "a law tutor's study notes for the Bar examinations. Keep every statutory reference, case name and citation exactly as written; never correct, add or invent an authority.",
  },
  school: {
    id: "school",
    name: "School tuition",
    description: "Secondary school pupils (e.g. SC / HSC, O and A level) studying a subject with a tutor.",
    audience: "High school tuition tutors",
    terms: { learner: "student", learners: "students", tutor: "tutor", topic: "chapter", topics: "chapters" },
    levels: { recall: "Quick check", scenario: "Practice problem", exam: "Exam question" },
    examGuidance: "Exam conditions: show your working or reasoning step by step, use the correct terms, and give a clear final answer.",
    markHint: "Mark out of 100, or the percentage of the question's marks.",
    gradeFormat: "e.g. 'Grade B (65-74%)', '7/10 marks'",
    aiContext:
      "You support a tutor who teaches secondary school pupils. Explain clearly and patiently at the pupil's level, use the terms and methods the syllabus expects, and encourage pupils to show their working.",
    accuracyRules: [
      "Use only the course library below for facts, definitions, formulas and methods. Do not bring in material from outside the syllabus.",
      'Never invent a formula, figure, date or definition. If something is not covered by the library, say "not covered in the course material" instead of guessing.',
      "Check every calculation step by step before you rely on it.",
    ],
    markingFocus: "Award method as well as the final answer, as an exam mark scheme would. Point out misconceptions and the exact step where the working went wrong.",
    citationCheck: false,
    sourcesLabel: "Key facts and formulas",
    mockDefaults: { durationMinutes: 120, answersRequired: 5, instructions: "Answer all questions in Section A and TWO in Section B. Show all your working." },
    importContext: "a school tutor's notes for one chapter of a subject. Keep definitions, formulas, worked examples and diagrams' descriptions accurate; never change a number or a formula.",
  },
  language: {
    id: "language",
    name: "Language coaching",
    description: "Learners improving a language (e.g. English, French) for school, work, travel or exams such as IELTS or DELF.",
    audience: "Language coaches",
    terms: { learner: "learner", learners: "learners", tutor: "coach", topic: "unit", topics: "units" },
    levels: { recall: "Vocabulary and grammar", scenario: "Short writing task", exam: "Exam-style task" },
    examGuidance: "Exam conditions: answer in the target language, meet the word count, and organise your answer clearly.",
    markHint: "Mark out of 100, or map it to a band (e.g. CEFR B1 = 50-64).",
    gradeFormat: "e.g. 'CEFR B1 (developing B2)', 'IELTS band 6.0'",
    aiContext:
      "You support a language coach. Help learners use the language accurately and naturally, at their level. Explain grammar and vocabulary simply, with short examples, and correct errors kindly.",
    accuracyRules: [
      "Teach grammar and vocabulary from the course library below. You may correct the learner's language to standard usage, but do not teach rules that contradict the library.",
      "Never invent a rule or an exception. If a question goes beyond the course material, say so.",
      "Keep explanations at the learner's level, with short examples.",
    ],
    markingFocus:
      "Assess task achievement, organisation, range and accuracy of vocabulary and grammar. Quote the learner's errors and give the corrected form. Do not mark down for content the task did not ask for.",
    citationCheck: false,
    sourcesLabel: "Key vocabulary and rules",
    mockDefaults: { durationMinutes: 60, answersRequired: 2, instructions: "Complete TWO tasks. Write at least 150 words for each." },
    importContext: "a language coach's lesson notes. Keep example sentences, vocabulary lists and grammar rules exactly as written.",
  },
  professional: {
    id: "professional",
    name: "Professional exams",
    description: "Tertiary and professional qualifications such as ACCA, CIMA, CFA or other professional bodies.",
    audience: "Lecturers of professional course programmes",
    terms: { learner: "candidate", learners: "candidates", tutor: "tutor", topic: "topic", topics: "topics" },
    levels: { recall: "Knowledge check", scenario: "Case question", exam: "Exam-standard question" },
    examGuidance: "Exam conditions: answer the requirement that is asked, apply the technical knowledge to the scenario, show workings for calculations, and manage your time per mark.",
    markHint: "Mark out of 100 (ACCA pass mark is 50).",
    gradeFormat: "e.g. '14/20 marks (pass standard)', 'Below pass (8/20)'",
    aiContext:
      "You support a tutor who prepares candidates for professional examinations (such as ACCA). Examiners reward answers that address the exact requirement, apply technical knowledge to the scenario, and show clear workings.",
    accuracyRules: [
      "Use only the standards, rules and figures in the course library below. Do not rely on outside knowledge or on rules from other jurisdictions or years.",
      'Never invent a standard, paragraph number, rate or figure. If a point is not covered by the library, say "not covered in the course material" instead of guessing.',
      "Check every calculation step by step before you rely on it.",
    ],
    markingFocus:
      "Mark as the professional body's marking guide would: credit each valid point and correct working, note where the candidate did not answer the requirement or did not apply knowledge to the scenario, and comment on time management for the marks available.",
    citationCheck: false,
    sourcesLabel: "Standards and key rules",
    mockDefaults: { durationMinutes: 180, answersRequired: 4, instructions: "Section A: all questions. Section B: answer the questions set. Show all workings." },
    importContext: "a professional-exam tutor's study notes. Keep every standard, rule, figure and worked example exactly as written; never change a number.",
  },
  homeschool: {
    id: "homeschool",
    name: "Home school",
    description: "Children from Grade 6 to Grade 13 taught at home by a parent, with the ready-made programme for their grade.",
    audience: "Parents teaching their children at home",
    terms: { learner: "child", learners: "children", tutor: "parent", topic: "lesson", topics: "lessons" },
    levels: { recall: "Quick check", scenario: "Practice", exam: "Written answer" },
    examGuidance: "Take your time. Show your working or explain your reasons in full sentences, then check your answer.",
    markHint: "Mark out of 100, or leave it blank and just give feedback.",
    gradeFormat: "e.g. 'Very good (8/10)', 'Getting there (5/10)'",
    aiContext:
      "You support a parent who teaches their own child at home, following the Mauritian school programme. The parent is not necessarily a trained teacher: be clear, practical and encouraging, and explain what to praise and what to practise next.",
    accuracyRules: [
      "Use only the lesson library below for facts, definitions, formulas and methods. Do not bring in material from outside the lesson.",
      'Never invent a formula, figure, date or definition. If something is not covered by the library, say "not covered in the lesson" instead of guessing.',
      "Check every calculation step by step before you rely on it.",
      "Everything you write may be read by a child: keep it kind, simple and suitable for children.",
    ],
    markingFocus: "Credit method and reasoning as well as the final answer. Name the exact step where the child went wrong, and suggest one thing to practise next. Keep comments short and kind.",
    citationCheck: false,
    sourcesLabel: "Key facts",
    mockDefaults: { durationMinutes: 60, answersRequired: 3, instructions: "Answer THREE questions. Show all your working." },
    importContext: "a parent's lesson notes for their child. Keep definitions, formulas and examples exactly as written.",
  },
};

/** Kinds of course a tutor runs. Home school courses are made by parents, not from this list. */
export const COURSE_TYPE_LIST = Object.values(COURSE_TYPES).filter((t) => t.id !== "homeschool");

export function courseType(id: string | null | undefined): CourseType {
  return COURSE_TYPES[(id ?? "bar_exam") as CourseTypeId] ?? COURSE_TYPES.bar_exam;
}
