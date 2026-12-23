// Wording for the parent's Daily Steps pages and the public page. Kept as data for later translation.

export const PARENT_STEPS = {
  title: "Daily Steps",
  intro: "Short daily sheets in Maths, English and French that start at your child's real level and climb one small step at a time.",
  tabs: { today: "Today", calendar: "Year calendar", syllabus: "Syllabus", print: "Print sheets", guide: "How it works" },
  addTitle: "Start a child on Daily Steps",
  addIntro: "Pre-primary to Grade 13. It takes two minutes, then a short level check finds the starting point.",
  planFor: (n: string) => `Plan for ${n}`,
  newChild: "Add another child",
  gradeLabel: "School grade now", paceLabel: "How many days a week?", subjectsLabel: "Subjects",
  weekly: (h: string) => `About ${h} a week.`,
  usernameHelp: "Leave blank and we make one.",
  passwordHelp: "Leave blank if you will always open it for your child.",
  under8: "Children under 8 learn with you beside them: you open their sheets from your account.",
  homeNew: "Want daily practice for a child aged 3 to 18? Start here: it finds their level and plans the year.",
  homeStart: (n: string) => `Start daily Maths, English and French practice for ${n}.`, homeOpen: (n: string) => `See ${n}'s sheets for today, the year calendar and progress.`,
  begin: (n: string) => `Start with ${n}`,
  welcome: (n: string) => `${n}'s plan is ready. Begin with the level check: about 10 minutes a subject. Sit close by, but do not help. Wrong answers are useful here.`,
  signInAs: (u: string) => `Signs in as "${u}"`,
  week: "This week", ofSheets: (d: number, t: number) => `${d} of ${t} sheets`,
  time: (d: string, t: string) => `${d} done of about ${t}`,
  helpTitle: "How you can help this week",
  stuck: (s: string) => `${s} has been hard for two sheets in a row. Do the next one together, then let your child finish alone.`,
  stuckLink: "See the last sheet",
  toDo: (n: number) => (n ? `${n} to do today` : "Done for today"), needsCheck: "Level check to do",
  change: "Change the plan", save: "Save the plan",
  move: "Move to another unit", moveHelp: "Use this if you know your child is ready for something else. Work done so far is kept.", moveButton: "Move",
  recheck: "Do the level check again",
  report: "The last 8 weeks", accuracy: "Right first time", sheets: "Sheets", noSheets: "Nothing yet. The first sheet will show here.",
  recent: "Finished sheets", paper: "on paper",
  placed: "Level check", placedHelp: "Each square is a part of the level: filled means known.",
  reason: { pass: "Moved up", skip: "Skipped ahead", again: "Try again with a fresh sheet", slow: "Right, but slow: once more", back: "Went back a step", levelup: "Level finished", finished: "Everything finished", placing: "Checked", placed: "Start found" } as Record<string, string>,
};

export const CALENDAR_TEXT = {
  title: "Year calendar",
  intro: (n: string) => `Every school week for the next year, worked out from where ${n} is now. It moves with your child: quicker weeks bring the plan forward, slower weeks push it back.`,
  official: "2027 term dates are the official ones from the Ministry of Education.", estimated: "Dates after 2027 are estimates until the Ministry announces them.",
  term: (n: number, y: number) => `Term ${n}, ${y}`, week: (n: number) => `Week ${n}`, now: "This week", past: (n: number) => (n === 1 ? "1 sheet done" : `${n} sheets done`),
  holiday: "Public holiday", break: (from: string, to: string) => `School holidays: ${from} to ${to}. One sheet a day is plenty.`, needsCheck: "Do the level check first. Then the whole year appears here.",
};

export const SYLLABUS_STEPS = {
  title: "Syllabus", intro: "Twelve units a level, two weeks each, with a review after every two units and a check at the end of each term.",
  level: "Level", unit: (n: number) => `Unit ${n}`, weeks: (a: number, b: number) => `Weeks ${a} and ${b}`, term: (n: number) => `Term ${n}`, tip: "At home", sample: "See a sample sheet", here: "Your child is here",
};

export const PRINT_TEXT = {
  title: "Print sheets", intro: "The same sheets on paper. Print, let your child work with a pencil, mark with the answer page, then type the score so the plan moves on.",
  one: "Today's sheet", five: "Five sheets", name: "Name", date: "Date", score: "Score", start: "Start", finish: "Finish",
  answers: "Answers for the parent", readAloud: "Read aloud", listenHere: "(listen)", words: "Words to learn", example: "Example",
  record: "Record the score", recordHelp: "For the first sheet in this pack. Count what was right the first time.", right: "Right first time", outOf: (n: number) => `out of ${n}`, minutes: "Minutes", recordButton: "Save score",
  needsCheck: "Do the level check on screen first. Then you can print the right sheets.", sample: "Sample sheet", noStuck: "Fresh questions every time.",
};

