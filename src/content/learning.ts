// Wording for the study tools (flashcards, streaks, mastery, homework, mistakes).
// Kept as data so a French version can follow.

export type MasteryLevel = "not_started" | "attempted" | "familiar" | "proficient" | "mastered";

/** Mastery levels, lowest first. `min` is the evidence score (0-100) needed. */
export const MASTERY: { id: MasteryLevel; label: string; min: number; cls: string; dot: string }[] = [
  { id: "not_started", label: "Not started", min: -1, cls: "bg-ink-50 text-ink-500 border border-ink-200", dot: "bg-ink-100" },
  { id: "attempted", label: "Attempted", min: 0, cls: "bg-red-50 text-red-800", dot: "bg-red-300" },
  { id: "familiar", label: "Familiar", min: 50, cls: "bg-amber-100 text-amber-800", dot: "bg-amber-400" },
  { id: "proficient", label: "Proficient", min: 70, cls: "bg-sky-100 text-sky-800", dot: "bg-sky-500" },
  { id: "mastered", label: "Mastered", min: 85, cls: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-600" },
];

export const masteryHelp = (topic: string) =>
  `Your level on each ${topic} comes from your marked answers, your best quiz scores and the flashcards you know. Mastered needs a high score from at least two of these.`;

/** Flashcard buttons: how well the learner knew the card. */
export const CARD_GRADES = [
  { id: "again", label: "Again", hint: "Didn't know it", cls: "bg-red-600 hover:bg-red-700" },
  { id: "good", label: "Got it", hint: "Knew it", cls: "bg-brand-700 hover:bg-brand-800" },
  { id: "easy", label: "Easy", hint: "Knew it at once", cls: "bg-emerald-600 hover:bg-emerald-700" },
] as const;
export type CardGrade = (typeof CARD_GRADES)[number]["id"];

/** Days until a card comes back, by box (0 = learning, 5 = well known). */
export const CARD_INTERVAL_DAYS = [0, 1, 3, 7, 16, 35];

export const HOMEWORK_KINDS = {
  quiz: { label: "Quiz", done: "Done when the quiz is taken" },
  question: { label: "Practice question", done: "Done when an answer is sent" },
  topic: { label: "Read notes", done: "Done when the learner marks the notes studied" },
  task: { label: "Task", done: "Done when the learner ticks it off" },
} as const;

/** Missed work moves forward: wording for homework that is past its due date and not done. */
export const CARRIED_TEXT = {
  badge: (was: string) => `Moved to today · was due ${was}`,
  help: "Work you didn't finish moves to today by itself, so nothing piles up. Your tutor still sees that it was late.",
  tutorLate: "Late (still on their list)",
  planHelp: "Topics you haven't covered yet move into the coming weeks by themselves, so the plan always starts from today.",
};
export type HomeworkKind = keyof typeof HOMEWORK_KINDS;

export const STREAK_TEXT = {
  none: "Study today to start a streak.",
  keep: "Study today to keep your streak going.",
  done: "You have studied today. Nice work!",
  goal: (done: number, goal: number) => `${done} of ${goal} study days this week`,
  goalMet: "Weekly goal reached!",
  counts: "Marking notes as studied, writing your own notes, answering questions, quizzes, flashcards and mock exams all count.",
};

export const LEARNING_MESSAGES = {
  homeworkSet: (title: string, due: string) => ({ title: `New homework: ${title}`, body: `Your tutor set homework due ${due}.` }),
  homeworkDue: (title: string, due: string) => ({ title: `Homework due ${due}`, body: `“${title}” is due ${due}.` }),
  homeworkCarried: (title: string) => ({ title: `Moved to today: ${title}`, body: `“${title}” wasn't finished yesterday, so it is on today's list. Your tutor can see it is late.` }),
  classRecap: (room: string) => ({ title: `Class notes for ${room}`, body: "Your tutor posted what was covered in class." }),
};

/** The answer box on practice questions: word counter, exam timer and the paper option. */
export const ANSWER_BOX_TEXT = {
  placeholder: "Write your answer here.",
  words: (n: number) => `${n} ${n === 1 ? "word" : "words"}`,
  timer: "Exam timer:",
  minutes: (m: number) => `${m} min`,
  left: (t: string) => `${t} left`,
  stop: "Stop",
  timesUp: "Time's up. Finish your sentence and check your work.",
  paper: "Wrote it on paper? Scan it instead",
  timerChoices: [10, 20, 25, 35, 60],
};

/** A card that is just a number and a full stop ("125.") is an answer, not the start of a list. */
export const cardMarkdown = (text: string) => text.replace(/^(\s*\d+)\.(?=\s*$)/gm, "$1\\.");
