// The whole Prof Lakaz syllabus: 3 school subjects of 15 levels and the abacus course of 4, 12 units a level.
// Large: import it on the server only, never from a client component.
import type { LanguageUnit, MathsUnit, StepsSubject } from "./types";
import * as me from "./maths/levels-early";
import * as ms from "./maths/levels-senior";
import * as ee from "./english/early";
import * as em from "./english/middle";
import * as es from "./english/senior";
import * as fe from "./french/early";
import * as fm from "./french/middle";
import * as fs from "./french/senior";
import { ABACUS } from "./abacus/levels";

export const MATHS: MathsUnit[][] = [me.PP1, me.PP2, me.G1, me.G2, me.G3, me.G4, me.G5, me.G6, ms.G7, ms.G8, ms.G9, ms.G10, ms.G11, ms.G12, ms.G13];
export const LANGUAGES: Record<"english" | "french", LanguageUnit[][]> = {
  english: [ee.PP1, ee.PP2, ee.G1, ee.G2, ee.G3, em.G4, em.G5, em.G6, em.G7, em.G8, es.G9, es.G10, es.G11, es.G12, es.G13],
  french: [fe.PP1, fe.PP2, fe.G1, fe.G2, fe.G3, fe.G4, fe.G5, fm.G6, fm.G7, fm.G8, fm.G9, fs.G10, fs.G11, fs.G12, fs.G13],
};

/** Subjects made of skills with question makers (maths, abacus), and their units. */
export const skillUnits = (s: StepsSubject): MathsUnit[][] | null => (s === "maths" ? MATHS : s === "abacus" ? ABACUS : null);

export type UnitInfo = { title: string; tip: string; /** What the unit teaches, in short lines. */ points: string[] };

/** A unit as shown to parents. */
export function unitInfo(level: number, subject: StepsSubject, unit: number): UnitInfo {
  const skills = skillUnits(subject);
  if (skills) {
    const u = skills[level][unit];
    return { title: u.t, tip: u.tip, points: u.s.map((s) => `${s.t}: ${s.e}`) };
  }
  const u = LANGUAGES[subject as "english" | "french"][level][unit];
  return { title: u.t, tip: u.tip, points: [`Words: ${u.w.map((w) => w.split("=")[0]).join(", ")}`, u.rule, `Reading: ${u.r.t}`] };
}
