// The ready-made home school programme, by age group, following the Mauritian
// school stages (Grade 6 to Grade 13).

import type { HsStage } from "./types";
import { upperPrimary } from "./grade-6";
import { lowerSecondary } from "./grades-7-9";
import { upperSecondary } from "./grades-10-11";
import { hsc } from "./grades-12-13";

export const STAGES: HsStage[] = [upperPrimary, lowerSecondary, upperSecondary, hsc];

export function stageForGrade(grade: number): HsStage | undefined {
  return STAGES.find((s) => s.grades.includes(grade));
}

export * from "./types";
