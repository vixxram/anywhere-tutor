// The public price list (/pricing). Prices set by the owner on 2026-12-24 (families: 2026-12-26); change them
// here only. Amounts are whole Mauritian rupees a month.
// Plans are paid ahead on the plan pages (plans.ts), by the ways the owner has opened there. The copy
// must not promise card payment before it is on, and must say that nobody is charged before agreeing.

import type { Accent, Link2 } from "./audiences";

/** Families, in rupees a month. The second and later children pay half. */
export const FAMILY_PRICE = { first: 500, next: 250 } as const;

const CURRENCY = "Rs";

export const rupees = (amount: number) => `${CURRENCY} ${amount.toLocaleString("en-GB")}`;

export interface Plan {
  name: string;
  /** Rupees a month; 0 is free. */
  price: number;
  /** Rupees a month once the launch offer ends, when it will change. */
  later?: number;
  who: string;
  points: string[];
}

export interface PlanGroup {
  id: string;
  icon: string;
  accent: Accent;
  title: string;
  text: string;
  plans: Plan[];
  note?: string;
  cta: Link2;
}

export const PRICING = {
  nav: "Prices",
  meta: { title: "Prices", description: "Simple monthly prices in rupees for families, tutors and tuition centres in Mauritius." },
  title: "Simple prices, in rupees",
  text: "One monthly price for your children, your classes or your centre. Students never pay NuLekol to join their tutor's course.",
  free: "Free",
  perMonth: "a month",
  later: (amount: string) => `${amount} a month after the launch offer`,
  groups: [
    {
      id: "families",
      icon: "home",
      accent: "sun",
      title: "Families",
      text: "One plan with everything. The second child, and every child after that, is half price.",
      plans: [
        { name: "First child", price: FAMILY_PRICE.first, who: "Full access", points: ["Prof Lakaz every day: Maths, English, French and abacus", "Full-year lessons, Grades 6 to 13", "Printed sheets and activity packs", "10 marked written answers a month", "Access for your partner"] },
        { name: "Each other child", price: FAMILY_PRICE.next, who: "50% off, for the second child and every child after", points: ["The same full access for each child", `Two children: ${rupees(FAMILY_PRICE.first + FAMILY_PRICE.next)} a month`, `Three children: ${rupees(FAMILY_PRICE.first + 2 * FAMILY_PRICE.next)} a month`] },
      ],
      note: "Your child has a tutor on NuLekol? Following their progress is free.",
      cta: { label: "For parents", href: "/parents" },
    },
    {
      id: "tutors",
      icon: "briefcase",
      accent: "brand",
      title: "Tutors",
      text: "Every feature in both plans. The price depends on how many students you teach.",
      plans: [
        { name: "Fewer than 20 students", price: 490, who: "For smaller groups", points: ["Classrooms, notes, homework, quizzes and mocks", "Ready-made syllabus", "Fee tracking and receipts", "50 marked written answers a month"] },
        { name: "20 students or more", price: 999, who: "For a full timetable", points: ["Everything in the smaller plan", "As many classrooms as you need", "100 marked written answers a month"] },
      ],
      note: "Need more marking? 50 more marked answers cost Rs 500.",
      cta: { label: "For tutors", href: "/tutors" },
    },
    {
      id: "centres",
      icon: "school",
      accent: "violet",
      title: "Tuition centres",
      text: "The tutor platform for your whole team, with one view of the centre.",
      plans: [
        { name: "Centre", price: 2990, later: 4990, who: "5 tutors and 300 students", points: ["Every tutor feature", "The centre manager's view", "300 marked written answers a month"] },
        { name: "Each extra tutor", price: 490, later: 790, who: "Adds 1 tutor and 60 students", points: ["40 more marked written answers a month"] },
      ],
      note: "Need more marking? 50 more marked answers cost Rs 500.",
      cta: { label: "For tuition centres", href: "/tuition-centres" },
    },
  ] satisfies PlanGroup[] as PlanGroup[],
  faqTitle: "Questions about prices",
  faq: [
    { q: "Is the first year free for families?", a: "Yes, for families who create their account by 31 January 2027. They get full access free for one year from the day they join, for all their children." },
    { q: "How long does the launch offer for centres last?", a: "Centres that join by 30 June 2027 keep the launch price for 12 months from the day they join." },
    { q: "Can I pay for a year?", a: "Yes. A year costs the price of 10 months." },
    { q: "How do I pay?", a: "On the plan page in your account, for 1, 3, 6 or 12 months at a time. Nothing renews by itself, so you are never charged without agreeing first." },
    { q: "Do students pay NuLekol?", a: "No. When a tutor or centre has a plan, their students join free. Tutors and centres set their own course fees." },
    { q: "What is a marked written answer?", a: "A longer answer that gets a first marking and draft feedback. The tutor, or the parent at home, checks it before the student sees it. Quizzes and Prof Lakaz sheets mark themselves and do not count." },
  ],
};
