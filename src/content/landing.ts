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

/** What a tutor gains, for the "Why tutors choose NuLekol" section. `icon` names an icon in components/icons.tsx. */
export const TUTOR_BENEFITS = {
  eyebrow: "For tutors and lecturers",
  title: "Spend your time teaching, not on admin",
  text: "NuLekol takes the planning, tracking, marking and chasing off your plate, so every course runs the same organised way, week after week.",
  items: [
    {
      icon: "calendar",
      title: "Plan your whole term",
      text: "Set class times once per classroom. They go straight into your students' phone calendars, and each student gets a study plan that counts down to exam day.",
    },
    {
      icon: "clock",
      title: "Save hours on marking",
      text: "Every answer comes with a first marking and draft feedback already done. You check, correct and approve. Quick quizzes mark themselves.",
    },
    {
      icon: "book",
      title: "Stop retyping your notes",
      text: "Take photos of your handwritten notes or upload a PDF. They are typed up for you as a draft to check and publish.",
    },
    {
      icon: "chart",
      title: "Track every student",
      text: "Marks by topic, mock results, attendance and who has gone quiet, for each student and each classroom, without a spreadsheet.",
    },
    {
      icon: "layers",
      title: "Everything in one place",
      text: "Notes, materials, questions, mocks and notices, organised by course and classroom. No more lost files or scrolling through chat groups.",
    },
    {
      icon: "wallet",
      title: "Get paid on time",
      text: "Instalment schedules, receipts and automatic reminders before each due date, with every payment recorded against the student.",
    },
    {
      icon: "megaphone",
      title: "Fewer messages to answer",
      text: "Post a notice once for the whole class. Students ask the study helper between classes, and it answers from your own course material.",
    },
    {
      icon: "check",
      title: "You stay in charge",
      text: "Nothing reaches a student until you approve it, your course material stays yours, and your feedback still sounds like you.",
    },
  ],
} as const;

/** A tutor's week before and with NuLekol, as a simple comparison. */
export const BEFORE_AFTER = {
  title: "A tutor's week, before and after",
  before: "Before",
  after: "With NuLekol",
  rows: [
    { task: "Marking scripts", before: "Every script marked from scratch, late at night", after: "A first marking is waiting. You check, adjust and release" },
    { task: "Preparing notes", before: "Retyping handwritten notes or sending blurry photos", after: "Snap a photo. A clean typed draft is ready to publish" },
    { task: "Class times", before: "Reposting the schedule in chat groups every week", after: "Set once. Classes appear in each student's calendar" },
    { task: "Attendance", before: "Paper registers or memory", after: "Students who join from the app are marked present" },
    { task: "Fees", before: "Chasing payments one message at a time", after: "Schedules, reminders and receipts sent for you" },
    { task: "Who is falling behind", before: "You find out at the exam", after: "You see who has gone quiet, topic by topic" },
  ],
} as const;
