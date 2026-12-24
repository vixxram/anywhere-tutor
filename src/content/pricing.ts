// The public price list (/pricing). Prices set by the owner on 2026-12-24; change them
// here only. Amounts are whole Mauritian rupees a month.
// Plans are not billed or limited by the platform yet, so the copy must not promise
// online payment, and must say that nobody is charged before agreeing.

import type { Accent, Link2 } from "./audiences";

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
  text: "One price a month for your family, your classes or your centre. Students never pay NuLekol to join their tutor's course.",
  currency: "Rs",
  free: "Free",
  perMonth: "a month",
  later: (amount: string) => `${amount} a month after the launch offer`,
  groups: [
    {
      id: "families",
      icon: "home",
      accent: "sun",
      title: "Families",
      text: "One price for the whole family, up to 4 children.",
      plans: [
        { name: "Prof Lakaz, one subject", price: 0, who: "To try daily practice", points: ["One subject for each child", "Pre-primary to Grade 13"] },
        { name: "Prof Lakaz", price: 99, later: 149, who: "For daily practice", points: ["Maths, English and French", "A level check and a personal plan", "Printed sheets and activity packs"] },
        { name: "Family", price: 199, later: 349, who: "For learning at home", points: ["Everything in Prof Lakaz", "Full-year lessons, Grades 6 to 13", "10 marked written answers a month", "Access for your partner"] },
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
    { q: "How long does the launch offer last?", a: "Families and centres that join by 30 June 2027 keep the launch price for 12 months from the day they join." },
    { q: "Can I pay for a year?", a: "Yes. A year costs the price of 10 months." },
    { q: "How do I pay?", a: "The NuLekol team agrees the plan and the payment with you before it starts. You are never charged without agreeing first." },
    { q: "Do students pay NuLekol?", a: "No. When a tutor or centre has a plan, their students join free. Tutors and centres set their own course fees." },
    { q: "What is a marked written answer?", a: "A longer answer that gets a first marking and draft feedback. The tutor, or the parent at home, checks it before the student sees it. Quizzes and Prof Lakaz sheets mark themselves and do not count." },
  ],
};
