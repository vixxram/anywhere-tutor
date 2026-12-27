import type { PaperId } from "./info";

/** A question as shown in practice: options already shuffled, with the answer for instant feedback. */
export type Ask = { key: string; /** Set for calculation questions: the numbers come from it. */ seed: number | null; unit: string; unitTitle: string; q: string; options: string[]; right: string; why: string; /** The line of the lesson's notes behind the question, in Markdown. */ rule: string | null };
/** A mock exam question: no answer until the paper is handed in. */
export type MockAsk = Pick<Ask, "key" | "q" | "options">;
export type Answer = { key: string; seed: number | null; picked: string };
export const PRACTICE_MODES = ["mix", "due", "unit", "weak", "calc"] as const;
export type PracticeMode = (typeof PRACTICE_MODES)[number];
export type Episode = { id: string; paper: PaperId; code: string; unit: string; title: string; seconds: number; src: string; heard: boolean };
