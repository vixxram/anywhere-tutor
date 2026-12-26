// Wording for the family view (parents) and private messages. Kept as data so a
// French version can follow. No mention of automated marking here (owner's rule).

import { BRAND } from "./brand";

export const FAMILY_TEXT = {
  studentIntro:
    "A parent or guardian can follow your progress with their own account. They see your homework, your marks once your tutor has released them, your class attendance, your study days and your fees. They cannot see your answers, your private notes or the noticeboard, and they cannot change anything.",
  studentHowTo: `Give them your family code. They sign up on ${BRAND.name} with it in the code box, or add it under “My children” if they already have an account.`,
  noCode: "You don't have a family code yet.",
  makeCode: "Create my family code",
  newCode: "Make a new code",
  newCodeHelp: "A new code stops the old one working. Parents already linked stay linked until you remove them.",
  noParents: "No parent is linked to your account.",
  removeParent: "Remove",
  parentIntro: "Follow each child's week: what is due, what is done, their marks once the tutor has released them, and their classes.",
  addChild: "Add a child",
  addChildHelp: "Ask your child for the family code shown under More › Family in their account. If your partner runs a home school here, you can enter their partner code instead.",
  badCode: "That code is not right. Ask your child to check their family code under More › Family, or ask your partner for a new partner code.",
  noChildren: "Your child has a tutor on NuLekol? Enter their family code to follow them.",
  homeSchoolStart: "Full-year lessons for Grades 6 to 13. Add your child, pick their subjects and start.",
  removeChild: "Stop following",
  weeklySummaryNote: "Every Monday you get a short summary of each child's week in your reminders (and by email or WhatsApp if you turn them on).",
};

/** Two parents running one home school. */
export const PARTNER_TEXT = {
  title: "Your partner",
  intro:
    "Share your home school with your spouse or partner. With their own parent account they see every child's lessons and progress, add subjects, learn together with younger children and check written answers, just like you.",
  makeCode: "Create a partner code",
  newCode: "Make a new code",
  codeHelp: (code: string) =>
    `Give your partner the code ${code}. They sign up on NuLekol with it in the code box, or enter it under “My children” if they already have a parent account. The code works once.`,
  noPartner: "No partner yet.",
  remove: "Remove",
  sharedWith: (owner: string) => `You share this home school with ${owner}. Your partner added you, and can remove you.`,
  joinedNote: "Joined",
  errors: {
    own_school: "You already run a home school of your own, so you cannot join another one with this account.",
    already: "You already share a home school.",
  } as Record<string, string>,
};

export const MESSAGES_TEXT = {
  studentIntro: "Write to your tutor privately. Your tutor, and any parent linked to your account, can read this conversation.",
  parentIntro: "Write to your child's tutor. Your child can read this conversation too.",
  tutorIntro: "Private conversations with each learner. The learner and any parent linked to their account can read them.",
  empty: "No messages yet. Say hello or ask a question.",
  tutorEmpty: "No conversations yet. Open one from a learner below.",
  placeholder: "Write a message…",
  send: "Send",
};

export const FAMILY_MESSAGES = {
  parentLinked: (parent: string) => ({
    title: `${parent} can now follow your progress`,
    body: "A parent was linked to your account with your family code. If you did not expect this, remove them under More › Family.",
  }),
  partnerJoined: (partner: string) => ({
    title: `${partner} joined your home school`,
    body: "They can now see your children's lessons and progress and check their answers. You can remove them under Home school.",
  }),
  newMessage: (from: string, course: string) => ({ title: `New message from ${from}`, body: `${from} wrote to you about ${course}.` }),
  weeklySummary: (child: string, w: { studyDays: number; homeworkSet: number; homeworkDone: number; marksReleased: number; classesMarked: number; classesAttended: number }) => {
    const parts = [
      `studied on ${w.studyDays} ${w.studyDays === 1 ? "day" : "days"}`,
      w.homeworkSet ? `did ${w.homeworkDone} of ${w.homeworkSet} homework` : null,
      w.classesMarked ? `attended ${w.classesAttended} of ${w.classesMarked} classes` : null,
      w.marksReleased ? `got ${w.marksReleased} new ${w.marksReleased === 1 ? "mark" : "marks"} from the tutor` : null,
    ].filter(Boolean);
    return { title: `${child}'s week`, body: `Last week ${child} ${parts.join(", ")}.` };
  },
};
