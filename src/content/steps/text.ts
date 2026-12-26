// Wording for Prof Lakaz. Kept apart from the pages so it can be translated.
import type { SheetKind } from "./engine";

export const STEPS_NAME = "Prof Lakaz";

/** What each kind of sheet is, for the child and for the parent. */
export const KIND_TEXT: Record<SheetKind, { name: string; child: string; parent: string; emoji: string }> = {
  learn: { name: "Learn", child: "Learn something new", parent: "Two worked examples, then a few easy questions.", emoji: "💡" },
  practise: { name: "Practise", child: "Practise it", parent: "The same skill with fresh numbers, until it feels easy.", emoji: "✏️" },
  speed: { name: "Speed", child: "Quick and right", parent: "The skill should now come without stopping to think. The sheet is timed quietly: your child sees no clock.", emoji: "⚡" },
  mix: { name: "Mix", child: "Mix it up", parent: "Half new, half from earlier units, so nothing is forgotten.", emoji: "🔀" },
  words: { name: "Words", child: "New words", parent: "Eight new words to hear, say and match.", emoji: "🔤" },
  grammar: { name: "Sentences", child: "How sentences work", parent: "One language rule, with practice.", emoji: "🧱" },
  reading: { name: "Reading", child: "Read and answer", parent: "A short text to hear, read aloud and answer questions on.", emoji: "📖" },
  spell: { name: "Spelling", child: "Listen and spell", parent: "Your child hears a word and writes it.", emoji: "👂" },
  build: { name: "Build", child: "Listen and build", parent: "Your child hears a sentence and puts it in order.", emoji: "🧩" },
  unitcheck: { name: "Unit check", child: "Show what you know", parent: "A bit of everything from the unit.", emoji: "✅" },
  review: { name: "Review", child: "Remember it", parent: "The last two units again.", emoji: "🔁" },
  check: { name: "Term check", child: "Term check", parent: "Questions from the whole term, to be sure it has stayed.", emoji: "🏅" },
  placement: { name: "Level check", child: "Let's find your starting step", parent: "Finds the right place to start.", emoji: "🧭" },
};

/** Instructions made by the worksheet maker, in the language being learnt. */
export const PROMPTS = {
  en: {
    hearPick: "Listen. Which one is it?", meaning: "What does it mean?", wordFor: "Which word matches?", gap: "Choose what is missing.", lookBack: (a: string) => `Look back at the text. Answer: ${a}`,
    textGap: "Find this sentence in the text. Which word is missing?", writeGap: "Listen. Write the missing word.", buildWord: "Listen. Build the word.", hearWord: "Listen. Which word do you hear?",
    writeWord: "Listen. Write the word.", buildSentence: "Listen. Put the sentence in order.",
    trace: (c: string) => `Trace the letter ${c} with your finger.`, startsWith: (c: string, w: string) => `${c}, as in ${w}.`,
    matchWords: "Match each word to its meaning.", matchHow: "Look at the word list again, then match them once more.",
    sortWords: "Is the meaning right? Send each card to the right side.", bins: ["✓ Right", "✗ Wrong"] as [string, string],
  },
  fr: {
    hearPick: "Écoute. C'est lequel ?", meaning: "Que veut dire ce mot ?", wordFor: "Quel mot correspond ?", gap: "Choisis ce qui manque.", lookBack: (a: string) => `Regarde le texte. Réponse : ${a}`,
    textGap: "Trouve cette phrase dans le texte. Quel mot manque ?", writeGap: "Écoute. Écris le mot qui manque.", buildWord: "Écoute. Forme le mot.", hearWord: "Écoute. Quel mot entends-tu ?",
    writeWord: "Écoute. Écris le mot.", buildSentence: "Écoute. Remets la phrase dans l'ordre.",
    trace: (c: string) => `Trace la lettre ${c} avec ton doigt.`, startsWith: (c: string, w: string) => `${c}, comme ${w}.`,
    matchWords: "Relie chaque mot à son sens.", matchHow: "Relis la liste de mots, puis relie-les encore une fois.",
    sortWords: "Le sens est-il juste ? Envoie chaque carte du bon côté.", bins: ["✓ Vrai", "✗ Faux"] as [string, string],
  },
};

/** Instructions of the maths activities (always in English). */
export const MATHS_ACTIVITY = {
  match: "Match each question to its answer.", matchSame: (p: string) => `${p} Match each one to its answer.`, matchHow: "Work each one out on paper first, then match.",
  sort: "Right or wrong? Check each answer.", sortSame: (p: string) => `${p} Right or wrong? Check each answer.`, sortHow: "Work each one out yourself, then compare.",
  bins: ["✓ Right", "✗ Wrong"] as [string, string],
};

