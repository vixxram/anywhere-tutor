import "server-only";
import type { PaperId } from "../info";
import { AA_WRITTEN } from "./aa";
import { AAA_WRITTEN } from "./aaa";
import { AFM_WRITTEN } from "./afm";
import { APM_WRITTEN } from "./apm";
import { ATX_WRITTEN } from "./atx";
import { FM_WRITTEN } from "./fm";
import { FR_WRITTEN } from "./fr";
import { parseWritten, type WrittenMock } from "./parse";
import { PM_WRITTEN } from "./pm";
import { SBL_WRITTEN } from "./sbl";
import { SBR_WRITTEN } from "./sbr";
import { TX_WRITTEN } from "./tx";

// The written mocks with their model answers. Server only: a learner gets the answers after handing in.

const TEXT: Partial<Record<PaperId, string>> = {
  pm: PM_WRITTEN, tx: TX_WRITTEN, fr: FR_WRITTEN, aa: AA_WRITTEN, fm: FM_WRITTEN,
  sbl: SBL_WRITTEN, sbr: SBR_WRITTEN, afm: AFM_WRITTEN, apm: APM_WRITTEN, atx: ATX_WRITTEN, aaa: AAA_WRITTEN,
};
const parsed = new Map<PaperId, WrittenMock[]>();

export const WRITTEN_PAPERS = Object.keys(TEXT) as PaperId[];

export function writtenMocks(paper: PaperId): WrittenMock[] {
  const text = TEXT[paper];
  if (!text) return [];
  let all = parsed.get(paper);
  if (!all) parsed.set(paper, (all = parseWritten(text)));
  return all;
}

export const writtenMock = (paper: PaperId, id: string) => writtenMocks(paper).find((m) => m.id === id) ?? null;
