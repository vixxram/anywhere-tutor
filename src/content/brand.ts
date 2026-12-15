// The platform's name and public wording. Kept as data so the brand, and later a
// French version, change in one place. Course-specific wording lives in
// course-types.ts, never here.

export const BRAND = {
  name: "NuLekol",
  domain: "nulekol.com",
  meaning: "“Nu lekol” means “our school” in Mauritian Creole.",
  tagline: "Your tutor's school, online",
  description:
    "NuLekol is an online tutor-student platform. Tutors run their courses here: they teach live, share their notes, set practice and mock exams, and approve every piece of AI feedback before a student sees it.",
  metaDescription:
    "NuLekol, our school online: tutors run their courses, and students learn from notes, practice questions, an AI study helper and tutor-approved feedback.",
} as const;

/** How a course runs on the platform, in order. Shown on the landing page. */
export const HOW_IT_WORKS = [
  { title: "Tutors teach", text: "Run live classes, upload notes and class recordings, and set practice questions and timed mock exams." },
  { title: "Students learn at their own pace", text: "Read the course notes, answer interactive questions and ask the study helper, which answers only from the tutor's material." },
  { title: "AI drafts the marking", text: "Each answer gets a first marking and draft feedback from AI, grounded in the course library." },
  { title: "The tutor validates", text: "The tutor checks, corrects and approves the feedback. Students only ever see what their tutor released." },
] as const;

export const AUDIENCES = {
  students: {
    title: "For students",
    text: "Join your course with the code your tutor gives you. Study the notes, practise, and track your progress and fees in one place.",
  },
  tutors: {
    title: "For tutors and lecturers",
    text: "Bring your course to NuLekol: your notes, your questions, your marking, with AI doing the first draft. Ask us for a tutor invite code to get started.",
  },
} as const;
