// NuLekol Skills: twenty short work courses that end in NuLekol's own record of completion, chosen by the
// owner on 2027-01-02. They run on the exam school's engine (../acca): same practice, spaced review and
// timed test, same `acca_*` tables. Safe to import anywhere: the lessons are in ./courses (server only).
// No outside body examines these courses, so nothing here may suggest one does.

import type { PaperInfo } from "../acca/info";

export type SkillId =
  | "ai" | "excel" | "service" | "powerbi" | "marketing" | "project" | "lead" | "hr" | "books" | "aml"
  | "english" | "french" | "computer" | "cyber" | "privacy" | "python" | "sales" | "startup" | "time" | "esg";

export type SkillGroup = "digital" | "people" | "money" | "language";
export const SKILL_GROUPS: { id: SkillGroup; name: string; note: string }[] = [
  { id: "digital", name: "Digital and data", note: "The tools every office now expects." },
  { id: "people", name: "People and customers", note: "Serve, sell, lead and get things done." },
  { id: "money", name: "Money, law and compliance", note: "The rules of work and business in Mauritius." },
  { id: "language", name: "Languages for work", note: "Write and speak well in the two languages of the office." },
];

export type SkillInfo = PaperInfo & {
  id: SkillId;
  group: SkillGroup;
  /** Study time for the lessons, the practice and the final test. */
  hours: number;
  /** Who it is for, in one line. */
  audience: string;
  /** What the learner can do at the end. */
  outcomes: string[];
  /** Set where the course teaches Mauritian law or tax: which texts, and the date they were checked. */
  law?: string;
};

/** The final test of every course: questions, minutes and the pass mark in percent. */
export const FINAL_TEST = { questions: 30, minutes: 40, pass: 70 } as const;
/** The final test opens once this share of the course's practice questions has been answered. */
export const TEST_OPENS_AT = 0.6;

const TEST = `${FINAL_TEST.questions} questions in ${FINAL_TEST.minutes} minutes, drawn from every lesson`;
const NOTE = `${FINAL_TEST.pass}% is NuLekol's own pass mark for this course.`;
const LAW_DATE = "January 2027";

type Row = Omit<SkillInfo, "level" | "exam" | "mock" | "pass" | "passNote" | "past">;
const course = (r: Row): SkillInfo => ({ ...r, level: "course", exam: TEST, mock: { questions: FINAL_TEST.questions, minutes: FINAL_TEST.minutes }, pass: FINAL_TEST.pass, passNote: NOTE, past: { href: `/skills/${r.id}`, label: "Course outline" } });

