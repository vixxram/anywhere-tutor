// Paying for a NuLekol plan: how the price is worked out, and the words of the plan pages.
// The monthly prices themselves are in pricing.ts.

import { FAMILY_PRICE, PRICING, rupees } from "./pricing";

export type PlanId = "family" | "tutor" | "centre";
export const PLAN_IDS: PlanId[] = ["family", "tutor", "centre"];
export const isPlan = (v: unknown): v is PlanId => PLAN_IDS.includes(v as PlanId);

const price = (group: string, i: number) => PRICING.groups.find((g) => g.id === group)!.plans[i].price;
/** Tutors and students that the centre plan includes; each extra tutor adds the second price. */
export const CENTRE_TUTORS = 5;
export const TUTOR_LIMIT = 20;

/** How many months can be paid at once, and how many of them are charged. A year costs 10 months. */
export const TERMS: { months: number; charged: number }[] = [{ months: 1, charged: 1 }, { months: 3, charged: 3 }, { months: 6, charged: 6 }, { months: 12, charged: 10 }];

/** Rupees a month. `units` is children for a family, students for a tutor, and tutors for a centre. */
export function monthly(plan: PlanId, units: number): number {
  if (plan === "family") return FAMILY_PRICE.first + Math.max(0, units - 1) * FAMILY_PRICE.next;
  if (plan === "tutor") return price("tutors", units < TUTOR_LIMIT ? 0 : 1);
  return price("centres", 0) + Math.max(0, units - CENTRE_TUTORS) * price("centres", 1);
}

export const amountFor = (plan: PlanId, units: number, months: number) => monthly(plan, units) * (TERMS.find((t) => t.months === months)?.charged ?? months);

/** After a plan ends, everything stays open this many days. */
export const GRACE_DAYS = 14;
/** Days before the end when we remind, if there is a way to pay. */
export const REMIND_DAYS = [14, 3];

