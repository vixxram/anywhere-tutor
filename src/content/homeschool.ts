// Home schooling: wording, age rules and the child-safe Ask helper's rules. Kept as
// data so a French version can follow. No mention of automated marking on screen
// (owner's rule): the helper is called "Ask".

import type { SubjectId } from "./homeschool/types";

/**
 * Subjects. colour: a soft chip for parents' pages. kid: the bright gradient, tint and
 * emoji the children's view uses for the subject.
 */
export const SUBJECTS: Record<SubjectId, { name: string; icon: string; colour: string; emoji: string; kid: { gradient: string; tint: string; text: string; ring: string } }> = {
  maths: { name: "Mathematics", icon: "target", colour: "bg-brand-50 text-brand-800", emoji: "🔢", kid: { gradient: "from-sky-400 to-blue-600", tint: "bg-sky-50", text: "text-sky-700", ring: "ring-sky-300" } },
  english: { name: "English", icon: "pencil", colour: "bg-sun-100 text-sun-800", emoji: "📖", kid: { gradient: "from-amber-400 to-orange-500", tint: "bg-amber-50", text: "text-orange-700", ring: "ring-amber-300" } },
  french: { name: "French", icon: "chat", colour: "bg-sky-50 text-sky-800", emoji: "🥐", kid: { gradient: "from-pink-400 to-rose-600", tint: "bg-pink-50", text: "text-rose-700", ring: "ring-pink-300" } },
  science: { name: "Science", icon: "bolt", colour: "bg-emerald-50 text-emerald-800", emoji: "🔬", kid: { gradient: "from-emerald-400 to-green-600", tint: "bg-emerald-50", text: "text-emerald-700", ring: "ring-emerald-300" } },
  history_geo: { name: "History and Geography", icon: "map", colour: "bg-amber-50 text-amber-800", emoji: "🌍", kid: { gradient: "from-yellow-400 to-amber-600", tint: "bg-yellow-50", text: "text-amber-700", ring: "ring-yellow-300" } },
  physics: { name: "Physics", icon: "bolt", colour: "bg-violet-50 text-violet-800", emoji: "⚡", kid: { gradient: "from-violet-400 to-purple-600", tint: "bg-violet-50", text: "text-violet-700", ring: "ring-violet-300" } },
  chemistry: { name: "Chemistry", icon: "flask", colour: "bg-rose-50 text-rose-800", emoji: "🧪", kid: { gradient: "from-fuchsia-400 to-pink-600", tint: "bg-fuchsia-50", text: "text-fuchsia-700", ring: "ring-fuchsia-300" } },
  biology: { name: "Biology", icon: "leaf", colour: "bg-emerald-50 text-emerald-800", emoji: "🌱", kid: { gradient: "from-lime-400 to-green-600", tint: "bg-lime-50", text: "text-green-700", ring: "ring-lime-300" } },
  tcf_tef: { name: "TCF Canada and TEF Canada", icon: "chat", colour: "bg-sky-50 text-sky-800", emoji: "🍁", kid: { gradient: "from-red-400 to-rose-600", tint: "bg-red-50", text: "text-red-700", ring: "ring-red-300" } },
};

/** Wording for the children's view: short, warm, and kept as data for French later. */
export const KID_TEXT = {
  hello: (name: string) => `Hi ${name}!`,
  helloSub: "Ready to learn something new today?",
  stars: "stars",
  streak: (n: number) => (n > 1 ? `${n} days in a row` : n === 1 ? "1 day so far. Come back tomorrow!" : "Learn today to start a streak"),
  continue: "Keep going",
  start: "Start",
  startLesson: "Start the lesson",
  mySubjects: "My subjects",
  lessonsDone: (d: number, t: number) => `${d} of ${t} done`,
  allDone: "You finished everything here. Amazing!",
  askTitle: "Stuck? Ask me!",
  askBlurb: "Ask a question about your lessons.",
  step: (n: number, t: number) => `Step ${n} of ${t}`,
  next: "Next",
  back: "Back",
  quizTime: "Quiz time!",
  quizIntro: "Tap the answer you think is right.",
  correct: ["Yes! Well done!", "Correct, great job!", "Brilliant!", "You got it!"],
  wrong: "Not quite. Here's why:",
  nextQuestion: "Next question",
  seeScore: "See my score",
  score: (s: number, t: number) => `You got ${s} out of ${t}!`,
  scoreGreat: "Superstar! 🌟",
  scoreGood: "Good work! Try again to get them all.",
  scoreTry: "Keep practising, you'll get there!",
  tryAgain: "Try again",
  cardsTitle: "Flip the cards",
  cardsIntro: "Read the front, guess, then tap to flip.",
  tapToFlip: "Tap to flip",
  writeTitle: "Your turn to write",
  writeIntro: "Answer in your own words. Your parent will read it and help you.",
  writeButton: "Write my answer",
  finish: "I finished this lesson! 🎉",
  finished: "Lesson finished ✓",
  backToSubject: "Back to lessons",
  starsTitle: "My stars",
  starsIntro: "You earn a star for every quiz answer you get right, and three for every lesson you finish.",
  ideas: "Ideas to ask",
  swipeHint: "👆 Swipe left or right to turn the page.",
  term: (n: number) => `Term ${n}`,
  termMonths: { 1: "January to April", 2: "May to July", 3: "August to November" } as Record<number, string>,
  ideaFor: (lesson: string) => `Can you explain "${lesson}" in a simple way?`,
  ideaExtra: ["Can you give me an easy example?", "Why is this important?"],
};

