// The platform's name and public wording. Kept as data so the brand, and later a
// French version, change in one place. Course-specific wording lives in
// course-types.ts, never here.

export const BRAND = {
  name: "NuLekol",
  /** The company behind the platform, shown only in the public footer (the owner does not want it at the top). */
  productOf: "A product of NextReady Global",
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

/** Short reassurance points beside the sign-up and sign-in forms. */
export const HIGHLIGHTS = ["Feedback checked by your tutor", "Works on any phone", "Made in Mauritius"] as const;

/**
 * How the public reaches the team. Leave a value null until the address or number really
 * works: null hides it everywhere. `whatsapp` is digits only with the country code.
 */
export const CONTACT: { email: string | null; whatsapp: string | null } = { email: null, whatsapp: null };

export const NOT_FOUND = {
  title: "We can't find that page",
  text: "The link may be old or mistyped.",
  cta: "Go to the home page",
} as const;

export const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61598154654729" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/nulekol" },
] as const;

export const FAQ = [
  { q: "How do I join a course?", a: "Your tutor gives you a course or classroom code. Sign up, type the code, and the course appears straight away." },
  { q: "Who checks my answers?", a: "Your tutor. Every piece of feedback is checked and approved by your tutor before you see it." },
  { q: "Can I use it on my phone?", a: "Yes. NuLekol works in any modern browser on phones, tablets and computers. You can also add it to your home screen from the browser, so it opens like an app, with nothing to download from an app store." },
  { q: "I am a parent. What can I do on NuLekol?", a: "Follow your child's tutoring with the family code they share with you, or start a home school and teach your children with a ready-made programme for Grades 6 to 13." },
  { q: "I am a tutor. How do I start?", a: "Ask the NuLekol team for a tutor invite code, sign up with it, and we set up your course with you." },
  { q: "We run a tuition centre. Does it work for several tutors?", a: "Yes. A centre manager runs several courses, each with its own tutor and join code, with one overview of tutors, classrooms and learners who have gone quiet." },
] as const;

/** Times for classes and reminders are entered and shown in this zone. */
export const TIME_ZONE = "Indian/Mauritius";
