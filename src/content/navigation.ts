// The signed-in sidebar, per role. Kept as data so wording (and later French)
// changes in one place. `icon` names an icon in components/icons.tsx.

export type NavItem = { href: string; label: string; icon: string; /** Other pages that belong under this item. */ match?: string[] };
export type NavGroup = { title?: string; items: NavItem[] };

// Kept short on purpose: Today says what to do now; everything else sits one tap away
// under Learn or More (home schooling research: fewer options, one clear next step).
export const STUDENT_NAV: NavGroup[] = [
  {
    items: [
      { href: "/student", label: "Today", icon: "home" },
      {
        href: "/student/learn",
        label: "Learn",
        icon: "layers",
        match: ["/student/topics", "/student/questions", "/student/submissions", "/student/homework", "/student/plan", "/student/materials",
          "/school", "/student/cards", "/student/quizzes", "/student/mistakes", "/student/mocks", "/student/notes", "/student/search", "/student/scans", "/student/worksheets", "/student/videos", "/student/speaking", "/student/league", "/student/games", "/saved"],
      },
      { href: "/student/classes", label: "Classes", icon: "video", match: ["/student/book"] },
      { href: "/student/messages", label: "Messages", icon: "chat" },
      { href: "/student/progress", label: "Progress", icon: "chart" },
      { href: "/student/more", label: "More", icon: "menu", match: ["/student/board", "/student/fees", "/student/family"] },
    ],
  },
];

/** The pages behind Learn, shown as tiles on /student/learn. */
export const STUDENT_LEARN: { href: string; label: string; icon: string; blurb: string }[] = [
  { href: "/student/videos", label: "Video lessons", icon: "video", blurb: "Watch, stop and carry on later" },
  { href: "/student/homework", label: "Homework", icon: "clipboard", blurb: "Work your tutor set, with due dates" },
  { href: "/student/plan", label: "Study plan", icon: "target", blurb: "Your weeks until exam day" },
  { href: "/student/cards", label: "Flashcards", icon: "cards", blurb: "Quick review, a few minutes a day" },
  { href: "/student/quizzes", label: "Quizzes", icon: "bolt", blurb: "Short quizzes, marked at once" },
  { href: "/student/speaking", label: "Speaking", icon: "megaphone", blurb: "Record your answer and get a score" },
  { href: "/student/games", label: "Live games", icon: "play", blurb: "Play a quiz with your class" },
  { href: "/student/league", label: "Class league", icon: "star", blurb: "This week's points in your class" },
  { href: "/student/mistakes", label: "My mistakes", icon: "refresh", blurb: "Try again what you got wrong" },
  { href: "/student/mocks", label: "Mock exams", icon: "clock", blurb: "Timed papers in exam conditions" },
  { href: "/student/materials", label: "Materials", icon: "folder", blurb: "Notes and files from your tutor" },
  { href: "/student/worksheets", label: "Worksheets", icon: "file", blurb: "To print or do on paper" },
  { href: "/student/scans", label: "Scanner", icon: "camera", blurb: "Scan your notes or written work" },
  { href: "/student/notes", label: "My notes", icon: "pencil", blurb: "Your own private notes" },
  { href: "/school", label: "School exam practice", icon: "school", blurb: "PSAC, NCE, SC and HSC: lessons, papers and games" },
  { href: "/student/exams", label: "Exam school", icon: "briefcase", blurb: "Practice, mocks and podcasts for ACCA, CFA, PMP and more" },
  { href: "/student/skills", label: "Skills courses", icon: "star", blurb: "Twenty short courses for work, each with a final test" },
  { href: "/saved", label: "Saved lessons", icon: "download", blurb: "Open lessons without internet" },
  { href: "/student/search", label: "Search", icon: "search", blurb: "Find anything in your courses" },
];