export const SKILLS: SkillInfo[] = [
  course({
    id: "ai", code: "AI", group: "digital", hours: 8, name: "AI at Work", line: "Use ChatGPT, Copilot, Claude and Gemini well, safely and honestly in an office job.",
    audience: "Office staff, managers and anyone who writes, plans or analyses at work.",
    outcomes: ["Write prompts that give useful first drafts", "Check an answer before you rely on it", "Keep personal and confidential data out of public tools", "Use an assistant for email, meetings, research and spreadsheets"],
  }),
  course({
    id: "excel", code: "XLS", group: "digital", hours: 10, name: "Microsoft Excel: Beginner to Advanced", line: "From your first formula to lookups, PivotTables and clean, checked workbooks.",
    audience: "Office staff, students and job seekers who use spreadsheets.",
    outcomes: ["Build formulas with relative and absolute references", "Use IF, SUMIFS and XLOOKUP", "Clean data and summarise it with a PivotTable", "Make charts and workbooks other people can trust"],
  }),
  course({
    id: "powerbi", code: "BI", group: "digital", hours: 9, name: "Power BI and Data Analysis", line: "Turn raw data into a model, measures and a dashboard people can read.",
    audience: "Accounts, admin and operations staff who report on numbers.",
    outcomes: ["Clean and shape data in Power Query", "Build a star model with relationships", "Write basic DAX measures", "Design and share a clear report"],
  }),
  course({
    id: "marketing", code: "DM", group: "digital", hours: 9, name: "Digital Marketing", line: "Plan, run and measure marketing on search, social media and email.",
    audience: "Small business owners, marketing assistants and freelancers.",
    outcomes: ["Define an audience and an offer", "Plan content for search and social media", "Set up and read a paid campaign", "Measure results and improve them"],
  }),
  course({
    id: "computer", code: "PC", group: "digital", hours: 8, name: "Computer Basics for Work", line: "Files, email, the internet, documents and staying safe, from the start.",
    audience: "Beginners and anyone who feels slow or unsure on a computer.",
    outcomes: ["Organise files and folders", "Write and manage email properly", "Produce a tidy document and a simple sheet", "Search the internet and spot what is unsafe"],
  }),
  course({
    id: "cyber", code: "SEC", group: "digital", hours: 7, name: "Cybersecurity Awareness", line: "Spot phishing, protect accounts and devices, and report an incident fast.",
    audience: "Every member of staff who uses email, a phone or a computer at work.",
    outcomes: ["Recognise phishing and social engineering", "Use strong passwords and two-step sign-in", "Handle devices, Wi-Fi and data safely", "Report an incident the right way"],
  }),
  course({
    id: "python", code: "PY", group: "digital", hours: 10, name: "Python for Beginners", line: "Read and write simple Python: variables, decisions, loops, functions and files.",
    audience: "Students, career changers and office staff who want to automate small tasks.",
    outcomes: ["Read and trace a short program", "Use strings, lists and dictionaries", "Write functions with loops and decisions", "Find and fix common errors"],
  }),
  course({
    id: "service", code: "CS", group: "people", hours: 7, name: "Customer Service", line: "Serve people well in person, on the phone and in writing, even when things go wrong.",
    audience: "Staff in hotels, shops, banks, call centres and front offices.",
    outcomes: ["Listen and ask the right questions", "Handle a complaint step by step", "Write clear, warm messages", "Stay calm with a difficult customer"],
  }),
  course({
    id: "project", code: "PM", group: "people", hours: 9, name: "Project Management Basics", line: "Start, plan, run and close a project, the planned way or the agile way.",
    audience: "Team leaders, coordinators and anyone given a project to run.",
    outcomes: ["Write a clear goal and scope", "Build a schedule and a budget", "Manage risks, changes and stakeholders", "Close a project and keep its lessons"],
  }),
  course({
    id: "lead", code: "LEAD", group: "people", hours: 8, name: "Leadership for New Managers", line: "Move from doing the work to leading the people who do it.",
    audience: "Supervisors, team leaders and first-time managers.",
    outcomes: ["Set clear goals and delegate", "Give feedback that changes behaviour", "Run useful one-to-ones and meetings", "Handle conflict and poor performance fairly"],
  }),
  course({
    id: "sales", code: "SELL", group: "people", hours: 7, name: "Sales Skills", line: "Find customers, understand their needs, answer objections and close honestly.",
    audience: "Sales and retail staff, account managers and small business owners.",
    outcomes: ["Qualify a lead", "Ask questions that uncover needs", "Present value and handle objections", "Close and follow up"],
  }),
  course({
    id: "time", code: "TIME", group: "people", hours: 6, name: "Time Management and Productivity", line: "Decide what matters, plan your week and protect your attention.",
    audience: "Anyone with more work than hours.",
    outcomes: ["Set priorities with a simple method", "Plan a week and a day", "Deal with email, meetings and interruptions", "Beat procrastination and avoid burnout"],
  }),
  course({
    id: "startup", code: "BIZ", group: "people", hours: 9, name: "Starting and Running a Small Business", line: "Test an idea, price it, register it in Mauritius and keep the cash flowing.",
    audience: "New entrepreneurs, freelancers and side-business owners.",
    outcomes: ["Test an idea with real customers", "Work out costs, price and break-even", "Know the main steps to register and stay compliant in Mauritius", "Plan cash flow and find the first customers"],
    law: `The registration, licence and tax points follow the public guidance of the Corporate and Business Registration Department, the Mauritius Revenue Authority and SME Mauritius, as read in ${LAW_DATE}.`,
  }),
  course({
    id: "hr", code: "HR", group: "money", hours: 9, name: "HR and Mauritian Employment Law", line: "Hire, pay, manage and part with employees the way the Workers' Rights Act expects.",
    audience: "HR officers, office managers and small employers.",
    outcomes: ["Recruit fairly and write a sound agreement", "Apply the main rules on hours, leave and pay", "Run a fair disciplinary process", "Know when to ask a lawyer or the Ministry"],
    law: `Follows the Workers' Rights Act 2019 and the Employment Relations Act 2008 with their amendments, as read in ${LAW_DATE}.`,
  }),
  course({
    id: "books", code: "PAY", group: "money", hours: 10, name: "Bookkeeping and Payroll for Mauritius", line: "Keep the books of a small business and run a correct monthly payroll.",
    audience: "Accounts clerks, office administrators and small business owners.",
    outcomes: ["Record sales, purchases and bank entries", "Reconcile the bank and read simple accounts", "Work out a payslip with PAYE and social contributions", "Know the monthly and yearly returns to file"],
    law: `Tax and contribution rules follow the Mauritius Revenue Authority's published guidance for the 2026-2027 income year, as read in ${LAW_DATE}.`,
  }),
  course({
    id: "aml", code: "AML", group: "money", hours: 7, name: "Anti-Money Laundering Awareness", line: "What money laundering is, how to know your customer, and when and how to report.",
    audience: "Staff of banks, management companies, insurers, estate agents, jewellers and law and accounting firms.",
    outcomes: ["Explain the three stages of money laundering", "Carry out customer due diligence", "Recognise red flags", "Report a suspicion without tipping off"],
    law: `Follows the Financial Intelligence and Anti-Money Laundering Act 2002 and its 2018 regulations with their amendments, as read in ${LAW_DATE}.`,
  }),
  course({
    id: "privacy", code: "DPA", group: "money", hours: 7, name: "Data Protection at Work", line: "Handle personal data lawfully under the Data Protection Act 2017.",
    audience: "Anyone who handles customer, patient, pupil or staff records.",
    outcomes: ["Recognise personal and special category data", "Apply the principles and find a lawful ground", "Answer a person's request for their data", "React correctly to a data breach"],
    law: `Follows the Data Protection Act 2017 and the Data Protection Office's guides, as read in ${LAW_DATE}.`,
  }),
  course({
    id: "esg", code: "ESG", group: "money", hours: 8, name: "Sustainability and ESG Reporting", line: "What ESG means, which standards apply and how a first report is built.",
    audience: "Finance, compliance, risk and communications staff.",
    outcomes: ["Explain E, S and G with examples", "Carry out a simple materiality assessment", "Tell the main standards apart", "Measure basic carbon emissions and avoid greenwashing"],
  }),
  course({
    id: "english", code: "ENG", group: "language", hours: 8, name: "Business English and Workplace Writing", line: "Clear emails, reports and meetings in plain, correct English.",
    audience: "Office and call-centre staff who write or speak English at work.",
    outcomes: ["Write a clear email with the right tone", "Structure a short report", "Avoid the most common grammar mistakes", "Take part in meetings and calls with confidence"],
  }),
  course({
    id: "french", code: "FR", group: "language", hours: 8, name: "French for Work", line: "Le français du bureau: courriels, téléphone, réunions et service au client.",
    audience: "Staff who serve French-speaking customers or write to them.",
    outcomes: ["Choose between tu and vous and keep the right register", "Write a correct professional email", "Handle a phone call and a complaint in French", "Avoid the common mistakes and anglicisms"],
  }),
];

export const isSkill = (v: unknown): v is SkillId => SKILLS.some((s) => s.id === v);
export const skillInfo = (id: SkillId): SkillInfo => SKILLS.find((s) => s.id === id)!;
