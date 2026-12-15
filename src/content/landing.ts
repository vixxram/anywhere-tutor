// Wording for the landing page sections added in the 2026-12 redesign. The brand,
// feature list, steps and FAQ stay in brand.ts.

export const HERO = {
  pill: "The online school for tutors and their students",
  studentCta: "Join your course",
  tutorCta: "I'm a tutor",
} as const;

/** Big alternating rows under the hero: what each side of a course gets. */
export const SHOWCASE = [
  {
    id: "teach",
    eyebrow: "Teach",
    title: "Run your whole course in one place",
    text: "Classes, notes, materials and classrooms, organised the way you already teach, so students always know where to look.",
    points: ["Class times and join links in one place", "Notes from a PDF or phone photos, typed up for you to check", "Materials view-only or downloadable, your choice"],
  },
  {
    id: "learn",
    eyebrow: "Learn",
    title: "Students study at their own pace",
    text: "Between classes, students read the notes, practise, sit timed mocks and follow a plan that counts down to exam day.",
    points: ["Practice questions at every level", "Timed mock exams in the real format", "Progress by topic, with marks from their tutor"],
  },
  {
    id: "check",
    eyebrow: "Feedback",
    title: "Faster marking, with the tutor in charge",
    text: "Every answer gets a first marking and draft feedback. The tutor checks, corrects and approves before the student sees a word.",
    points: ["Drafts based only on the course material", "Edit, approve and release from one screen", "Students only see feedback their tutor released"],
  },
] as const;

export const TUTOR_PITCH = {
  title: "Bring your course to NuLekol",
  text: "Your notes, your questions, your marking, with the first draft done for you. We set up your course with you, and your students join with a code.",
  points: ["No app store download: it works on any phone", "Fees, reminders and attendance included", "Your content stays yours"],
} as const;

export const FINAL_CTA = {
  title: "Ready to start learning?",
  text: "Ask your tutor for your course code, then create your account in a minute.",
} as const;