/** The pages behind More. */
export const STUDENT_MORE: { href: string; label: string; icon: string; blurb: string }[] = [
  { href: "/student/join", label: "Join a course", icon: "plus", blurb: "Enter the code your tutor gave you" },
  { href: "/student/book", label: "Book a lesson", icon: "calendar", blurb: "Pick a free time with your tutor" },
  { href: "/student/board", label: "Noticeboard", icon: "megaphone", blurb: "Notices and questions for your class" },
  { href: "/student/fees", label: "Fees", icon: "wallet", blurb: "Instalments, payments and receipts" },
  { href: "/student/family", label: "Family", icon: "users", blurb: "Let a parent follow your progress" },
  { href: "/notifications", label: "Reminders", icon: "bell", blurb: "Your reminders, email and WhatsApp settings" },
];

export const PARENT_NAV: NavGroup[] = [
  {
    items: [
      { href: "/parent", label: "Home", icon: "home" },
      { href: "/parent/prof-lakaz", label: "Prof Lakaz", icon: "target" },
      { href: "/parent/school", label: "Home school", icon: "school", match: ["/parent/school"] },
      { href: "/parent/exams", label: "Exam practice", icon: "file" },
      { href: "/parent/today", label: "Plan today", icon: "calendar" },
      { href: "/parent/book", label: "Book a lesson", icon: "clock" },
      { href: "/parent/progress", label: "Progress", icon: "chart" },
      { href: "/parent/messages", label: "Messages", icon: "chat" },
      { href: "/parent/family", label: "My children", icon: "users" },
      { href: "/parent/billing", label: "Plan and payments", icon: "wallet" },
      { href: "/notifications", label: "Reminders", icon: "bell" },
    ],
  },
];

export const TUTOR_NAV: NavGroup[] = [
  { items: [{ href: "/tutor", label: "Today", icon: "home" }] },
  {
    title: "Teach",
    items: [
      { href: "/tutor/topics", label: "Content", icon: "layers" },
      { href: "/tutor/make", label: "Maker", icon: "sparkle", match: ["/tutor/worksheets"] },
      { href: "/tutor/videos", label: "Video lessons", icon: "play" },
      { href: "/tutor/materials", label: "Materials", icon: "folder" },
      { href: "/tutor/homework", label: "Homework", icon: "clipboard" },
      { href: "/tutor/cards", label: "Flashcards", icon: "cards" },
      { href: "/tutor/quizzes", label: "Quizzes", icon: "bolt" },
      { href: "/tutor/speaking", label: "Speaking", icon: "chat" },
      { href: "/tutor/games", label: "Live games", icon: "star" },
      { href: "/tutor/mocks", label: "Mock exams", icon: "clock" },
      { href: "/tutor/classrooms", label: "Classrooms", icon: "video" },
    ],
  },
  {
    title: "Students",
    items: [
      { href: "/tutor/students", label: "Students", icon: "users" },
      { href: "/tutor/messages", label: "Messages", icon: "chat" },
      { href: "/tutor/scans", label: "Scanner", icon: "camera" },
      { href: "/tutor/board", label: "Noticeboard", icon: "megaphone" },
      { href: "/tutor/bookings", label: "Bookings", icon: "calendar", match: ["/tutor/pay"] },
      { href: "/tutor/fees", label: "Fees", icon: "wallet" },
    ],
  },
];

export const OWNER_NAV: NavGroup[] = [
  {
    title: "School",
    items: [
      { href: "/owner", label: "Overview", icon: "chart" },
      { href: "/owner/people", label: "People", icon: "users" },
      { href: "/owner/billing", label: "Plans and payments", icon: "wallet" },
      { href: "/owner/pay", label: "Tutor pay", icon: "briefcase" },
      { href: "/tutor/acca", label: "ACCA marking", icon: "clipboard" },
      { href: "/owner/app", label: "Phone app", icon: "download" },
      { href: "/owner/skills", label: "Skills certificates", icon: "star" },
      { href: "/owner/courses/new", label: "New course", icon: "plus" },
    ],
  },
  {
    title: "Teaching",
    items: [
      { href: "/tutor", label: "Tutor view", icon: "home" },
      ...TUTOR_NAV[1].items,
      ...TUTOR_NAV[2].items,
    ],
  },
];

/** Home schooled children also get the child-safe Ask helper, next to Learn. */
const ASK_ITEM: NavItem = { href: "/student/ask", label: "Ask", icon: "sparkle" };

