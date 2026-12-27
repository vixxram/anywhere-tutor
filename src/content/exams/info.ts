// The ten other professional exams of the exam school, chosen by the owner's ask of 2026-12-27 for the
// exams Mauritians sit most. They run on the ACCA school's engine (../acca): same practice, mocks,
// podcasts and tables. Safe to import anywhere: the lessons are in ./papers and are server only.
// Exam facts were checked on the bodies' own sites and exam guides in December 2026.

import type { PaperInfo } from "../acca/info";

export type ExamId = "cfa" | "cima" | "cgi" | "cia" | "cams" | "cii" | "pmp" | "cisa" | "itil" | "nebosh";

export type ExamField = "finance" | "governance" | "work";
/** How the public page groups them. */
export const EXAM_FIELDS: { id: ExamField; name: string; exams: ExamId[] }[] = [
  { id: "finance", name: "Finance and insurance", exams: ["cfa", "cima", "cii"] },
  { id: "governance", name: "Governance, audit and compliance", exams: ["cgi", "cia", "cams", "cisa"] },
  { id: "work", name: "Projects, IT services and safety", exams: ["pmp", "itil", "nebosh"] },
];

const TARGET = "is our own target: the real pass mark is not published as a percentage";

export const EXAMS: (PaperInfo & { id: ExamId })[] = [
  {
    id: "cfa", code: "CFA", name: "Chartered Financial Analyst, Level I", level: "exam", line: "Ethics, markets, company accounts and portfolios for investment careers.",
    exam: "Two sessions of 2 hours 15 minutes: 180 questions with three options each", mock: { questions: 180, minutes: 270 }, pass: 70, passNote: `70% ${TARGET}.`,
    variant: "The 2027 curriculum and topic weights.",
    past: { href: "https://www.cfainstitute.org/programs/cfa-program/cfa-program-level-i-sample-questions", label: "Sample questions on CFA Institute's site" },
    body: "CFA Institute", notice: "CFA Institute does not endorse, promote or warrant the accuracy or quality of NuLekol. CFA and Chartered Financial Analyst are registered trademarks owned by CFA Institute.",
  },
  {
    id: "cima", code: "CIMA", name: "CIMA Operational Level", level: "exam", line: "The finance function (E1), management accounting (P1) and reporting (F1).",
    exam: "Three separate computer tests, E1, P1 and F1: 60 questions in 90 minutes each. A written case study follows", mock: { questions: 60, minutes: 90 }, pass: 70, passNote: "70% is our own target. CIMA's pass mark is a scaled score of 100 out of 150.",
    variant: "The three objective tests of the CGMA Professional Qualification. The case study is not covered.",
    past: { href: "https://www.aicpa-cima.com/resources/download/cgma-professional-qualification-syllabus", label: "Official syllabus on CIMA's site" },
    body: "CIMA", notice: "CIMA and CGMA are trademarks of the Chartered Institute of Management Accountants and the Association of International Certified Professional Accountants.",
  },
  {
    id: "cgi", code: "CGI", name: "Chartered Governance: Corporate Governance", level: "exam", line: "Boards, codes, disclosure and the company secretary (once ICSA).",
    exam: "3 hours online, written answers", mock: { questions: 30, minutes: 60 }, pass: 50, passNote: "50% is the pass mark of the real exam.", written: true,
    variant: "The Corporate Governance module of the UK and Ireland qualifying programme, with the main points of company law and of the Mauritian code.",
    past: { href: "https://cgi.org.uk/qualifications-training/qualifications/qualifying-programme", label: "The programme on the institute's site" },
    body: "The Chartered Governance Institute UK & Ireland", notice: "The Chartered Governance Institute UK & Ireland was formerly ICSA. Its names belong to it.",
  },
  {
    id: "cia", code: "CIA", name: "Certified Internal Auditor, Part 1", level: "exam", line: "Internal audit fundamentals: independence, ethics, control and fraud.",
    exam: "2 hours 30 minutes: 125 multiple-choice questions", mock: { questions: 125, minutes: 150 }, pass: 75, passNote: "75% is our own target. The real pass mark is a scaled score of 600 on a scale of 250 to 750.",
    variant: "The 2025 syllabus, on the Global Internal Audit Standards.",
    past: { href: "https://theiia.org/en/certifications/cia/exam-prep-resources/exam-review-courses/exam-preparation-and-practice-resources/sample-exam-questions/", label: "Sample questions on The IIA's site" },
    body: "The IIA", notice: "CIA and Certified Internal Auditor are trademarks of The Institute of Internal Auditors, Inc.",
  },
  {
    id: "cams", code: "CAMS", name: "Certified Anti-Money Laundering Specialist", level: "exam", line: "Financial crime risks, the FATF rules and a compliance programme that works.",
    exam: "3 hours 30 minutes: 120 multiple-choice questions", mock: { questions: 120, minutes: 210 }, pass: 70, passNote: "70% is our own target, a little above the usual pass mark.",
    variant: "The core areas of the seventh version of the exam (CAMS7). The two electives are not covered.",
    past: { href: "https://www.acams.org/en/cams", label: "The CAMS page on ACAMS's site" },
    body: "ACAMS", notice: "CAMS and Certified Anti-Money Laundering Specialist are trademarks of ACAMS.",
  },
  {
    id: "cii", code: "CII", name: "CII Award in General Insurance (W01)", level: "exam", line: "Risk, the insurance market and the law behind every policy.",
    exam: "2 hours: 100 multiple-choice questions", mock: { questions: 100, minutes: 120 }, pass: 70, passNote: "70% is the standard pass mark of the real exam.",
    variant: "Unit W01, for candidates outside the UK, 2026 to 2027 syllabus.",
    past: { href: "https://www.cii.co.uk/learning/qualifications/unit-award-in-general-insurance-non-uk-w01/", label: "Syllabus and exam guide on the CII's site" },
    body: "The Chartered Insurance Institute", notice: "CII is a trademark of The Chartered Insurance Institute.",
  },
  {
    id: "pmp", code: "PMP", name: "Project Management Professional", level: "exam", line: "Lead people, run the work and deliver value, the predictive or the agile way.",
    exam: "4 hours: 180 questions, with cases, graphics, matching and multiple choice", mock: { questions: 180, minutes: 240 }, pass: 70, passNote: `70% ${TARGET}.`,
    variant: "The new exam in use since 9 July 2026.",
    past: { href: "https://www.pmi.org/certifications/project-management-pmp/new-exam", label: "The new exam explained on PMI's site" },
    body: "PMI", notice: "PMP and PMBOK are registered marks of the Project Management Institute, Inc.",
  },
  {
    id: "cisa", code: "CISA", name: "Certified Information Systems Auditor", level: "exam", line: "Audit, govern and protect information systems.",
    exam: "4 hours: 150 multiple-choice questions", mock: { questions: 150, minutes: 240 }, pass: 70, passNote: "70% is our own target. The real pass mark is a scaled score of 450 on a scale of 200 to 800.",
    variant: "The five domains in use since August 2024.",
    past: { href: "https://www.isaca.org/credentialing/cisa/cisa-practice-quiz", label: "Free practice quiz on ISACA's site" },
    body: "ISACA", notice: "CISA is a registered trademark of ISACA.",
  },
  {
    id: "itil", code: "ITIL", name: "ITIL Foundation (Version 5)", level: "exam", line: "The common language of digital products and services.",
    exam: "1 hour: 40 multiple-choice questions, closed book", mock: { questions: 40, minutes: 60 }, pass: 65, passNote: "65% is the pass mark of the real exam (26 out of 40).",
    variant: "Version 5. ITIL 4 exams are planned to end on 31 December 2027.",
    past: { href: "https://www.peoplecert.org/help-and-support/faq-itil", label: "Questions about the exam on PeopleCert's site" },
    body: "PeopleCert", notice: "ITIL is a registered trademark of the PeopleCert group.",
  },
  {
    id: "nebosh", code: "NEBOSH", name: "NEBOSH International General Certificate", level: "exam", line: "Keep people safe and healthy at work, from policy to fire exit.",
    exam: "An open book assessment on a workplace scenario (GIC1) and a risk assessment of your own workplace (GIC2)", mock: { questions: 30, minutes: 45 }, pass: 60, passNote: "60% is our own target. GIC1 has a provisional pass mark of 45%.", written: true,
    variant: "The June 2025 specification (units GIC1 and GIC2).",
    past: { href: "https://www.nebosh.org.uk/qualifications/international-general-certificate/", label: "Guides and sample scenarios on NEBOSH's site" },
    body: "NEBOSH", notice: "NEBOSH is a registered trademark of the National Examination Board in Occupational Safety and Health.",
  },
];
export const isExam = (v: unknown): v is ExamId => EXAMS.some((e) => e.id === v);
