// The hands-on themes of the Activity Hour, one for each unit. Large: server only.
import type { Theme } from "../types";
import { G3 } from "./g3";
import { G4 } from "./g4";
import { G5 } from "./g5";
import { G6 } from "./g6";
import { G7 } from "./g7";
import { G8 } from "./g8";
import { G1 } from "./g1";
import { G2 } from "./g2";
import { PP1 } from "./pp1";
import { PP2 } from "./pp2";

export const THEMES: Theme[][] = [];
THEMES[1] = PP2;
THEMES[0] = PP1;
THEMES[2] = G1;
THEMES[3] = G2;
THEMES[4] = G3;
THEMES[5] = G4;
THEMES[6] = G5;
THEMES[7] = G6;
THEMES[8] = G7;
THEMES[9] = G8;
