// The tutors' before-and-after table. The home page's wording is in audiences.ts; the
// brand and FAQ are in brand.ts.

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
    { task: "Fees", before: "Chasing payments one message at a time", after: "Schedules, reminders and receipts made for you, in the app" },
    { task: "Who is falling behind", before: "You find out at the exam", after: "You see who has gone quiet, topic by topic" },
  ],
} as const;
