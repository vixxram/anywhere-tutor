// The 15 levels of Daily Steps and how long a sheet usually takes at each. Safe to use in the browser.
import type { StepsSubject } from "./types";

export type LevelInfo = { i: number; id: string; name: string; ages: string };

export const LEVELS: LevelInfo[] = [
  { i: 0, id: "pp1", name: "Pre-primary 1", ages: "3 to 4" },
  { i: 1, id: "pp2", name: "Pre-primary 2", ages: "4 to 5" },
  ...Array.from({ length: 13 }, (_, g) => ({ i: g + 2, id: `g${g + 1}`, name: `Grade ${g + 1}`, ages: `${g + 5} to ${g + 6}` })),
];
export const LAST_LEVEL = LEVELS.length - 1;
export const isLevel = (n: number) => Number.isInteger(n) && n >= 0 && n <= LAST_LEVEL;

/** The level most children of this age work at. */
export const levelForAge = (age: number) => Math.min(LAST_LEVEL, Math.max(0, age - 3));

/** Minutes a sheet usually takes, corrections included. */
const MINUTES = [5, 8, 10, 10, 12, 15, 15, 15, 20, 20, 20, 25, 25, 25, 25];
export const sheetMinutes = (level: number) => MINUTES[level];

export const STEPS_SUBJECTS: StepsSubject[] = ["maths", "english", "french"];
export const isStepsSubject = (s: unknown): s is StepsSubject => STEPS_SUBJECTS.includes(s as StepsSubject);

/** Sheets on each weekday, Monday first. */
type Days = [number, number, number, number, number, number, number];
export type PaceId = "light" | "standard" | "strong";
export const PACES: Record<PaceId, { name: string; blurb: string; days: Record<StepsSubject, Days> }> = {
  light: {
    name: "Light", blurb: "3 days a week. Good for a gentle start, or beside a full school week.",
    days: { maths: [1, 0, 1, 0, 1, 0, 0], english: [1, 0, 0, 0, 1, 0, 0], french: [0, 0, 1, 0, 1, 0, 0] },
  },
  standard: {
    name: "Standard", blurb: "5 days a week. Covers one level in one school year.",
    days: { maths: [1, 1, 1, 1, 1, 0, 0], english: [1, 0, 1, 0, 1, 0, 0], french: [0, 1, 0, 1, 1, 0, 0] },
  },
  strong: {
    name: "Strong", blurb: "6 days a week. For catching up or moving ahead.",
    days: { maths: [1, 1, 1, 1, 1, 1, 0], english: [1, 0, 1, 1, 0, 1, 0], french: [0, 1, 1, 0, 1, 1, 0] },
  },
};
export const isPace = (p: unknown): p is PaceId => typeof p === "string" && Object.hasOwn(PACES, p);

export const perWeek = (pace: PaceId, s: StepsSubject) => PACES[pace].days[s].reduce((a, b) => a + b, 0);

/** Usual minutes a week for these subjects, each at its own level. */
export function weekMinutes(pace: PaceId, tracks: { subject: StepsSubject; level: number }[]): number {
  return tracks.reduce((n, t) => n + perWeek(pace, t.subject) * sheetMinutes(t.level), 0);
}
/** "1 h 50 min", "50 min". */
export function hours(min: number): string {
  const m = Math.round(min / 5) * 5;
  const h = Math.floor(m / 60);
  return h ? (m % 60 ? `${h} h ${m % 60} min` : `${h} h`) : `${m} min`;
}
