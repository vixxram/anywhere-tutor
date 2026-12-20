// The platform's name and public wording. Kept as data so the brand, and later a
// French version, change in one place. Course-specific wording lives in
// course-types.ts, never here.

export const BRAND = {
  name: "NuLekol",
  domain: "nulekol.com",
  meaning: "“Nu lekol” means “our school” in Mauritian Creole.",
  tagline: "Your tutor's school, online",
  headline: "One online school for parents, tutors and students.",
  description:
    "NuLekol is the online school for tutors, students and parents. Tutors run their courses here, students learn from notes, practice and mock exams, and parents follow along or teach at home.",
  metaDescription:
    "NuLekol, our school online: tutors run their courses, students learn from notes, practice and mock exams with tutor-checked feedback, and parents follow every step or teach at home, Grades 6 to 13.",
} as const;

/** The Mauritian flag (red, blue, yellow, green, top to bottom), for the flag line on the public site. */
export const MAURITIUS_FLAG = {
  colours: ["#EA2839", "#1A206D", "#FFD500", "#00A551"],
  line: "Proudly made in Mauritius",
  label: "Flag of Mauritius",
} as const;

/** Short reassurance points under the hero. */
export const HIGHLIGHTS = ["Feedback checked by your tutor", "Works on any phone", "Made in Mauritius"] as const;

/** The platform's main features, for the landing page. `icon` names an icon in components/icons.tsx. */
export const FEATURES = [
  { icon: "video", title: "Live classes", text: "Join the live class in one tap, and add every class to your own phone calendar with its reminder." },
  { icon: "book", title: "Notes that are easy to build", text: "Tutors upload a PDF or simply take photos of their notes or syllabus. They are typed up as a draft to check and publish." },
  { icon: "file", title: "Materials, your way", text: "Share handouts, slides and audio as view-only online or downloadable, with the whole course or one classroom." },
  { icon: "pencil", title: "Practice and mock exams", text: "Interactive questions at every level and timed mock papers in the real exam format." },
  { icon: "check", title: "Feedback your tutor approves", text: "Every answer gets a first marking, then the tutor checks and corrects it. Nothing reaches a student unchecked." },
  { icon: "chat", title: "A study helper, any time", text: "Students ask questions between classes and get answers from their tutor's own course material." },
  { icon: "users", title: "Classrooms and groups", text: "Split a course into groups, each with its own schedule, live class link and join code." },
  { icon: "chart", title: "Progress and dashboards", text: "Students see their marks by topic. Tutors and centre managers see activity, results and who has gone quiet." },
  { icon: "camera", title: "Scanner", text: "Scan handwritten notes or written work with a phone camera: clean pages, one PDF, shared with the tutor when you choose." },
  { icon: "cards", title: "Flashcards and streaks", text: "Flashcards that come back just before you forget, a daily streak, a weekly goal and a list of mistakes to retry." },
  { icon: "users", title: "Parents in the loop", text: "Parents follow homework, released marks, attendance and fees, read-only, and write to the tutor in one place." },
  { icon: "home", title: "Home school programme", text: "A full year of lessons for Grades 6 to 13 in every core subject, with a bright, simple view made for children." },
] as const;

export const FAQ = [
  { q: "How do I join a course?", a: "Your tutor gives you a course or classroom code. Sign up, type the code, and the course appears straight away." },
  { q: "Who checks my answers?", a: "Your tutor. Every piece of feedback is checked and approved by your tutor before you see it." },
  { q: "Can I use it on my phone?", a: "Yes. NuLekol works in any modern browser on phones, tablets and computers. You can also add it to your home screen from the browser, so it opens like an app, with nothing to download from an app store." },
  { q: "Can I download the course notes?", a: "Your tutor decides. Some materials are view-only online, others can be downloaded." },
  { q: "I am a parent. What can I do on NuLekol?", a: "Follow your child's tutoring with the family code they share with you, or start a home school and teach your children with a ready-made programme for Grades 6 to 13." },
  { q: "I am a tutor. How do I start?", a: "Ask the NuLekol team for a tutor invite code, sign up with it, and we set up your course with you." },
  { q: "We run a tuition centre. Does it work for several tutors?", a: "Yes. A centre manager runs several courses, each with its own tutor and join code, with one overview of tutors, classrooms and learners who have gone quiet." },
] as const;

/** Times for classes and reminders are entered and shown in this zone. */
export const TIME_ZONE = "Indian/Mauritius";
