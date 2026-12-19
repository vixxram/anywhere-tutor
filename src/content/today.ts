// Wording for the learner's Today list and the Learn and More pages.
// Kept as data so a French version can follow.

export const TODAY_TEXT = {
  heading: "Today",
  count: (n: number) => (n === 1 ? "1 thing to do" : `${n} things to do`),
  allDone: "You're all caught up",
  allDoneDetail: "Nothing is due. Pick something to study, or take a break.",
  startButton: "Start",
  explore: "Find something to study",
  more: (n: number) => `${n} more on your homework and study pages.`,
  liveNow: (room: string) => `${room} is live now`,
  liveDetail: "Join from here so your attendance is recorded",
  classToday: (room: string) => `Class today: ${room}`,
  dueToday: "Due today",
  dueTomorrow: "Due tomorrow",
  doIt: "Do it",
  messages: (n: number) => (n === 1 ? "1 new message" : `${n} new messages`),
  messagesDetail: "From your tutor",
  read: "Read",
  feedback: (n: number) => (n === 1 ? "Feedback is ready" : `${n} pieces of feedback are ready`),
  cards: (n: number) => `Review ${n} ${n === 1 ? "flashcard" : "flashcards"}`,
  cardsDetail: "A few minutes keeps them fresh",
  review: "Review",
  planned: (topic: string) => `This week: ${topic}`,
  plannedDetail: "From your study plan",
  study: "Study",
  resume: "Continue learning",
  start: "Start here",
  quizzes: (n: number) => (n === 1 ? "A new quiz to try" : `${n} new quizzes to try`),
  quizzesDetail: "Marked at once, a few minutes each",
  try: "Try",
};

export const LEARN_TEXT = {
  title: "Learn",
  intro: "Everything to study, in one place.",
  courses: "Your courses",
};

export const MORE_TEXT = {
  title: "More",
};
