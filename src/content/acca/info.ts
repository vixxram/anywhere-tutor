// The 15 exam papers of the ACCA Qualification, as sat until the June 2027 session, and where each
// one goes in the redesigned qualification. Safe to import anywhere: the lessons are in ./index.ts.
// Exam facts and links were checked on ACCA's own site in December 2026.
// PAPERS also holds the ten other professional exams (../exams/info.ts), which run on the same engine.

import { EXAMS, type ExamId } from "../exams/info";
import { SKILLS as COURSES, type SkillId } from "../skills/info";

export type AccaLevel = "knowledge" | "skills" | "professional" | "exam" | "course";
export type AccaId = "bt" | "ma" | "fa" | "lw" | "pm" | "tx" | "fr" | "aa" | "fm" | "sbl" | "sbr" | "afm" | "apm" | "atx" | "aaa";
export type PaperId = AccaId | ExamId | SkillId;

export type PaperInfo = {
  id: PaperId;
  /** The code learners know, e.g. "PM". */
  code: string;
  /** The older code, still used in ACCA's own web addresses. */
  old?: string;
  name: string;
  level: AccaLevel;
  line: string;
  /** How it is examined. */
  exam: string;
  /** Our timed mock: questions and minutes, at the real pace where the exam has short questions. */
  mock: { questions: number; minutes: number };
  /** The exam that replaces it from September 2027. */
  next?: string;
  /** Which version of the paper the lessons follow. */
  variant?: string;
  /** The body's own page of past exams, samples or the syllabus. */
  past: { href: string; label: string };
  /** The score that counts as a pass here, in percent. Default 50, as in ACCA's exams. */
  pass?: number;
  /** Where that score comes from. */
  passNote?: string;
  /** The real exam is written, so our questions only check the knowledge behind it. */
  written?: boolean;
  /** Not ACCA: the exam body, and its trademark line. */
  body?: string;
  notice?: string;
};

const STUDY = "exam-support-resources";
const PAST = "Past exams on ACCA's site";
const KNOWLEDGE = { questions: 50, minutes: 120 };
const SKILLS = { questions: 30, minutes: 108 };
const PROFESSIONAL = { questions: 30, minutes: 60 };

