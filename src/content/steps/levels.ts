// The 15 school levels of Prof Lakaz, the 4 abacus levels, and how long a sheet usually takes at each. Safe to use in the browser.
import type { StepsSubject } from "./types";

export type LevelInfo = { i: number; id: string; name: string; ages: string };

export const LEVELS: LevelInfo[] = [
  { i: 0, id: "pp1", name: "Pre-primary 1", ages: "3 to 4" },
  { i: 1, id: "pp2", name: "Pre-primary 2", ages: "4 to 5" },
  ...Array.from({ length: 13 }, (_, g) => ({ i: g + 2, id: `g${g + 1}`, name: `Grade ${g + 1}`, ages: `${g + 5} to ${g + 6}` })),
];
export const LAST_LEVEL = LEVELS.length - 1;
/** The abacus course has its own ladder: a child starts at the bottom whatever their grade. */
export const ABACUS_LEVELS: LevelInfo[] = [
  { i: 0, id: "a1", name: "Level 1", ages: "5 and up" },
  { i: 1, id: "a2", name: "Level 2", ages: "6 and up" },
  { i: 2, id: "a3", name: "Level 3", ages: "7 and up" },
  { i: 3, id: "a4", name: "Level 4", ages: "8 and up" },
];
export const levelsOf = (s: StepsSubject) => (s === "abacus" ? ABACUS_LEVELS : LEVELS);
export const levelName = (s: StepsSubject, level: number) => levelsOf(s)[level].name;
export const lastLevel = (s: StepsSubject) => levelsOf(s).length - 1;
export const isLevel = (n: number, s: StepsSubject = "maths") => Number.isInteger(n) && n >= 0 && n <= lastLevel(s);
/**
 * How the place a child works at compares with the school grade. A child who starts Grade 3
 * should have Grade 2 behind them: working in Grade 3 is "at", the end of Grade 2 is "near".
 */
export type GradeMatch = { k: "ahead" | "at" | "near" | "below" | "far"; /** Whole levels above or below the grade. */ levels: number; /** Units of the level before the grade still to do. */ left: number };
export function gradeMatch(grade: number, level: number, unit: number): GradeMatch {
  if (level > grade) return { k: "ahead", levels: level - grade, left: 0 };
  if (level === grade) return { k: "at", levels: 0, left: 0 };
  if (level === grade - 1) return { k: unit >= 8 ? "near" : "below", levels: 0, left: 12 - unit };
  return { k: "far", levels: grade - level, left: 0 };
}

/** Where the level check of a new subject begins: one level below the grade, or the first abacus level. */
export const startLevel = (s: StepsSubject, grade: number) => (s === "abacus" ? 0 : Math.max(0, grade - 1));


/** The level most children of this age work at. */
export const levelForAge = (age: number) => Math.min(LAST_LEVEL, Math.max(0, age - 3));

/** Minutes a sheet usually takes, corrections included. */
const MINUTES = [5, 8, 10, 10, 12, 15, 15, 15, 20, 20, 20, 25, 25, 25, 25];
export const sheetMinutes = (level: number, s: StepsSubject = "maths") => (s === "abacus" ? 10 : MINUTES[level]);

export const STEPS_SUBJECTS: StepsSubject[] = ["maths", "english", "french", "abacus"];
/** The subjects that follow the school grades. The abacus is an extra with its own levels. */
export const SCHOOL_SUBJECTS: StepsSubject[] = ["maths", "english", "french"];
export const isStepsSubject = (s: unknown): s is StepsSubject => STEPS_SUBJECTS.includes(s as StepsSubject);

/** Sheets on each weekday, Monday first. */
type Days = [number, number, number, number, number, number, number];
export type PaceId = "light" | "standard" | "strong";
export const PACES: Record<PaceId, { name: string; blurb: string; days: Record<StepsSubject, Days> }> = {
  light: {
    name: "Light", blurb: "3 days a week. Good for a gentle start, or beside a full school week.",
    days: { maths: [1, 0, 1, 0, 1, 0, 0], english: [1, 0, 0, 0, 1, 0, 0], french: [0, 0, 1, 0, 1, 0, 0], abacus: [1, 0, 1, 0, 1, 0, 0] },
  },
  standard: {
    name: "Standard", blurb: "5 days a week. Covers one level in one school year.",
    days: { maths: [1, 1, 1, 1, 1, 0, 0], english: [1, 0, 1, 0, 1, 0, 0], french: [0, 1, 0, 1, 1, 0, 0], abacus: [1, 1, 1, 1, 1, 0, 0] },
  },
  strong: {
    name: "Strong", blurb: "6 days a week. For catching up or moving ahead.",
    days: { maths: [1, 1, 1, 1, 1, 1, 0], english: [1, 0, 1, 1, 0, 1, 0], french: [0, 1, 1, 0, 1, 1, 0], abacus: [1, 1, 1, 1, 1, 1, 0] },
  },
};
export const isPace = (p: unknown): p is PaceId => typeof p === "string" && Object.hasOwn(PACES, p);

export const perWeek = (pace: PaceId, s: StepsSubject) => PACES[pace].days[s].reduce((a, b) => a + b, 0);

/** Usual minutes a week for these subjects, each at its own level. */
export function weekMinutes(pace: PaceId, tracks: { subject: StepsSubject; level: number }[]): number {
  return tracks.reduce((n, t) => n + perWeek(pace, t.subject) * sheetMinutes(t.level, t.subject), 0);
}
/** "1 h 50 min", "50 min". */
export function hours(min: number): string {
  const m = Math.round(min / 5) * 5;
  const h = Math.floor(m / 60);
  return h ? (m % 60 ? `${h} h ${m % 60} min` : `${h} h`) : `${m} min`;
}
