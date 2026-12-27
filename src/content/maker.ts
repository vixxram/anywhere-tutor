// The maker: turns a topic's notes (or pages a tutor uploads) into a draft quiz, card
// set or worksheet. The tutor checks and edits every draft before learners see it.
// Types and wording only, so both the server and the editor can import it.

export type MakerKind = "quiz" | "cards" | "worksheet";

export type QuizItem = { prompt: string; options: string[]; correct: number; explanation: string };
export type CardItem = { front: string; back: string };
export type WorksheetItemKind = "short" | "long" | "choice" | "truefalse" | "gap";
export type WorksheetItem = { kind: WorksheetItemKind; prompt: string; options: string[]; marks: number; answer: string };
export type WorksheetSection = { title: string; instructions: string; items: WorksheetItem[] };

export type QuizBody = { questions: QuizItem[] };
export type CardsBody = { cards: CardItem[] };
export type WorksheetBody = { intro: string; sections: WorksheetSection[] };
export type MakerBody = QuizBody | CardsBody | WorksheetBody;

export const MAKER_KINDS: { id: MakerKind; label: string; blurb: string; icon: string; unit: string; min: number; max: number; usual: number }[] = [
  { id: "quiz", label: "Quiz", blurb: "Multiple choice, marked at once", icon: "bolt", unit: "questions", min: 3, max: 30, usual: 10 },
  { id: "cards", label: "Flashcards", blurb: "Question on the front, answer on the back", icon: "cards", unit: "cards", min: 5, max: 40, usual: 15 },
  { id: "worksheet", label: "Worksheet", blurb: "To print or share, with an answer sheet for you", icon: "file", unit: "questions", min: 4, max: 30, usual: 12 },
];

export const makerKind = (id: string) => MAKER_KINDS.find((k) => k.id === id) ?? MAKER_KINDS[0];

export const DIFFICULTIES = [
  { id: "easy", label: "Easier", rule: "Mostly recall and simple understanding, for a learner meeting this for the first time." },
  { id: "mixed", label: "Mixed", rule: "Start with recall, then understanding, then application; about a third of each." },
  { id: "hard", label: "Exam level", rule: "Application and analysis at the standard of the final examination, with plausible wrong options based on common mistakes." },
] as const;
export type Difficulty = (typeof DIFFICULTIES)[number]["id"];

export const ITEM_KINDS: { id: WorksheetItemKind; label: string }[] = [
  { id: "short", label: "Short answer" },
  { id: "long", label: "Long answer" },
  { id: "choice", label: "Multiple choice" },
  { id: "truefalse", label: "True or false" },
  { id: "gap", label: "Fill the gap" },
];

/** Blank lines to print under a question of each kind. */
export const ANSWER_LINES: Record<WorksheetItemKind, number> = { short: 2, long: 7, choice: 0, truefalse: 0, gap: 0 };

export const MAKER_TEXT = {
  title: "Make a quiz, cards or a worksheet",
  intro: "Choose a topic or upload your own pages, and a draft is written for you from that material only. You check it, change what you like, and only then share it.",
  off: "Automatic drafts are not switched on yet. You can still start from a blank page below.",
  making: "Writing your draft. This usually takes under a minute; you can leave this page and come back.",
  check: "Check every line before you share it. Nothing here is visible to learners yet.",
  flags: "These names are not in your notes for this topic. Check or remove them:",
  failed: "The draft could not be made.",
  leave: "You have changes that are not saved yet.",
};

/** The empty body for a kind, when a tutor starts from a blank page. */
export function blankBody(kind: MakerKind): MakerBody {
  if (kind === "quiz") return { questions: [{ prompt: "", options: ["", "", "", ""], correct: 0, explanation: "" }] };
  if (kind === "cards") return { cards: [{ front: "", back: "" }, { front: "", back: "" }] };
  return { intro: "", sections: [{ title: "Section A", instructions: "", items: [{ kind: "short", prompt: "", options: [], marks: 2, answer: "" }] }] };
}

/** How many questions or cards a body holds. */
export function bodyCount(kind: MakerKind, body: MakerBody): number {
  if (kind === "quiz") return (body as QuizBody).questions?.length ?? 0;
  if (kind === "cards") return (body as CardsBody).cards?.length ?? 0;
  return ((body as WorksheetBody).sections ?? []).reduce((n, s) => n + s.items.length, 0);
}

export function worksheetMarks(body: WorksheetBody): number {
  return body.sections.reduce((n, s) => n + s.items.reduce((m, i) => m + i.marks, 0), 0);
}
