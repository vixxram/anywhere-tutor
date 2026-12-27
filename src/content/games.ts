// Live class games and the class league: wording, points and nicknames.

export const GAME_TEXT = {
  title: "Live games",
  intro: "Turn any quiz into a live game. Show this screen in class; learners answer on their own phones and see the scores after each question.",
  start: "Start a live game",
  startPending: "Opening...",
  quiz: "Quiz",
  classroom: "Who is playing",
  everyone: "The whole course",
  seconds: "Time for each question",
  noQuiz: "You need a quiz with at least one question first.",
  makeQuiz: "Make a quiz",
  lobby: "Waiting for players",
  joinAt: "On your phone, open Learn, then Live games, and type",
  tapJoin: "Learners in the class also get an alert with a link.",
  begin: "Start the game",
  next: "Next question",
  finish: "Show the winners",
  closeNow: "Stop the clock",
  end: "End the game",
  endAsk: "End this game now? The scores so far are kept.",
  answers: (n: number, of: number) => `${n} of ${of} answered`,
  players: (n: number) => (n === 1 ? "1 player" : `${n} players`),
  question: (n: number, of: number) => `Question ${n} of ${of}`,
  getReady: "Get ready…",
  timeUp: "Time is up",
  answered: "Answer sent! Watch the board.",
  right: ["Correct!", "Well done!", "Brilliant!", "You got it!"],
  wrong: "Not this time",
  noAnswer: "No answer this time",
  rightAnswer: "Right answer",
  points: (n: number) => `+${n} points`,
  streak: (n: number) => `${n} in a row`,
  place: (n: number, of: number) => `You are number ${n} of ${of}`,
  winners: "The winners",
  over: "Game over",
  yourScore: "Your score",
  review: "Look again at these",
  allRight: "You got every question right!",
  playAgain: "Practise this quiz",
  you: "You are",
  swap: "Another name",
  waiting: "You're in! The game starts when your tutor is ready.",
  codeLabel: "Game code",
  codeHelp: "Your tutor shows a 5-letter code on the screen.",
  join: "Join the game",
  badCode: "No game is open with this code. Check it with your tutor.",
  open: "Open now",
  none: "No game is open right now. When your tutor starts one, it shows here.",
  removed: "Your tutor took you out of this game.",
  remove: "Remove",
  showNames: "Show real names",
  hideNames: "Hide real names",
  past: "Past games",
  results: "Results",
  hard: "Hardest questions",
  offline: "Connection lost. Trying again…",
  sound: "Sound",
};

export const LEAGUE_TEXT = {
  title: "Class league",
  blurb: "This week's points, with nicknames only. It starts again every Monday.",
  how: "How to earn points",
  rules: [
    { icon: "bolt", text: "Live games: your score, divided by 100" },
    { icon: "check", text: "Quizzes: 10 for each right answer, first try at each quiz" },
    { icon: "calendar", text: "Study days: 20 for each day you study" },
    { icon: "clipboard", text: "Homework tasks: 30 for each one you finish" },
  ],
  off: "Your tutor has not turned on a league for your class.",
  empty: "No points yet this week. Be the first!",
  toNext: (n: number) => `${n} more points to move up a place`,
  first: "You are at the top. Keep going!",
  start: "Play a game, take a quiz or study today to get your first points.",
  points: "points",
  tutorTitle: "Class league",
  tutorHelp: "A friendly weekly table for one classroom. Learners see the first five and their own place, by nickname. Real names show only here, to you.",
  on: "Turn on",
  offButton: "Turn off",
};

export const GAME_SECONDS = [10, 20, 30, 45, 60, 90];

/** Points for a right answer: at least 500, up to 1,000 when quick, plus a little for a run of right answers. */
export function gamePoints(leftMs: number, totalMs: number, streak: number): number {
  const speed = Math.max(0, Math.min(1, leftMs / totalMs));
  return Math.round(500 + 500 * speed) + Math.min(4, Math.max(0, streak - 1)) * 50;
}

const LOOKS = ["Bright", "Brave", "Calm", "Clever", "Cosmic", "Daring", "Golden", "Happy", "Jolly", "Kind", "Lucky", "Mighty", "Quick", "Royal", "Shiny", "Silver", "Smart", "Sunny", "Super", "Swift", "Turbo", "Wise"];
const ANIMALS = ["Dodo", "Dolphin", "Eagle", "Falcon", "Fox", "Gecko", "Heron", "Kestrel", "Koala", "Lion", "Lynx", "Marlin", "Otter", "Owl", "Panda", "Parrot", "Penguin", "Rabbit", "Seahorse", "Tiger", "Tortoise", "Whale", "Wolf", "Zebra"];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
/** A made-up name, so no learner has to type one and nothing unkind can be typed. */
export const randomNickname = () => `${pick(LOOKS)} ${pick(ANIMALS)}`;

/** The look of each answer: shape and colour, so nobody depends on colour alone. */
export const ANSWER_LOOKS = [
  { shape: "▲", cls: "bg-[#c0262d] hover:bg-[#a81f26]" },
  { shape: "◆", cls: "bg-[#1f5fbf] hover:bg-[#194f9f]" },
  { shape: "●", cls: "bg-[#9a5b00] hover:bg-[#7f4b00]" },
  { shape: "■", cls: "bg-[#1b7a43] hover:bg-[#166637]" },
  { shape: "★", cls: "bg-[#7a3bb8] hover:bg-[#672fa0]" },
  { shape: "⬟", cls: "bg-[#0f6f7a] hover:bg-[#0c5b64]" },
];

export type GameQuestion = { id: number; prompt: string; options: string[]; correct: number; explanation: string };
export type Standing = { id: number; nickname: string; score: number; place: number; real?: string; gained?: number };

/** What a screen needs to draw the game now. Times are "ms from now", as phones' clocks are often wrong. */
export type GameView = {
  v: string;
  title: string;
  status: "lobby" | "question" | "reveal" | "done";
  code: string;
  index: number;
  total: number;
  seconds: number;
  opensIn: number;
  closesIn: number;
  question: { prompt: string; options: string[] } | null;
  players: number;
  top: Standing[];
  /** After the question is closed. */
  reveal: { correct: number; explanation: string; counts: number[] } | null;
  me?: { id: number; nickname: string; score: number; place: number; streak: number; choice: number | null; points: number; removed: boolean };
  host?: { answered: number; players: Standing[] };
  review?: { prompt: string; right: string; explanation: string }[];
  quizId?: number | null;
};