export const ACCA_PAPERS: PaperInfo[] = [
  { id: "bt", code: "BT", old: "F1", name: "Business and Technology", level: "knowledge", line: "How organisations work, and the accountant's place in them.", exam: "2 hours on a computer: 46 short questions and 6 longer tasks", mock: KNOWLEDGE, next: "Responsible Business Management (a learning module, no exam)", past: { href: `https://www.accaglobal.com/gb/en/student/${STUDY}/fundamentals-exams-study-resources/f1/pilot-papers.html`, label: "Specimen exams on ACCA's site" } },
  { id: "ma", code: "MA", old: "F2", name: "Management Accounting", level: "knowledge", line: "Costs, budgets, variances and measuring performance.", exam: "2 hours on a computer: 35 short questions and 3 longer tasks", mock: KNOWLEDGE, next: "Management Accounting (K2)", past: { href: `https://www.accaglobal.com/gb/en/student/${STUDY}/practice-tests.html`, label: "Practice tests on ACCA's site" } },
  { id: "fa", code: "FA", old: "F3", name: "Financial Accounting", level: "knowledge", line: "Double entry through to a set of financial statements.", exam: "2 hours on a computer: 35 short questions and 2 longer tasks", mock: KNOWLEDGE, next: "Financial Accounting (K1)", past: { href: `https://www.accaglobal.com/gb/en/student/${STUDY}/practice-tests.html`, label: "Practice tests on ACCA's site" } },
  { id: "lw", code: "LW", old: "F4", name: "Corporate and Business Law", level: "skills", line: "International sale contracts, companies, insolvency and crime.", exam: "2 hours on a computer: 45 short questions and 5 longer tasks", mock: KNOWLEDGE, next: "Business Law (K3)", variant: "Global variant (LW-GLO). The English, Scottish and other local variants cover different law.", past: { href: `https://www.accaglobal.com/gb/en/student/${STUDY}/fundamentals-exams-study-resources/f4/lw-specimen-exams.html`, label: "Specimen exams on ACCA's site" } },
  { id: "pm", code: "PM", old: "F5", name: "Performance Management", level: "skills", line: "Modern costing, decisions, budgets and performance.", exam: "3 hours: 15 short questions, 3 cases of 5 questions and 2 written questions", mock: SKILLS, next: "Performance with Data Analysis (E5)", past: { href: `https://www.accaglobal.com/africa/en/student/${STUDY}/fundamentals-exams-study-resources/f5/past-exam-papers.html`, label: PAST } },
  { id: "tx", code: "TX", old: "F6", name: "Taxation", level: "skills", line: "Income tax, gains, inheritance, corporation tax and VAT.", exam: "3 hours: 15 short questions, 3 cases of 5 questions and 3 written questions", mock: SKILLS, next: "Taxation (E1)", variant: "UK variant (TX-UK), Finance Act 2025, for exams from June 2026 to June 2027.", past: { href: `https://www.accaglobal.com/gb/en/student/${STUDY}/fundamentals-exams-study-resources/f6/past-exam-papers.html`, label: PAST } },
  { id: "fr", code: "FR", old: "F7", name: "Financial Reporting", level: "skills", line: "IFRS Accounting Standards, groups and analysis.", exam: "3 hours: 15 short questions, 3 cases of 5 questions and 2 written questions", mock: SKILLS, next: "Financial Reporting (E2)", past: { href: `https://www.accaglobal.com/my/en/student/${STUDY}/fundamentals-exams-study-resources/f7/past-exam-papers.html`, label: PAST } },
  { id: "aa", code: "AA", old: "F8", name: "Audit and Assurance", level: "skills", line: "Planning, controls, evidence and the auditor's report.", exam: "3 hours: 3 cases of 5 questions and 3 written questions", mock: SKILLS, next: "Audit, Risk and Control (E3)", past: { href: `https://www.accaglobal.com/pk/en/student/${STUDY}/fundamentals-exams-study-resources/f8/past-exam-papers.html`, label: PAST } },
  { id: "fm", code: "FM", old: "F9", name: "Financial Management", level: "skills", line: "Investment, finance, valuation and managing risk.", exam: "3 hours: 15 short questions, 3 cases of 5 questions and 2 written questions", mock: SKILLS, next: "Finance and Investment (E4)", past: { href: `https://www.accaglobal.com/pk/en/student/${STUDY}/fundamentals-exams-study-resources/f9/past-exam-papers.html`, label: PAST } },
  { id: "sbl", code: "SBL", old: "P1/P3", name: "Strategic Business Leader", level: "professional", line: "One long case: leadership, strategy, risk and change.", exam: "3 hours 15 minutes: one written case, 20 marks for professional skills", mock: PROFESSIONAL, next: "Strategic Business Leader (S2)", past: { href: `https://accaglobal.com/gb/en/student/${STUDY}/professional-exams-study-resources/strategic-business-leader/past-exam-papers.html`, label: PAST } },
  { id: "sbr", code: "SBR", old: "P2", name: "Strategic Business Reporting", level: "professional", line: "Advanced reporting, groups, ethics and sustainability.", exam: "3 hours 15 minutes: written questions", mock: PROFESSIONAL, next: "Business and Sustainability Reporting (S1)", variant: "International variant (SBR-INT).", past: { href: `https://accaglobal.com/us/en/student/${STUDY}/professional-exams-study-resources/strategic-business-reporting/past-exam-papers.html`, label: PAST } },
  { id: "afm", code: "AFM", old: "P4", name: "Advanced Financial Management", level: "professional", line: "Projects, takeovers, rescue plans and hedging.", exam: "3 hours 15 minutes: one 50-mark case and two 25-mark questions", mock: PROFESSIONAL, next: "Corporate Finance Professional (option)", past: { href: `https://www.accaglobal.com/africa/en/student/${STUDY}/professional-exams-study-resources/p4/past-exam-papers.html`, label: PAST } },
  { id: "apm", code: "APM", old: "P5", name: "Advanced Performance Management", level: "professional", line: "Measures, reports and data that drive strategy.", exam: "3 hours 15 minutes: one 50-mark case and two 25-mark questions", mock: PROFESSIONAL, next: "Performance and Insights Professional (option)", past: { href: `https://www.accaglobal.com/in/en/student/${STUDY}/professional-exams-study-resources/p5/past-exam-papers.html`, label: PAST } },
  { id: "atx", code: "ATX", old: "P6", name: "Advanced Taxation", level: "professional", line: "Tax planning for people, families and companies.", exam: "3 hours 15 minutes: one 50-mark case and two 25-mark questions", mock: PROFESSIONAL, next: "Taxation Advisory Professional (option)", variant: "UK variant (ATX-UK), Finance Act 2025, for exams from June 2026 to June 2027.", past: { href: `https://www.accaglobal.com/sg/en/student/${STUDY}/professional-exams-study-resources/p6/past-exam-papers.html`, label: PAST } },
  { id: "aaa", code: "AAA", old: "P7", name: "Advanced Audit and Assurance", level: "professional", line: "Difficult audits, ethics, quality and reporting.", exam: "3 hours 15 minutes: one 50-mark case and two 25-mark questions", mock: PROFESSIONAL, next: "Advanced audit and assurance (option)", variant: "International variant (AAA-INT).", past: { href: `https://www.accaglobal.com/us/en/student/${STUDY}/professional-exams-study-resources/p7/cbe-question-practice.html`, label: PAST } },
];