export const GUIDE = {
  title: "How Daily Steps works",
  lead: "You do not need to be a teacher. You need a quiet table, the same time every day, and 15 minutes to an hour depending on the grade.",
  day: [
    { t: "Same time, same place", d: "Straight after a snack works well. A habit beats a long session at the weekend." },
    { t: "Let your child start alone", d: "Each new skill opens with an example. Reading is read aloud by the app. Sit nearby, stay quiet." },
    { t: "Mistakes come back", d: "Wrong answers return at the end of the sheet until they are right. Ask \"What does the example do?\" before you explain." },
    { t: "Praise the effort", d: "Say \"You kept trying\" or \"You found your own mistake\", not \"You are clever\"." },
    { t: "Stop while it is going well", d: "When today's sheets are done, stop. One extra is fine if your child asks." },
  ],
  level: {
    t: "Finding the starting point",
    d: [
      "The level check asks a few questions from across a level, starting one level below your child's school grade.",
      "If nearly all are right, it tries the next level up. If few are right, it goes one level down. It stops when it finds where things begin to be hard, usually after two or three short rounds.",
      "The start is placed just before that point, so the first weeks feel easy. That is on purpose: easy sheets build speed, confidence and the habit.",
      "Maths, English and French are checked apart. A child can be in Grade 5 Maths and Grade 3 French at the same time.",
      "You can move your child to any unit yourself at any time.",
    ],
  },
  move: {
    t: "When does my child move on?",
    d: [
      "A sheet is passed with 8 out of 10 right the first time (9 out of 10 on Speed sheets).",
      "Below that, the same step comes again with fresh questions. After three tries the plan goes back to the start of that skill.",
      "Speed sheets are timed quietly. Your child never sees a clock. If the answers are right but slow, one more sheet follows.",
      "Two perfect sheets in a row skip the extra practice.",
    ],
  },
  hours: { t: "Hours a week", d: "Usual time for all three subjects, corrections included. A sheet takes 5 minutes in Pre-primary and up to 25 minutes in Grade 13.", level: "Level" },
  audio: { t: "Sound", d: ["Tap Listen to hear any question, and the turtle to hear it slowly.", "Spelling and sentence sheets are dictations: your child hears, then writes.", "In reading sheets, each sentence lights up as it is read. Your child can then record their own reading and play it back. The recording stays on your device.", "The voices come from your phone, tablet or computer. If French sounds wrong, add a French voice in the device settings under Text to speech."] },
  limits: { t: "Good to know", d: ["Daily Steps builds Maths, English and French skills. It does not replace school, science or the other subjects.", "Grades 6 to 13 also have full lessons in science, history and more in Home school.", "Units follow the usual order of the Mauritian grades, but this is not an official Ministry programme."] },
  why: {
    t: "Why it is built this way",
    d: [
      { x: "Starting at the right level and working alone for 30 minutes a day, six days a week, raised maths scores strongly in a controlled trial in Bangladesh.", href: "https://www.journals.uchicago.edu/doi/full/10.1086/725909", l: "Study in Economic Development and Cultural Change" },
      { x: "Timed practice helps once a child already gets the answers right, not before.", href: "https://www.psychologicalscience.org/news/2025-april-pspi-math.html", l: "Review by the Association for Psychological Science" },
      { x: "Term dates come from the official 2027 school calendar.", href: "https://education.govmu.org/Pages/schoolcal.aspx", l: "Ministry of Education" },
    ],
  },
};

export const STEPS_PUBLIC = {
  meta: "Daily worksheets in Maths, English and French, Pre-primary to Grade 13. A level check finds where your child should start, and the whole year is planned for you.",
  tag: "For parents, Pre-primary to Grade 13",
  title: "A little every day. One small step at a time.",
  lead: "Daily Steps gives your child short sheets in Maths, English and French at exactly their level. You guide. The plan, the marking and the voice are ready.",
  cta: "Start with your child", signIn: "Sign in",
  tryTitle: "Try a few questions", tryIntro: "Turn your sound on.", tryAgain: "Try other questions", tryDone: (s: number, t: number) => `${s} of ${t}. That is how a sheet feels.`,
  steps: [
    { icon: "target", t: "Find the starting point", d: "A 10-minute check in each subject finds what your child knows, whatever their grade." },
    { icon: "calendar", t: "Follow the year", d: "36 school weeks planned on the official 2027 calendar, with reviews, checks and room to catch up." },
    { icon: "play", t: "Listen, answer, fix", d: "Questions are read aloud in English and French. Mistakes come back until they are right." },
    { icon: "chart", t: "See every step", d: "You see each sheet, each mistake and the time spent. You decide the pace." },
  ],
  hoursTitle: "A realistic week", hoursIntro: "Usual time a week for Maths, English and French together.",
  syllabusTitle: "The whole syllabus, open to read", syllabusIntro: "15 levels, 12 units a level in each subject. Pick one.",
  facts: [{ n: "15", l: "levels, age 3 to 18" }, { n: "540", l: "units of two weeks" }, { n: "36", l: "school weeks planned" }],
  faqTitle: "Questions parents ask",
  faq: [
    { q: "My child is behind. Is that a problem?", a: "No. Your child starts where the work is easy, even if that is two grades below, and moves up as each step becomes solid." },
    { q: "My child is ahead. Will it be boring?", a: "The level check goes up as well as down, and perfect sheets skip extra practice." },
    { q: "Do I need to speak French well?", a: "No. The app reads the French aloud, and the notes for you are in English." },
    { q: "Can we work on paper?", a: "Yes. Print any sheet with its answer page, then type in the score." },
    { q: "Can a young child use it alone?", a: "Children under 8 learn with you beside them, from your account. Older children can have their own sign-in." },
    { q: "Does it replace school?", a: "No. It builds strong Maths, English and French beside school. It is not an official Ministry programme." },
  ],
};
