// Wording for the parent's Prof Lakaz pages and the public page. Kept as data for later translation.

export const PARENT_STEPS = {
  title: "Prof Lakaz",
  intro: "Short daily sheets in Maths, English and French that start at your child's real level and climb one small step at a time.",
  tabs: { today: "Today", calendar: "Year calendar", syllabus: "Syllabus", print: "Print sheets", guide: "How it works" },
  addTitle: "Start a child on Prof Lakaz",
  addIntro: "Pre-primary to Grade 13. It takes two minutes, then a short level check finds the starting point.",
  planFor: (n: string) => `Plan for ${n}`,
  newChild: "Add another child",
  gradeLabel: "School grade now", paceLabel: "How many days a week?", subjectsLabel: "Subjects",
  weekly: (h: string) => `About ${h} a week.`,
  abacusHelp: "Abacus is mental maths with beads: 10 minutes a day, from age 5. It has its own 4 levels, and a short starting check finds the right one whatever the school grade.",
  abacus: {
    badge: "New", title: "Abacus mental maths",
    text: (n: string) => `Ten minutes a day on an abacus on the screen, then in the head. ${n} begins with a short starting check that finds the right level.`,
    button: "Add Abacus",
  },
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
  /** What each abacus level covers. */
  abacus: [
    "Beads and small friends. Reading and showing numbers, adding and taking away on the beads, the pairs that make 5, and the first sums pictured in the head.",
    "Big friends. The pairs that make 10, both rules together, two- and three-digit sums, and one-digit sums in the head.",
    "Bigger sums and times. Sums up to thousands, long rows, multiplying on the abacus, and two-digit sums in the head.",
    "Divide, decimals and speed. Dividing, decimals, ten-row sums, and fast flashed and spoken sums in the head.",
  ],
};

export const PRINT_TEXT = {
  title: "Print sheets", intro: "The same sheets on paper. Print, let your child work with a pencil, mark with the answer page, then type the score so the plan moves on.",
  one: "Today's sheet", five: "Five sheets", name: "Name", date: "Date", score: "Score", start: "Start", finish: "Finish",
  answers: "Answers for the parent", readAloud: "Read aloud", listenHere: "(listen)", words: "Words to learn", example: "Example",
  record: "Record the score", recordHelp: "For the first sheet in this pack. Count what was right the first time.", right: "Right first time", outOf: (n: number) => `out of ${n}`, minutes: "Minutes", recordButton: "Save score",
  needsCheck: "Do the level check on screen first. Then you can print the right sheets.", sample: "Sample sheet", noStuck: "Fresh questions every time.",
};

/** Printable activity packs for children below Grade 6. */
export const PACK_TEXT = {
  tab: "Activity pack", sheets: "Worksheets",
  intro: "Hands-on pages for the unit your child is on now: tracing, matching, a board game and cards to cut out. They are extra practice away from the screen. Nothing is marked and the plan does not change.",
  need: "You need: a pencil, crayons, scissors, a dice and two counters (bottle tops work well).",
  another: "Make a different pack", none: "This unit has no activity pages yet. Print a worksheet instead.",
  older: "Activity packs are for children below Grade 6. From Grade 6 the activities are on the tablet.",
  header: "Activity pack", answers: "For the parent: answers", unit: "Unit",
  pages: {
    trace: { t: "Trace and say", d: "Trace inside each shape with a pencil, then colour it. Say it aloud each time." },
    lines: { t: "Draw a line to match", d: "Draw a line from each one on the left to its partner on the right." },
    draw: { t: "Draw it", d: "Read the word with a grown-up. Draw a picture of it in the box." },
    count: { t: "Count and draw", d: "Read the number. Draw that many circles in the box, then count them aloud." },
    board: { t: "Race to the finish", d: "Two players. Roll the dice and move your counter. Answer the square you land on. Right: stay there. Not yet: go back one square. The first to reach Finish wins." },
    cards: { t: "Cut-out cards", d: "Cut along the dashed lines. Play pairs: turn all the cards face down, turn over two at a time, and keep them when they go together." },
    search: { t: "Word search", d: "Find each word in the grid. Words go across or down. Circle them and tick them off." },
    story: { t: "Read together", d: "Read the text aloud together. Then talk about the questions. No writing needed." },
  },
  start: "Start", finish: "Finish", talk: "Talk about it",
};