/** The exam school: ACCA and the other professional exams. */
export const PAPERS: PaperInfo[] = [...ACCA_PAPERS, ...EXAMS];
/** Everything the engine runs: the exam school and the Skills courses (../skills), which have their own pages. */
const ALL: PaperInfo[] = [...PAPERS, ...COURSES];

/** The levels of the ACCA qualification. */
export const LEVELS: { id: AccaLevel; name: string; note: string }[] = [
  { id: "knowledge", name: "Applied Knowledge", note: "Three computer exams you can sit at any time of the year." },
  { id: "skills", name: "Applied Skills", note: "Six exams that build the core of the job." },
  { id: "professional", name: "Strategic Professional", note: "Two compulsory papers and two of the four options, in the current rules." },
];

/** How the learner's list of papers is grouped. */
export const GROUPS: typeof LEVELS = [{ id: "exam", name: "Professional exams", note: "" }, ...LEVELS.map((l) => ({ ...l, name: `ACCA ${l.name}` }))];
export const PASS = 50;
export const passMark = (id: PaperId) => paperInfo(id).pass ?? PASS;
export const isAccaPaper = (v: unknown): v is AccaId => ACCA_PAPERS.some((p) => p.id === v);
/** The public page of a paper. */

export const isPaper = (v: unknown): v is PaperId => ALL.some((p) => p.id === v);
export const paperInfo = (id: PaperId): PaperInfo => ALL.find((p) => p.id === id)!;
/** A learner's page of a paper or course, or of one of its lessons. */
export const studyPath = (id: PaperId, unit?: string) => `/student/${COURSES.some((s) => s.id === id) ? "skills" : "exams"}/${id}${unit ? `/${unit}` : ""}`;

/** ACCA pages used on the past papers and 2027 pages. */
export const ACCA_LINKS = {
  practice: "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/cbe-platform-support.html",
  copyright: "https://www.accaglobal.com/my/en/footertoolbar/legal/acca-legal-and-copyright-statement.html",
  transition: "https://www.accaglobal.com/gb/en/campaigns/accountancy-redefined/future-acca-qualification/supporting-your-transition.html",
} as const;
