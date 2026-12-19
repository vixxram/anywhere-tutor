// The signed-in sidebar, per role. Kept as data so wording (and later French)
// changes in one place. `icon` names an icon in components/icons.tsx.

export type NavItem = { href: string; label: string; icon: string };
export type NavGroup = { title?: string; items: NavItem[] };

export const STUDENT_NAV: NavGroup[] = [
  {
    items: [
      { href: "/student", label: "Home", icon: "home" },
      { href: "/student/search", label: "Search", icon: "search" },
    ],
  },
  {
    title: "Learn",
    items: [
      { href: "/student/homework", label: "Homework", icon: "clipboard" },
      { href: "/student/plan", label: "Study plan", icon: "target" },
      { href: "/student/classes", label: "Classes", icon: "video" },
      { href: "/student/materials", label: "Materials", icon: "folder" },
      { href: "/student/scans", label: "Scanner", icon: "camera" },
      { href: "/student/cards", label: "Flashcards", icon: "cards" },
      { href: "/student/quizzes", label: "Quizzes", icon: "bolt" },
      { href: "/student/mistakes", label: "My mistakes", icon: "refresh" },
      { href: "/student/mocks", label: "Mock exams", icon: "clock" },
    ],
  },
  {
    title: "My course",
    items: [
      { href: "/student/progress", label: "Progress", icon: "chart" },
      { href: "/student/notes", label: "My notes", icon: "pencil" },
      { href: "/student/board", label: "Noticeboard", icon: "megaphone" },
      { href: "/student/fees", label: "Fees", icon: "wallet" },
    ],
  },
];

export const TUTOR_NAV: NavGroup[] = [
  { items: [{ href: "/tutor", label: "Today", icon: "home" }] },
  {
    title: "Teach",
    items: [
      { href: "/tutor/topics", label: "Content", icon: "layers" },
      { href: "/tutor/materials", label: "Materials", icon: "folder" },
      { href: "/tutor/homework", label: "Homework", icon: "clipboard" },
      { href: "/tutor/cards", label: "Flashcards", icon: "cards" },
      { href: "/tutor/quizzes", label: "Quizzes", icon: "bolt" },
      { href: "/tutor/mocks", label: "Mock exams", icon: "clock" },
      { href: "/tutor/classrooms", label: "Classrooms", icon: "video" },
    ],
  },
  {
    title: "Students",
    items: [
      { href: "/tutor/students", label: "Students", icon: "users" },
      { href: "/tutor/scans", label: "Scanner", icon: "camera" },
      { href: "/tutor/board", label: "Noticeboard", icon: "megaphone" },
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

export function navFor(role: string): NavGroup[] {
  if (role === "student") return STUDENT_NAV;
  if (role === "owner") return OWNER_NAV;
  return TUTOR_NAV;
}

export const ROLE_LABEL: Record<string, string> = { student: "Student", tutor: "Tutor", owner: "Owner" };

/** Public header links on the landing page (anchors on the page). */
export const PUBLIC_NAV: NavItem[] = [
  { href: "/#features", label: "Features", icon: "layers" },
  { href: "/#how", label: "How it works", icon: "target" },
  { href: "/#tutors", label: "For tutors", icon: "briefcase" },
  { href: "/#faq", label: "Questions", icon: "chat" },
];