export const GUIDE = {
  title: "How Prof Lakaz works",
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
      "The Abacus starting check always begins at Level 1, whatever the grade: 6 questions on the beads, about 10 minutes. A child who has never used an abacus starts at the first unit. A child who has learnt it elsewhere is moved up, level by level, until the questions become hard.",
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
  hours: { t: "Hours a week", d: "Usual time for all three subjects, corrections included. A sheet takes 5 minutes in Pre-primary and up to 25 minutes in Grade 13.", level: "Level", abacus: "Abacus, if you add it" },
  abacus: {
    t: "Abacus mental maths",
    d: [
      "The abacus used is the Japanese one, also called a soroban: on each rod, one bead above the bar is worth 5 and four beads below are worth 1 each. A bead counts when it touches the bar.",
      "Your child first works on the abacus on the screen, tapping beads to move them. Step by step the abacus is taken away: numbers flash or are spoken, and your child moves the beads in their head.",
      "The course has 4 levels of 12 units. Level 1: the beads and the small friends (pairs that make 5). Level 2: the big friends (pairs that make 10), then two- and three-digit sums. Level 3: long sums and multiplying. Level 4: dividing, decimals and speed.",
      "Ten minutes a day works better than one long session a week. Abacus schools ask for the same: a short drill every day between classes.",
      "A real abacus beside the tablet helps, above all in Levels 1 and 2. Look for one with 1 bead above and 4 below on each rod (13 rods or more). Thumb pushes lower beads up, first finger does everything else.",
      "It is normal for children to move their fingers in the air during the sums in the head. Do not stop them: that is the method.",
      "Every sheet can be printed. On paper, your child draws the beads or works on a real abacus, and you read the flashed numbers aloud.",
      "Abacus is an extra beside Maths, not instead of it. You can add or remove it at any time under Change the plan.",
    ],
  },
  ways: {
    t: "Screen and paper",
    d: [
      "Below Grade 6, every sheet can be printed, and each unit also has an activity pack: tracing, matching, a board game, cut-out cards and a word search. Find both under Print.",
      "From Grade 6, sheets are made for a tablet. Besides tapping and typing, your child matches pairs and sorts cards into right and wrong by sliding them.",
      "A phone works too, but a tablet gives small hands and long sums more room.",
    ],
  },
  audio: { t: "Sound", d: ["Tap Listen to hear any question, and the turtle to hear it slowly.", "Spelling and sentence sheets are dictations: your child hears, then writes.", "In reading sheets, each sentence lights up as it is read. Your child can then record their own reading and play it back. The recording stays on your device.", "The voices come from your phone, tablet or computer. If French sounds wrong, add a French voice in the device settings under Text to speech."] },
  limits: { t: "Good to know", d: ["Prof Lakaz builds Maths, English and French skills. It does not replace school, science or the other subjects.", "Grades 6 to 13 also have full lessons in science, history and more in Home school.", "Units follow the usual order of the Mauritian grades, but this is not an official Ministry programme."] },
  why: {
    t: "Why it is built this way",
    d: [
      { x: "Starting at the right level and working alone for 30 minutes a day, six days a week, raised maths scores strongly in a controlled trial in Bangladesh.", href: "https://www.journals.uchicago.edu/doi/full/10.1086/725909", l: "Study in Economic Development and Cultural Change" },
      { x: "Timed practice helps once a child already gets the answers right, not before.", href: "https://www.psychologicalscience.org/news/2025-april-pspi-math.html", l: "Review by the Association for Psychological Science" },
      { x: "Abacus: in a three-year trial with 183 children aged 5 to 7 in India, three hours a week of abacus and mental abacus gave clearly better calculation and place value than extra ordinary maths. Gains in school marks were smaller, and it did not make children brighter in general. Children who found it hard to picture the beads gained less.", href: "https://www.bps.org.uk/research-digest/teaching-children-ancient-mental-abacus-technique-boosted-their-maths-abilities", l: "British Psychological Society summary of the study in Child Development" },
      { x: "Term dates come from the official 2027 school calendar.", href: "https://education.govmu.org/Pages/schoolcal.aspx", l: "Ministry of Education" },
    ],
  },
};

