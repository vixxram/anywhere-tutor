// The free first year for families (set by the owner on 2026-12-26). A parent who creates
// an account before the closing date gets one year of full access from that day. It is
// worked out from the account's creation date, so do not change `closesAt` to an earlier
// date once families have joined: their free year depends on it.
// Families only: tutor and centre prices are in pricing.ts.

import { TIME_ZONE } from "./brand";
import { FAMILY_PRICE, rupees } from "./pricing";

/**
 * New family accounts. Paused on 2026-12-26: the privacy policy and terms are still drafts
 * and NuLekol is not yet registered with the Data Protection Office. Set `open` to true once
 * both are settled. Families who already have an account, and parents or partners who join
 * with a code, are not affected.
 */
export const FAMILY_SIGNUP = {
  open: false as boolean,
  title: "Family accounts open soon",
  text: "We are finishing our privacy policy and terms before families join. Please come back soon.",
  cta: "See how Prof Lakaz works",
  href: "/prof-lakaz",
} as const;

export const FREE_YEAR = {
  path: "/free-year",
  /** The end of 31 January 2027 in Mauritius (UTC+4). */
  closesAt: "2027-01-31T20:00:00Z",
  meta: {
    title: "One year free for families",
    description: "Create your NuLekol family account by 31 January 2027 and get full access free for one year.",
  },
  pill: "Open until 31 January 2027",
  title: "One year of NuLekol, free for your family",
  text: "Create your parent account by 31 January 2027. Everything for families is open to you, for all your children, free for one year from the day you join.",
  includedTitle: "What your family gets",
  included: [
    { icon: "target", title: "Prof Lakaz, every day", text: "Short sheets in Maths, English, French and abacus, from Pre-primary to Grade 13, starting at your child's real level." },
    { icon: "book", title: "Full-year lessons, Grades 6 to 13", text: "Lesson notes, quizzes, flashcards and written questions in the core subjects." },
    { icon: "file", title: "Sheets to print", text: "Practice sheets and activity packs for days away from the screen." },
    { icon: "chart", title: "Progress you can see", text: "Marks, mistakes and time spent for each child. Your partner can join too." },
  ],
  formTitle: "Claim your free year",
  formText: "Create your parent account. You add your children next.",
  submit: "Start my free year",
  faqTitle: "Good to know",
  faq: [
    { q: "Do I need a card?", a: "No. We do not ask for any payment details when you join." },
    { q: "What happens after the year?", a: `You choose whether to continue. The price is ${rupees(FAMILY_PRICE.first)} a month for the first child and ${rupees(FAMILY_PRICE.next)} a month for each other child. Nothing is charged unless you agree.` },
    { q: "How many children can I add?", a: "All your children. They all share the same free year." },
    { q: "I already have a parent account. Do I get it?", a: "Yes. Your free year runs from the day you created your account." },
  ],
  band: { title: "Families: your first year is free", text: "Sign up by 31 January 2027 for one year of full access.", cta: "Get my free year" },
  closed: { title: "This offer has closed", text: "The free year was for families who joined by 31 January 2027. You can still create a family account.", cta: "See the prices" },
  account: (until: string) => `Your free year: full access for all your children until ${until}.`,
  people: (until: string) => `Free until ${until}`,
} as const;

/** Can a family still join the offer? */
export function freeYearOpen(now: number): boolean {
  return now < Date.parse(FREE_YEAR.closesAt);
}

/** The last day of a parent's free year, or null if they joined too late. `createdAt` is SQLite UTC ("YYYY-MM-DD HH:MM:SS"). */
export function freeYearEnd(createdAt: string): Date | null {
  const joined = new Date(`${createdAt.replace(" ", "T")}Z`);
  if (Number.isNaN(joined.getTime()) || !freeYearOpen(joined.getTime())) return null;
  const end = new Date(joined);
  end.setUTCFullYear(end.getUTCFullYear() + 1);
  return end;
}

export function formatOfferDay(d: Date): string {
  return d.toLocaleDateString("en-GB", { timeZone: TIME_ZONE, day: "numeric", month: "long", year: "numeric" });
}
