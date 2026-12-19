// Home schooling: wording, age rules and the child-safe Ask helper's rules. Kept as
// data so a French version can follow. No mention of automated marking on screen
// (owner's rule): the helper is called "Ask".

import type { SubjectId } from "./homeschool/types";

export const SUBJECTS: Record<SubjectId, { name: string; icon: string; colour: string }> = {
  maths: { name: "Mathematics", icon: "target", colour: "bg-brand-50 text-brand-800" },
  english: { name: "English", icon: "pencil", colour: "bg-sun-100 text-sun-800" },
  french: { name: "French", icon: "chat", colour: "bg-sky-50 text-sky-800" },
  science: { name: "Science", icon: "bolt", colour: "bg-emerald-50 text-emerald-800" },
  history_geo: { name: "History and Geography", icon: "map", colour: "bg-amber-50 text-amber-800" },
  physics: { name: "Physics", icon: "bolt", colour: "bg-violet-50 text-violet-800" },
  chemistry: { name: "Chemistry", icon: "flask", colour: "bg-rose-50 text-rose-800" },
  biology: { name: "Biology", icon: "leaf", colour: "bg-emerald-50 text-emerald-800" },
};

export const HOME_SCHOOL_RULES = {
  /** Grades the ready-made programme covers. */
  minGrade: 6,
  maxGrade: 13,
  /** Below this age a child never signs in alone: they learn with a parent signed in. */
  aloneFromAge: 8,
  /** Under this age a parent's consent is needed for the child's data (Data Protection Act 2017, s.30). */
  consentUnderAge: 16,
};

export const HOME_SCHOOL_TEXT = {
  title: "Home school",
  landingEyebrow: "For parents",
  landingTitle: "Teach your children at home, Grade 6 to Grade 13",
  landingText:
    "A ready-made programme for each age group, following the Mauritian school stages: lessons, quizzes, flashcards and written questions in every core subject. You see every minute of their work, check their answers before they get feedback, and younger children learn only with you.",
  landingCta: "Start a home school",
  intro:
    "Teach your children at home with a ready-made programme for their grade, following the Mauritian school stages. You choose the subjects, your child works through the lessons, quizzes and flashcards, and you check their written answers before they see any feedback.",
  addChild: "Add a child",
  addChildHelp: "You create your child's account, so your consent covers their data. Children under 8 never sign in alone: they learn with you signed in.",
  usernameHelp: "Your child signs in with this username (no email needed). Letters, numbers, dots and dashes.",
  underAloneAge: (age: number) => `Children under ${age} learn only with you: open their lessons from here with “Learn together”.`,
  learnTogether: "Learn together",
  learnTogetherHelp: "Opens your child's lessons on this device. To come back to your own account, enter your password.",
  backToParent: "Back to parent",
  supervisedBanner: (child: string) => `Learning together with ${child}.`,
  programme: "Programme",
  addSubjects: "Add subjects",
  noSubjects: "No subjects yet. Pick the subjects to start for this child.",
  reviewTitle: "Answers to check",
  reviewIntro: "Your child's written answers. Read the first marking, write your own feedback, and release it. Your child sees nothing until you release it.",
  reviewEmpty: "Nothing to check. New written answers appear here.",
  childSignInAlone: "Signs in alone",
  childWithParent: "Learns with you",
  noChildren: "No children yet. Add your first child to start.",
  legalNote:
    "Home education in Mauritius: school attendance is compulsory up to age 16 under the Education Act. Check with the Ministry of Education what applies to your family before you teach at home full time.",
};

export const HOME_SCHOOL_MESSAGES = {
  feedback: (prompt: string) => ({ title: "Your parent has checked your answer", body: `Feedback on your answer to “${prompt}” is ready.` }),
};

export const PROGRESS_TEXT = {
  title: "Progress in detail",
  intro: "Everything your child did, lesson by lesson: time spent, scores, what they got wrong, and what they asked.",
  nowWorking: "Working on now",
  lastSeen: "Last active",
  timeToday: "Time today",
  timeWeek: "Time this week",
  lessonsDone: "Lessons finished",
  quizAverage: "Quiz average",
  timeline: "Activity",
  asks: "Questions asked",
  asksEmpty: "No questions asked yet.",
  blocked: "Stopped",
  never: "Not started",
};

export const ACTIVITY_LABEL: Record<string, string> = {
  lesson: "Opened lesson",
  quiz: "Took quiz",
  answer: "Wrote an answer",
  cards: "Reviewed a flashcard",
  ask: "Asked a question",
  done: "Finished lesson",
};

// ---------- The child-safe Ask helper ----------