const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export const PLAN_TEXT = {
  title: "Plan and payments",
  nav: "My plan",
  name: { family: "Family plan", tutor: "Tutor plan", centre: "Centre plan" } as Record<PlanId, string>,
  units: { family: (n: number) => count(n, "child", "children"), tutor: (n: number) => (n < TUTOR_LIMIT ? `fewer than ${TUTOR_LIMIT} students` : `${TUTOR_LIMIT} students or more`), centre: (n: number) => count(n, "tutor", "tutors") } as Record<PlanId, (n: number) => string>,
  perMonth: (n: number) => `${rupees(n)} a month`,
  until: (day: string) => `Open until ${day}`,
  free: "This is your free year. You do not need to pay now.",
  paid: "Paid. Thank you.",
  onSite: "You can see your plan here. To change it, sign in on the NuLekol website.",
  soon: (days: number) => (days === 0 ? "Your plan ends today." : `Your plan ends in ${count(days, "day", "days")}.`),
  ended: (day: string) => `Your plan ended on ${day}.`,
  none: "You have no plan yet.",
  freeUntil: "Free until",
  paidUntil: "Paid until",
  noPlan: "No plan",
  graceNote: `Everything stays open for ${GRACE_DAYS} days after a plan ends.`,
  locked: "Your plan has ended. Renew it to open Prof Lakaz and the home school again. Your children's work and results are all kept.",
  lockedChild: { title: "Your lessons are resting", text: "Ask a parent to open their NuLekol page. All your work is kept." },
  renew: "Pay for your plan",
  early: "Pay early if you like. The new months start when the free or paid time ends, so you lose nothing.",
  months: (n: number) => count(n, "month", "months"),
  yearNote: "12 months for the price of 10",
  covers: (from: string, until: string) => `Covers ${from} to ${until}`,
  howMany: { family: "Children", tutor: "Students", centre: "Tutors in your centre" } as Record<PlanId, string>,
  familyCount: (n: number) => `Your plan is for ${count(n, "child", "children")}. A child you add later is included until this plan ends.`,
  tutorCount: (n: number) => `You teach ${count(n, "student", "students")} on NuLekol now.`,
  which: "Which plan?",
  howLong: "How many months?",
  how: "How would you like to pay?",
  card: "Card or mobile wallet",
  cardText: "You pay on the secure page of our payment partner. We never see your card details.",
  transfer: "MCB Juice or bank transfer",
  transferText: "Send the amount from your phone or bank, then tell us. We check it and send a receipt.",
  go: "Continue",
  opening: "Opening...",
  noAuto: "You pay once for the months you choose. Nothing renews by itself.",
  notYet: "You cannot pay here yet, and there is nothing to pay now. We will tell you well before that changes.",
  pay: "Send this payment",
  steps: ["Open MCB Juice or your bank app.", "Send the exact amount to the account below.", "Write the reference in the message or description, so that we can find it.", "Come back here and press the button."],
  amount: "Amount",
  reference: "Reference",
  copy: "Copy",
  copied: "Copied",
  note: "Your bank's transaction number (optional)",
  iPaid: "I have sent the payment",
  cancel: "Cancel this payment",
  waiting: "Thank you. We are checking your payment and will tell you here. This is often done within one working day.",
  history: "Payments",
  status: { started: "Not paid yet", sent: "Being checked", paid: "Paid", failed: "Not found", cancelled: "Cancelled" } as Record<string, string>,
  method: { card: "Card or mobile wallet", transfer: "MCB Juice or bank transfer", gift: "Free months from NuLekol" } as Record<string, string>,
  receipt: "Receipt",
  result: {
    paid: { text: "Payment received, thank you. Your receipt is below.", cls: "bg-emerald-50 text-emerald-800" },
    failed: { text: "The payment did not go through and nothing was charged. You can try again.", cls: "bg-red-50 text-red-800" },
    pending: { text: "Your payment is being confirmed. This page will show it as paid within a few minutes.", cls: "bg-amber-50 text-amber-800" },
  } as Record<string, { text: string; cls: string }>,
  tutorNote: "Your students never pay NuLekol. This plan is yours.",
} as const;

export const OWNER_PLANS = {
  title: "Plans and payments",
  lead: "What families, tutors and centres pay NuLekol. Course fees that students pay their tutor are on the Fees page.",
  check: "Payments to check",
  checkNone: "No payments to check.",
  checkHelp: "Look for the reference and the amount in your Juice or bank app. Confirm only when the money is there.",
  confirm: "The money is here",
  confirmAsk: "Confirm that you received this payment? A receipt goes out at once.",
  notFound: "Not found",
  notFoundAsk: "Tell them that the payment was not found?",
  paidWith: (note: string) => `Their transaction number: ${note}`,
  month: "This month",
  year: "This year",
  active: "Paid plans running",
  accounts: "Accounts",
  accountsNone: "No families or tutors yet.",
  give: "Give free months",
  giveHelp: "Free months start when the current time ends. Nobody is charged.",
  giveDone: "Free months added.",
  recent: "Payments received",
  settings: "How people pay you",
  settingsHelp: "People see a way to pay only when it is filled in here. Leave a box empty to hide it.",
  juice: "MCB Juice: mobile number",
  juiceName: "MCB Juice: name on the account",
  bank: "Bank",
  account: "Account number",
  accountName: "Account name",
  peachOn: "Card payments are on.",
  peachOff: "Card payments are off. They need a Peach Payments merchant account, and its keys in the hosting settings.",
  lock: "Close Prof Lakaz and the home school when a family's plan has ended",
  lockHelp: `Off: nobody is ever shut out. On: families keep ${GRACE_DAYS} more days, then they see the payment page. Work and results are kept. This never closes a tutor's course.`,
  tutors: "Tutors and centres pay for a plan too",
  tutorsHelp: "When this is on, tutors see My plan in their menu. Give free months to people who work for you.",
  save: "Save",
  saved: "Saved.",
  csv: "Download payments",
} as const;