/** Wording for tutors and owners who start a course from a ready-made syllabus. */
export const SYLLABUS_TEXT = {
  title: "Ready-made syllabus",
  intro:
    "Start this course from a NuLekol syllabus: ready-made lessons, each with notes, worked examples, key facts, a quiz, flashcards and practice questions. There is a full school year for each grade and subject, and short exam courses such as TCF and TEF Canada. Lessons are published for your learners straight away, and you can edit any of them.",
  pick: "Syllabus",
  button: "Add the syllabus",
  following: (label: string, n: number) => `This course follows the ready-made ${label} syllabus (${n} lessons).`,
  refresh: "Add any new lessons",
  edited: "Lessons you edit are kept as you made them when the syllabus is updated.",
  added: (added: number, updated: number) => `${added} lessons added${updated ? `, ${updated} updated` : ""}.`,
  ownerOption: "Start with a ready-made syllabus (optional)",
  none: "No, the tutor will add content",
  examGroup: "Exam courses",
  guideTitle: "Your class plans",
  homeworkTitle: "Set this week's homework",
  homeworkWhat: "Sets the week's notes, quiz and writing task (typed, or on paper and scanned), plus:",
  homeworkDue: "Due",
  homeworkFor: "For",
  homeworkEveryone: "Everyone in the course",
  homeworkButton: "Set homework",
  guideIntro: "Only you see these: a minute-by-minute plan for each class, to use alongside the lessons your learners see.",
  stage: (g: number) => (g <= 6 ? "PSAC" : g <= 9 ? "lower secondary" : g <= 11 ? "SC" : "HSC"),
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
  yearPlanLink: (g: number) => `Grade ${g} year plan`,
  yearPlanTitle: (g: number) => `Grade ${g}: the school year`,
  yearPlanIntro:
    "Twelve units per subject across the three school terms, about one unit every three weeks. Each unit has lesson notes, a quiz, flashcards and a written question you check. Units marked “coming soon” are added to your child's lessons automatically once they are ready.",
  ready: "Ready",
  comingSoon: "Coming soon",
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
  belowProgramme: (g: number) => `Full lessons in every subject begin at Grade ${g}. Until then, Prof Lakaz covers Maths, English and French.`,
  stepsOpen: "Open Prof Lakaz: Maths, English and French sheets",
  stepsStart: "Start Prof Lakaz: short daily sheets in Maths, English and French",
  stepsYounger: (g: number) => `Child below Grade ${g}? Start with Prof Lakaz.`,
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
  steps: "Prof Lakaz sheet",
};

// ---------- The child-safe Ask helper ----------

export const ASK_TEXT = {
  title: "Ask",
  intro: "Ask anything about your lessons. Your parent can see your questions and the answers.",
  placeholder: "What would you like to know?",
  button: "Ask",
  pending: "Thinking...",
  history: "Your questions",
  showAnswer: "Show the answer",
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

/** Usual time per lesson, shown to parents and children. */
export const TIME_TEXT = {
  child: (m: string) => `About ${m}`,
  childFor: (name: string, m: string) => `${name}: about ${m}`,
  parent: (m: string) => `Your help: about ${m}`,
  you: (m: string) => `you ${m}`,
  practice: (m: string) => `Extra practice: ${m} more`,
  kid: (m: string) => `⏱ About ${m}`,
  column: "Usual time",
  columnValue: (child: string, parent: string) => `${child} (you ${parent})`,
  explain:
    "Times are averages for working through a lesson once: reading the notes and trying the examples, the quiz, the flashcards and the written answer. Your help covers introducing the lesson, sitting with your child for part of it and checking the written answer. Children who learn with you need you for the whole lesson.",
  yearTotal: (child: string, parent: string) => `Whole year: about ${child} for your child, about ${parent} of your help`,
  weekly: (name: string, childWeek: string, parentWeek: string, weeks: number) =>
    `To finish this year's lessons in ${weeks} school weeks: about ${childWeek} a week for ${name}, and about ${parentWeek} a week of your help.`,
  weeklyExtra: "Add time for the extra practice questions and for revising before tests.",
};

/** The parent's "What should we do today?" planner. */
export const TODAY_TEXT = {
  nav: "Plan today",
  title: "What should we do today?",
  intro: "Choose how much time you have today. We suggest lessons from where your child is: lessons already started come first, then lessons with a low quiz score to revise, then the next lesson in the subjects left longest.",
  howLong: "Time today",
  forChild: "Plan for",
  minutes: [20, 30, 45, 60, 90, 120, 180],
  minutesLabel: (m: number) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`),
  summary: (name: string, child: string, parent: string) => `Today: about ${child} for ${name}, about ${parent} of your time.`,
  breakTip: "Take a 5 to 10 minute break between lessons.",
  kind: { continue: "Finish", review: "Revise", next: "New lesson" } as Record<string, string>,
  reasonContinue: (spent: number) => `Already started: ${spent} min spent so far.`,
  reasonReview: (pct: number) => `Best quiz score ${pct}%. Reread the notes, flip the cards and try the quiz again.`,
  reasonNext: (idle: number | null) =>
    idle == null ? "The next lesson in a subject not started yet." : idle === 0 ? "The next lesson in this subject." : `The next lesson. This subject was last studied ${idle} ${idle === 1 ? "day" : "days"} ago.`,
  part: "Only part fits today: stop at a step and finish it next time.",
  youTime: (m: string) => `You: ${m}`,
  nothing: "Nothing to suggest: every lesson in this child's subjects is finished. Add the next grade's subjects from Home school.",
  tooShort: "Not enough time for a lesson today. Try 20 minutes or more, or use the time for flashcards.",
  noSubjects: "This child has no subjects yet. Add subjects from Home school first.",
  open: "Learn together",
  alone: (name: string) => `${name} opens these from My subjects.`,
  planLink: "Plan today",
};