export const STEPS_PUBLIC = {
  meta: "Daily worksheets in Maths, English and French, Pre-primary to Grade 13, and abacus mental maths. A level check finds where your child should start, and the whole year is planned for you.",
  tag: "For parents, Pre-primary to Grade 13",
  title: "A little every day. One small step at a time.",
  lead: "Prof Lakaz gives your child short sheets in Maths, English and French at exactly their level. You guide. The plan, the marking and the voice are ready.",
  cta: "Start with your child", signIn: "Sign in",
  tryTitle: "Try a few questions", tryIntro: "Turn your sound on.", tryAgain: "Try other questions", tryDone: (s: number, t: number) => `${s} of ${t}. That is how a sheet feels.`,
  steps: [
    { icon: "target", t: "Find the starting point", d: "A 10-minute check in each subject finds what your child knows, whatever their grade." },
    { icon: "calendar", t: "Follow the year", d: "36 school weeks planned on the official 2027 calendar, with reviews, checks and room to catch up." },
    { icon: "play", t: "Listen, answer, fix", d: "Questions are read aloud in English and French. Mistakes come back until they are right." },
    { icon: "chart", t: "See every step", d: "You see each sheet, each mistake and the time spent. You decide the pace." },
  ],
  abacus: {
    tag: "New in Prof Lakaz", title: "Abacus mental maths",
    lead: "Children learn to add, take away, multiply and divide on an abacus, then do it in their head by picturing the beads. Ten minutes a day, from age 5, on a tablet, a phone or paper.",
    levels: [
      { t: "Level 1", age: "From age 5", d: "The beads, numbers to 99, and the small friends that make 5." },
      { t: "Level 2", age: "From age 6", d: "The big friends that make 10, sums to 999, first sums in the head." },
      { t: "Level 3", age: "From age 7", d: "Long sums, thousands, multiplying, two-digit sums in the head." },
      { t: "Level 4", age: "From age 8", d: "Dividing, decimals, ten-row sums and fast sums in the head." },
    ],
    points: [
      { t: "A real abacus on the screen", d: "Tap a bead and it slides. The number is read from the beads, as on a wooden abacus." },
      { t: "Flashing and spoken numbers", d: "Numbers appear one at a time, or are read aloud, and your child works them out by picturing the beads." },
      { t: "Every move explained", d: "Each mistake shows the rule to use, such as \"add 5, take away 1\"." },
    ],
    checkTag: "Starting check", checkTitle: "Where should my child start?",
    checkLead: "Every child begins with a short check: 6 questions a round, about 10 minutes. A beginner starts at the first bead. A child who has learnt abacus before is moved up until the questions become hard. Try four of its questions here.",
    checkDone: (s: number, t: number) => `${s} of ${t}. The real check uses answers like these to pick the level and the unit to start from.`,
    syllabus: "See the abacus syllabus",
  },
  hoursTitle: "A realistic week", hoursIntro: "Usual time a week for Maths, English and French together. Abacus adds about 10 minutes a day.",
  syllabusTitle: "The whole syllabus, open to read", syllabusIntro: "15 levels, 12 units a level in Maths, English and French, and 4 levels of Abacus. Pick one.",
  facts: [{ n: "15", l: "levels, age 3 to 18" }, { n: "588", l: "units of two weeks" }, { n: "36", l: "school weeks planned" }],
  faqTitle: "Questions parents ask",
  faq: [
    { q: "My child is behind. Is that a problem?", a: "No. Your child starts where the work is easy, even if that is two grades below, and moves up as each step becomes solid." },
    { q: "My child is ahead. Will it be boring?", a: "The level check goes up as well as down, and perfect sheets skip extra practice." },
    { q: "Do I need to speak French well?", a: "No. The app reads the French aloud, and the notes for you are in English." },
    { q: "Can we work on paper?", a: "Yes. Print any sheet with its answer page, then type in the score. Children below Grade 6 also get printable activity packs with tracing, matching, a board game and cut-out cards." },
    { q: "Is it made for tablets?", a: "Yes. From Grade 6, sheets include matching and card-sorting activities made for a touch screen, in colour, with sound." },
    { q: "What is the Abacus course?", a: "Mental maths the abacus way. Your child learns to calculate on an abacus with one bead above the bar and four below, then pictures the beads to calculate in their head. It has 4 levels and takes about 10 minutes a day." },
    { q: "My child already learns abacus elsewhere. Where do they start?", a: "The starting check finds out. It begins at Level 1 and moves up a level each time nearly all the answers are right, so your child does not repeat what they know. You can also pick the unit yourself." },
    { q: "Do we need to buy an abacus?", a: "No. The abacus is on the screen. A real one beside the tablet helps young children, and is useful for the printed sheets." },
    { q: "Can a young child use it alone?", a: "Children under 8 learn with you beside them, from your account. Older children can have their own sign-in." },
    { q: "Does it replace school?", a: "No. It builds strong Maths, English and French beside school. It is not an official Ministry programme." },
  ],
};