/** Wording on the child's screens. */
export const PLAYER = {
  start: "Start", resume: "Carry on where I stopped", next: "Next", check: "Check", clear: "Clear", done: "Done",
  listen: "Listen", slow: "Slowly", stop: "Stop", listenAll: "Hear them all",
  howTo: "How it works", example: "Example", answer: "Answer", wordsTitle: "Tap a word to hear it", readTitle: "Listen first, then read it aloud yourself",
  tapWord: "Tap any word to hear it.",
  count: (n: number, t: number) => `${n} of ${t}`,
  right: ["Yes!", "That's right!", "Well done!", "Correct!", "You got it!"],
  wrong: "Not yet.", rightIs: "The answer is",
  fixTitle: "Now let's fix the tricky ones", fixIntro: (n: number) => (n === 1 ? "One question to put right." : `${n} questions to put right.`), fixStart: "Fix them",
  dontKnow: "I don't know yet",
  placeIntro: "Answer what you can. If you have not learnt something yet, tap \"I don't know yet\". That is a good answer too.",
  placeMore: "Good work! A few more questions, then we know where you start.",
  placeDone: (level: string, unit: string) => `We found your starting step: ${level}, "${unit}".`,
  saving: "Saving your work...",
  scoreLine: (s: number, t: number) => `${s} of ${t} right the first time`,
  outcome: {
    pass: "You are ready for the next step.",
    skip: "All right again! You can skip ahead.",
    again: "Every mistake is fixed. Next time you get a fresh sheet to make it stick.",
    slow: "All that hard work was right. One more sheet will make it quicker.",
    back: "Let's go back one small step and make it easy.",
    levelup: "You finished the whole level!",
    finished: "You finished the last level. Wow!",
  },
  cheer: { good: "Great work!", keep: "Good effort! You kept going." },
  nextUp: "Next step", another: "Do the next sheet", home: "Finished for now",
  noVoice: "This device has no voice for this language. Ask a grown-up to read it aloud:", showText: "Show the words",
  record: "Record me reading", recording: "Recording... tap to stop", play: "Play it back", recordNote: "The recording stays on this device. It is never sent.", recordFail: "The microphone is not available.",
  traceMore: "Good start. Trace over all of it.",
  read: "Read questions aloud", keep: "Keep this page open.", error: "Could not save. Check the internet and try again.", retry: "Try again",
  yourAnswer: "Your answer", back: "Back", passage: "The text",
  matchHelp: "Tap one on the left, then its partner on the right.", sortHelp: "Tap a side, or slide the card.", undo: "Undo", cardOf: (n: number, t: number) => `Card ${n} of ${t}`,
  streak: (n: number) => `${n} in a row`,
};

/** The child's Prof Lakaz home. */
/** Words of the abacus on the screen. */
export const ABACUS_TEXT = {
  shows: (n: number) => `An abacus showing ${n}`, blank: "An empty abacus to draw the beads on", yours: "Your abacus. Tap a bead to move it.",
  rods: ["ones", "tens", "hundreds", "thousands", "ten thousands", "hundred thousands"],
  rodShort: ["1", "10", "100", "1 000", "10 000", "100 000"],
  topBead: (rod: string, on: boolean) => `Top bead of the ${rod} rod, worth 5, ${on ? "counted" : "not counted"}`,
  lowerBead: (rod: string, n: number, on: boolean) => `Lower bead ${n} of the ${rod} rod, ${on ? "counted" : "not counted"}`,
  tool: "Abacus to work on", plus: "plus", minus: "minus",
  ready: (n: number) => `${n} numbers. Ready?`, over: "What is the answer?", start: "Show the numbers", again: "Show them again",
  rightShows: "The abacus should show", drawBeads: "Draw the beads.", flashed: "Read these numbers aloud, one every two seconds, or let your child see them one at a time.",
};

/** Play and practise: the games room. */
export const PLAY_TEXT = {
  title: "Play and practise", intro: "Games made from what you are learning this week. Play as often as you like.",
  open: "Play", back: "Back to my sheets", games: "Choose a game", again: "Play again", other: "Another game", fresh: "New cards",
  none: "No games for this unit yet. Do your sheet first, then come back.",
  memory: { t: "Memory pairs", d: "Turn over two cards. Keep them when they go together.", done: (n: number) => `All pairs found in ${n} tries!`, tries: (n: number) => `Tries: ${n}`, card: (n: number) => `Card ${n}, face down` },
  judge: { t: "Right or wrong?", d: "Is the answer on the card right? Decide fast.", yes: "Right", no: "Wrong", done: (s: number, n: number) => `${s} of ${n} right!`, was: "The right answer:" },
  quick: { t: "Quick ten", d: "Ten questions, one after the other.", done: (s: number, n: number) => `${s} of ${n} right!` },
};

export const CHILD_TEXT = {
  title: "My Prof Lakaz",
  todo: (n: number) => (n === 1 ? "1 sheet to do today" : `${n} sheets to do today`),
  allDone: "All done for today. Well done!", allDoneSub: "You can rest, or do one more if you like.",
  rest: "Nothing planned today. One extra sheet is always welcome.",
  holiday: "It is the school holidays. One sheet a day keeps everything fresh.",
  start: "Start", more: "One more", place: "Find my step", doneToday: (n: number) => (n === 1 ? "1 sheet done today" : `${n} sheets done today`),
  week: (d: number, t: number) => `This week: ${d} of ${t}`,
  minutes: (n: number) => `about ${n} min`,
  days: ["M", "T", "W", "T", "F", "S", "S"],
  dayNames: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  sheets: (n: number) => (n === 1 ? "1 sheet finished" : `${n} sheets finished`),
  card: "Prof Lakaz",
  starsIntro: "You earn three stars for every sheet that moves you up, and one for every sheet you try.",
};
