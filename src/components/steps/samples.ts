// Sample questions for the public pages, taken from the real syllabus.
// Server side only: it pulls in the sheet engine. Pass the result to StepsDemo.
import { buildSheet, pathOf, type SheetKind } from "@/content/steps/engine";
import { LEVELS, levelName } from "@/content/steps/levels";
import { skillUnits } from "@/content/steps";
import { rng, type StepsSubject } from "@/content/steps/types";
import type { DemoItem } from "./demo";

const item = (level: number, subject: StepsSubject, kind: SheetKind, unit: number, seed: number): DemoItem => ({
  subject, level, levelName: LEVELS[level].name,
  q: buildSheet(level, subject, pathOf(subject).findIndex((s) => s.kind === kind && s.units[0] === unit), seed).questions[0],
});
/** A question of the abacus starting check: level, unit and skill as in the syllabus. */
const bead = (level: number, unit: number, skill: 0 | 1, seed: number): DemoItem => ({
  subject: "abacus", level, levelName: levelName("abacus", level), q: skillUnits("abacus")![level][unit].s[skill].g(rng(seed)),
});

/** The Prof Lakaz page: Maths, English and French. */
export const DEMOS: DemoItem[][] = [
  [item(0, "maths", "practise", 1, 3), item(3, "french", "words", 2, 5), item(4, "maths", "practise", 5, 8), item(2, "english", "build", 1, 4)],
  [item(1, "english", "words", 0, 6), item(6, "maths", "practise", 3, 2), item(5, "french", "grammar", 1, 9), item(9, "maths", "practise", 2, 7)],
];
/** The abacus starting check on the Prof Lakaz page. */
export const CHECKS: DemoItem[][] = [
  [bead(0, 1, 0, 11), bead(0, 3, 0, 4), bead(0, 7, 1, 9), bead(1, 10, 0, 5)],
  [bead(0, 2, 1, 21), bead(0, 9, 0, 14), bead(1, 1, 0, 3), bead(1, 11, 0, 8)],
];
/** The showcase on the home and parents pages: one question from each subject. */
export const SHOWCASE_DEMOS: DemoItem[][] = [
  [DEMOS[0][0], CHECKS[0][0], DEMOS[0][1], DEMOS[0][3]],
  [DEMOS[1][1], DEMOS[1][0], CHECKS[1][0], DEMOS[1][2]],
];
