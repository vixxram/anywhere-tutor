// Wording for the landing page's showcase rows and the tutors' before-and-after
// table. The audience cards, hero and lesson loop are in audiences.ts; the brand,
// feature list and FAQ stay in brand.ts.

/** Big alternating rows under the hero: what each side of a course gets. */
export const SHOWCASE = [
  {
    id: "teach",
    eyebrow: "For tutors",
    link: { label: "More for tutors", href: "/tutors" },
    title: "Run your whole course in one place",
    text: "Classes, notes, materials and classrooms, organised the way you already teach, so students always know where to look.",
    points: ["Class times and join links in one place", "Notes from a PDF or phone photos, typed up for you to check", "Materials view-only or downloadable, your choice"],
  },
  {
    id: "learn",
    eyebrow: "For students",
    link: { label: "More for students", href: "/students" },
    title: "Students study at their own pace",
    text: "Between classes, students read the notes, practise, sit timed mocks and follow a plan that counts down to exam day.",
    points: ["Practice questions at every level", "Timed mock exams in the real format", "Progress by topic, with marks from their tutor"],
  },
  {
    id: "check",
    eyebrow: "Feedback",
    link: { label: "How marking works", href: "/tutors#what" },
    title: "Faster marking, with the tutor in charge",
    text: "Every answer gets a first marking and draft feedback. The tutor checks, corrects and approves before the student sees a word.",
    points: ["Drafts based only on the course material", "Edit, approve and release from one screen", "Students only see feedback their tutor released"],
  },
] as const;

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
