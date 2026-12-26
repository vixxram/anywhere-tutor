// Wording of reminders and alerts (in the app, by email and on WhatsApp).
// Kept as data so a French version can follow.

import { BRAND } from "./brand";

export const MESSAGES = {
  classSoon: (room: string, when: string) => ({ title: `Class reminder: ${room}`, body: `Your live class starts ${when}. Open ${BRAND.name} to join.` }),
  feedbackReleased: (prompt: string) => ({ title: "Your tutor has sent feedback", body: `Feedback on your answer to “${prompt}” is ready.` }),
  newMaterial: (title: string) => ({ title: "New material shared", body: `Your tutor shared “${title}”.` }),
  newNotes: (topic: string) => ({ title: "New notes published", body: `“${topic}” is ready to study.` }),
  newQuiz: (title: string) => ({ title: "New quiz", body: `Try the quiz “${title}”. It takes a few minutes and you see your score at once.` }),
  feeDueSoon: (amount: string, due: string, course: string) => ({ title: `Instalment due ${due}`, body: `${amount} for ${course} is due on ${due}.` }),
  feeOverdue: (amount: string, due: string, course: string) => ({ title: "Instalment overdue", body: `${amount} for ${course} was due on ${due} and is still unpaid.` }),
  paymentReceived: (amount: string, receipt: string) => ({ title: "Payment received, thank you", body: `We received ${amount}. Your receipt number is ${receipt}.` }),
  boardQuestion: (name: string, course: string) => ({ title: `New question from ${name}`, body: `${name} asked a question on the ${course} noticeboard.` }),
  boardReply: (name: string) => ({ title: `${name} replied to your question`, body: "Open the noticeboard to read the reply." }),
  boardNotice: (course: string) => ({ title: `New notice for ${course}`, body: "Your tutor posted a notice on the noticeboard." }),
  passwordReset: (hours: number) => ({ title: `Choose a new ${BRAND.name} password`, body: `Use the link below to choose a new password. It works once, for ${hours} hours. If you did not ask for this, ignore this email: your password stays the same.` }),
  resetRequested: (name: string) => ({ title: `${name} forgot their password`, body: "Open People to make a one-time link and send it to them." }),
  emailFooter: `You get this because you are a learner, parent or tutor on ${BRAND.name}. Change your reminder settings under “Reminders” in the app.`,
} as const;
