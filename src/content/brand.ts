// The platform's name and public wording. Kept as data so the brand, and later a
// French version, change in one place. Course-specific wording lives in
// course-types.ts, never here.

export const BRAND = {
  name: "NuLekol",
  domain: "nulekol.com",
  meaning: "“Nu lekol” means “our school” in Mauritian Creole.",
  tagline: "Your tutor's school, online",
  headline: "Learn with your tutor, anywhere, any time.",
  description:
    "NuLekol is the online school for tutors and their students. Tutors run their courses here: live classes, notes, practice, mock exams and feedback, all in one place.",
  metaDescription:
    "NuLekol, our school online: tutors run their courses, and students learn from notes, practice questions, mock exams and tutor-checked feedback.",
} as const;

/** Short reassurance points under the hero. */
export const HIGHLIGHTS = ["Feedback checked by your tutor", "Works on any phone", "Made in Mauritius"] as const;

/** The platform's main features, for the landing page. `icon` names an icon in components/icons.tsx. */
export const FEATURES = [
  { icon: "video", title: "Live classes and recordings", text: "Join the live class in one tap, then watch the recording and read the transcript when you revise." },
  { icon: "book", title: "Notes that are easy to build", text: "Tutors upload a PDF or simply take photos of their notes or syllabus. They are typed up as a draft to check and publish." },
  { icon: "file", title: "Materials, your way", text: "Share handouts, slides and audio as view-only online or downloadable, with the whole course or one classroom." },
  { icon: "pencil", title: "Practice and mock exams", text: "Interactive questions at every level and timed mock papers in the real exam format." },
  { icon: "check", title: "Feedback your tutor approves", text: "Every answer gets a first marking, then the tutor checks and corrects it. Nothing reaches a student unchecked." },
  { icon: "chat", title: "A study helper, any time", text: "Students ask questions between classes and get answers from their tutor's own course material." },
  { icon: "users", title: "Classrooms and groups", text: "Split a course into groups, each with its own schedule, live class link and join code." },
  { icon: "chart", title: "Progress and dashboards", text: "Students see their marks by topic. Tutors and owners see activity, results and who has gone quiet." },
] as const;

/** How a course runs on the platform, in order. Shown on the landing page. */
export const HOW_IT_WORKS = [
  { title: "Tutors teach", text: "Run live classes, share notes, recordings and materials, and set practice questions and mock exams." },
  { title: "Students learn at their own pace", text: "Read the notes, answer questions, sit mocks and ask the study helper between classes." },
  { title: "Marking is drafted for you", text: "Each answer gets a first marking and draft feedback, based only on the course material." },
  { title: "The tutor validates", text: "The tutor checks, corrects and approves. Students only see feedback their tutor released." },
] as const;

export const AUDIENCES = {
  students: {
    title: "For students",
    text: "Join your course with the code your tutor gives you. Study the notes, practise, and follow your progress and fees in one place.",
    cta: "Join your course",
  },
  tutors: {
    title: "For tutors and lecturers",
    text: "Bring your course to NuLekol: your notes, your questions, your marking, with the first draft done for you. Ask us for a tutor invite code to get started.",
    cta: "Create a tutor account",
  },
} as const;

export const FAQ = [
  { q: "How do I join a course?", a: "Your tutor gives you a course or classroom code. Sign up, type the code, and the course appears straight away." },
  { q: "Who checks my answers?", a: "Your tutor. Every piece of feedback is checked and approved by your tutor before you see it." },
  { q: "Can I use it on my phone?", a: "Yes. NuLekol works in any modern browser on phones, tablets and computers. You can also add it to your home screen from the browser, so it opens like an app, with nothing to download from an app store." },
  { q: "Can I download the course notes?", a: "Your tutor decides. Some materials are view-only online, others can be downloaded." },
  { q: "I am a tutor. How do I start?", a: "Ask the NuLekol team for a tutor invite code, sign up with it, and we set up your course with you." },
] as const;

/** Times for classes and reminders are entered and shown in this zone. */
export const TIME_ZONE = "Indian/Mauritius";