/** Children with a Prof Lakaz plan get it as their second choice. */
const STEPS_ITEM: NavItem = { href: "/student/prof-lakaz", label: "Prof Lakaz", icon: "target" };

const MARKING_ITEM: NavItem = { href: "/tutor/acca", label: "ACCA marking", icon: "pencil" };

/** Learners who opened the exam school (ACCA and the other professional exams). */
const ACCA_ITEM: NavItem = { href: "/student/exams", label: "Exams", icon: "briefcase" };

/** Learners who are here only for the exam school: nothing about classes or tutors they do not have. */
export const ACCA_NAV: NavGroup[] = [
  {
    items: [
      { href: "/student/exams", label: "Exams", icon: "home" },
      { href: "/student/skills", label: "Skills", icon: "star" },
      { href: "/student/exams/listen", label: "Listen", icon: "play" },
      { href: "/student/exams/mocks", label: "Mock exams", icon: "clock", match: ["/student/exams/written"] },
      { href: "/student/exams/past", label: "Official papers", icon: "file" },
      { href: "/saved", label: "Saved lessons", icon: "download" },
      { href: "/student/more", label: "More", icon: "menu", match: ["/student/family"] },
    ],
  },
];

/** Children who learn only at home get four big, simple choices. */
export const KID_NAV: NavGroup[] = [
  {
    items: [
      { href: "/student", label: "Home", icon: "home" },
      { href: "/student/subjects", label: "My subjects", icon: "book", match: ["/student/topics", "/student/questions", "/student/submissions", "/student/quizzes", "/student/cards"] },
      ASK_ITEM,
      { href: "/student/stars", label: "My stars", icon: "star" },
    ],
  },
];

export function navFor(role: string, { homeSchool = false, kid = false, steps = false, acca = false, marker = false, plan = false, accaOnly = false } = {}): NavGroup[] {
  if (role === "student") {
    // Without home school lessons there is nothing behind My subjects or Ask.
    if (kid) {
      const items = KID_NAV[0].items.filter((i) => homeSchool || (i !== ASK_ITEM && i.href !== "/student/subjects"));
      if (steps) items.splice(1, 0, STEPS_ITEM);
      return [{ items }];
    }
    if (accaOnly) return ACCA_NAV;
    if (!homeSchool && !steps && !acca) return STUDENT_NAV;
    const items = [...STUDENT_NAV[0].items];
    if (homeSchool) items.splice(2, 0, ASK_ITEM);
    if (acca) items.splice(2, 0, ACCA_ITEM);
    if (steps) items.splice(1, 0, STEPS_ITEM);
    return [{ items }];
  }
  if (role === "owner") return OWNER_NAV;
  if (role === "parent") return PARENT_NAV;
  // Tutors on the list of ACCA markers get their queue under Teach.
  const groups = marker ? TUTOR_NAV.map((g) => (g.title === "Teach" ? { ...g, items: [...g.items, MARKING_ITEM] } : g)) : TUTOR_NAV;
  return plan ? [...groups, { title: "Account", items: [{ href: "/tutor/billing", label: "My plan", icon: "wallet" }] }] : groups;
}

export const ROLE_LABEL: Record<string, string> = { student: "Student", tutor: "Tutor", owner: "Owner", parent: "Parent" };

/** Public header links on the landing page (anchors on the page). */
export const PUBLIC_NAV: NavItem[] = [
  { href: "/school", label: "School", icon: "school" },
  { href: "/prof-lakaz", label: "Prof Lakaz", icon: "target" },
  { href: "/acca", label: "ACCA", icon: "briefcase" },
  { href: "/exams", label: "Exams", icon: "target" },
  { href: "/skills", label: "Skills", icon: "star" },
  { href: "/parents", label: "Parents", icon: "home" },
  { href: "/tutors", label: "Tutors", icon: "briefcase" },
  { href: "/students", label: "Students", icon: "pencil" },
  { href: "/tuition-centres", label: "Tuition centres", icon: "school" },
  { href: "/pricing", label: "Prices", icon: "wallet" },
  { href: "/safety", label: "AI safety", icon: "shield" },
];