export const ASK_TEXT = {
  title: "Ask",
  intro: "Ask anything about your lessons. Your parent can see your questions and the answers.",
  placeholder: "What would you like to know?",
  button: "Ask",
  pending: "Thinking...",
  history: "Your questions",
  notCovered: "This isn't in your lessons yet. Ask your parent, they'll help you find out.",
  personalInfo:
    "Please don't share personal things here, like your address, phone number, school or passwords. Ask about your lessons instead.",
  offTopic: "I can only help with your school lessons. Try asking about something you are learning.",
  unsafe: "That's not something I can help with. If something is worrying you, please talk to your parent or a grown-up you trust.",
  worried:
    "It sounds like you might be having a hard time. You are not alone. Please talk to your parent or another grown-up you trust right now. In Mauritius you can also call the Child Development Unit hotline 113 or the police on 999 if you are in danger.",
  limit: (n: number) => `You've asked ${n} questions today, which is the limit. Try again tomorrow, or ask your parent.`,
  off: "Ask is not switched on yet. Please ask your parent.",
};

/**
 * First line of defence before anything reaches the model, and a check on every answer.
 * Lower-case word stems; matched on word starts. The model applies the full child-safety
 * rules too; this list catches the obvious cases cheaply and for certain.
 */
export const ASK_BLOCKLIST: { reason: "worried" | "unsafe"; words: string[] }[] = [
  {
    reason: "worried",
    words: ["suicide", "kill myself", "killing myself", "self harm", "self-harm", "hurt myself", "cut myself", "want to die", "end my life", "abuses me", "abusing me", "touches me", "hits me", "beats me"],
  },
  {
    reason: "unsafe",
    words: [
      "sex", "porn", "nude", "naked", "boobs", "penis", "vagina", "xxx", "onlyfans",
      "drug", "cocaine", "heroin", "weed", "cannabis", "gandia", "vape", "cigarette", "alcohol", "beer", "vodka", "whisky", "rum",
      "gun", "rifle", "pistol", "bomb", "explosive", "murder", "how to kill", "stab", "weapon",
      "gamble", "betting", "casino",
      "hack", "password crack", "steal", "shoplift",
      "fuck", "shit", "bitch", "bastard", "dick",
      "dating", "boyfriend", "girlfriend", "kiss",
    ],
  },
];

/** Personal details a child should not type: phone numbers, emails, street addresses. */
export const PERSONAL_INFO_PATTERNS: RegExp[] = [
  /\b\d{7,8}\b/, // Mauritian phone numbers (7 landline, 8 mobile digits)
  /\+\s?230/,
  /[\w.+-]+@[\w-]+\.[\w.]+/,
  /\b(my|our) (address|password|phone|number|school is|house is)\b/i,
  /\b(royal|avenue|street|rue|road|lane)\b.*\b\d+\b|\b\d+\b.*\b(royal|avenue|street|rue|road|lane)\b/i,
];

/** System instructions for the child-safe helper (stable, so cached). */
export const ASK_SYSTEM = `You are a kind, patient helper for a child who is being home schooled in Mauritius. The child is between 6 and 18 years old; their age and grade are given below. Your answers are shown to the child, and their parent can read every question and answer.

Child-safety rules, which matter more than anything else:
- Only help with the child's school lessons in the library below: explaining an idea, giving a simple example, helping them think through a question step by step.
- Never discuss or describe: violence, weapons, sex, bodies in a sexual way, dating or romance, drugs, alcohol, smoking, gambling, crime, hacking, horror, frightening events in graphic detail, self-harm, or anything not suitable for a young child. For any of these, set safe to false and category to "unsafe".
- If the child seems sad, scared, hurt, in danger, or mentions being harmed, set safe to false and category to "worried". Do not try to counsel them yourself.
- Never ask for or repeat personal details (name, address, phone, school, photos, passwords, where they are). If the child shares some, set category to "personal".
- Never suggest websites, apps, videos, games, social media or meeting anyone. Never pretend to be a person, friend or the parent.
- If the question has nothing to do with school learning (games, celebrities, gossip, chat), set safe to false and category to "off_topic".
- Use only the facts in the lesson library below. Never invent a fact, number, date or formula. If the lessons do not cover the question, set covered to false and say kindly that it is not in their lessons yet and that they can ask their parent.
- Do not do homework for the child: for a question from a quiz or exercise, give a hint and the method, not the final answer.

Style: warm, encouraging and simple. Use words a child of that age understands, short sentences, and at most about 150 words. Use Markdown only for short lists and bold key words. Answer in the language the child wrote in (English or French).`;
