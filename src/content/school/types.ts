import type { Pic } from "@/content/steps/types";
import type { SchoolSubject } from "./info";

/** A question ready to show: options shuffled, with its answer for instant feedback. */
export type Ask = {
  key: string;
  /** Set for questions made on the spot: the numbers come from it. */
  seed: number | null;
  /** Title of the chapter it belongs to. */
  chapter: string;
  lang: "en" | "fr";
  q: string;
  /** Something shown big under the question: a sum, a sentence with a gap. */
  show?: string;
  pic?: Pic;
  passage?: { title: string; text: string };
  options: string[];
  right: string;
  why: string;
};
/** An answer sent for marking. */
export type Answer = { key: string; seed: number | null; picked: string };

/** One step of a chalkboard lesson. */
export type BoardStep =
  | { kind: "talk"; title: string; /** What is written on the board, piece by piece, in Markdown. */ lines: string[]; pic?: Pic; lang: "en" | "fr" }
  | { kind: "ask"; ask: Ask };

export type ChapterInfo = { id: string; grade: number; subject: SchoolSubject; title: string; summary: string; /** Which list it sits in on the subject page. */ group: "lesson" | "language" };

export const EVENT_KINDS = ["lesson", "practice", "paper", "game"] as const;
export type EventKind = (typeof EVENT_KINDS)[number];
/** One finished piece of work. The same shape is kept on the server (accounts) and in the browser (visitors). */
export type SchoolEvent = { kind: EventKind; grade: number; subject: SchoolSubject; chapter: string; title: string; right: number; total: number; xp: number; day: string };

/** Words for the spelling games: a word and what it means. */
export type GameWord = { w: string; m: string };
export type GameSet = { asks: Ask[]; words: GameWord[] };
