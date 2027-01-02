import "server-only";
import { AA } from "./papers/aa";
import { AAA } from "./papers/aaa";
import { AFM } from "./papers/afm";
import { APM } from "./papers/apm";
import { ATX } from "./papers/atx";
import { BT } from "./papers/bt";
import { FA } from "./papers/fa";
import { FM } from "./papers/fm";
import { FR } from "./papers/fr";
import { LW } from "./papers/lw";
import { MA } from "./papers/ma";
import { PM } from "./papers/pm";
import { SBL } from "./papers/sbl";
import { SBR } from "./papers/sbr";
import { TX } from "./papers/tx";
import { AA_MORE } from "./more/aa";
import { BT_MORE } from "./more/bt";
import { FA_MORE } from "./more/fa";
import { FM_MORE } from "./more/fm";
import { FR_MORE } from "./more/fr";
import { LW_MORE } from "./more/lw";
import { MA_MORE } from "./more/ma";
import { PM_MORE } from "./more/pm";
import { TX_MORE } from "./more/tx";
import { parseMore, parsePaper, type Unit } from "./parse";
import { CALCS } from "./calc";
import { ACCA_PAPERS, isPaper, paperInfo, type PaperId, type PaperInfo } from "./info";
import { SKILL_TEXT } from "../skills/courses";
import { EXAMS } from "../exams/info";
import { EXAM_MORE, EXAM_TEXT } from "../exams/papers";
import { hasNumberedMocks, numberedMocks, type MockKey } from "./mocks";
import { ruleFor } from "./rule";
import recorded from "../../../public/acca/audio/index.json";
import type { Ask, Episode } from "./types";

// All the lessons, questions and podcast episodes. Server only: it is large, and it holds the answers.

const TEXT: Record<PaperId, string> = { bt: BT, ma: MA, fa: FA, lw: LW, pm: PM, tx: TX, fr: FR, aa: AA, fm: FM, sbl: SBL, sbr: SBR, afm: AFM, apm: APM, atx: ATX, aaa: AAA, ...EXAM_TEXT, ...SKILL_TEXT };
const MORE: Partial<Record<PaperId, string>> = { bt: BT_MORE, ma: MA_MORE, fa: FA_MORE, lw: LW_MORE, pm: PM_MORE, tx: TX_MORE, fr: FR_MORE, aa: AA_MORE, fm: FM_MORE, ...EXAM_MORE };
const parsed = new Map<PaperId, Unit[]>();

export function unitsOf(paper: PaperId): Unit[] {
  let units = parsed.get(paper);
  if (!units) {
    const more = parseMore(paper, MORE[paper] ?? "");
    units = parsePaper(paper, TEXT[paper]).map((u) => ({ ...u, questions: [...u.questions, ...(more.get(u.id) ?? [])] }));
    parsed.set(paper, units);
  }
  return units;
}
export const unitOf = (paper: PaperId, id: string): Unit | undefined => unitsOf(paper).find((u) => u.id === id);

/** Every key a learner can meet in a paper. A "~" marks a calculation question, whose numbers change each time. */
/** `within` is a lesson ("a1") or a whole part of the syllabus ("a", see ../exams/areas.ts). */
export function keysOf(paper: PaperId, within?: string): string[] {
  const part = within?.length === 1;
  return [
    ...unitsOf(paper).filter((u) => !within || (part ? u.id[0] === within : u.id === within)).flatMap((u) => u.questions.map((q) => q.key)),
    ...Object.keys(CALCS).filter((k) => k.startsWith(`${paper}.${within ?? ""}${within && !part ? "~" : ""}`)),
  ];
}

const mockSets = new Map<PaperId, MockKey[][]>();
/** The numbered mocks of a paper, or none if it has too few questions for them. */
export function mocksOf(paper: PaperId): MockKey[][] {
  if (!hasNumberedMocks(paper)) return [];
  let sets = mockSets.get(paper);
  if (!sets) mockSets.set(paper, (sets = numberedMocks(paper, unitsOf(paper).map((u) => u.questions.map((q) => q.key)), keysOf(paper).filter(isCalc))));
  return sets;
}

export const isCalc = (key: string) => key.includes("~");
export const hasCalcs = (paper: PaperId) => Object.keys(CALCS).some((k) => k.startsWith(`${paper}.`));
export const paperOfKey = (key: string) => key.split(".")[0];
export const unitOfKey = (key: string) => key.split(/[.~]/)[1];

/** The question behind a key, with options[0] the right one, or null if the key is unknown. */
export function questionFor(key: string, seed: number | null): { q: string; options: string[]; why: string } | null {
  if (isCalc(key)) return Object.hasOwn(CALCS, key) && seed !== null ? CALCS[key](seed) : null;
  const paper = paperOfKey(key);
  return isPaper(paper) ? unitOf(paper, unitOfKey(key))?.questions.find((q) => q.key === key) ?? null : null;
}

export function shuffled<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A question ready to show, with its answer. Calculation questions get fresh numbers unless a seed is given. */
export function askFor(key: string, seed?: number | null): Ask | null {
  const s = isCalc(key) ? seed ?? 1 + Math.floor(Math.random() * 2 ** 31) : null;
  const q = questionFor(key, s);
  if (!q) return null;
  const unit = unitOf(paperOfKey(key) as PaperId, unitOfKey(key));
  return { key, seed: s, unit: unit?.id ?? "", unitTitle: unit?.title ?? "", q: q.q, options: shuffled(q.options), right: q.options[0], why: q.why, rule: unit ? ruleFor(unit.notes, q) : null };
}

const audio = recorded as Record<string, { mark: string; seconds: number }>;

/** The recorded podcast episodes of a paper, in order. */
export function episodesOf(paper: PaperId, heard: Set<string> = new Set()): Episode[] {
  return unitsOf(paper).flatMap((u) => {
    const id = `${paper}-${u.id}`;
    const r = audio[id];
    return r ? [{ id, paper, code: paperInfo(paper).code, unit: u.id, title: u.title, seconds: Math.round(r.seconds), src: `/acca/audio/${id}.mp3?v=${r.mark.slice(0, 8)}`, heard: heard.has(id) }] : [];
  });
}

/** Totals for the public pages, counted from the content so they stay true. */
const totals = (papers: PaperInfo[]) => {
  const units = papers.flatMap((p) => unitsOf(p.id));
  const episodes = papers.flatMap((p) => episodesOf(p.id));
  return {
    papers: papers.length,
    lessons: units.length,
    questions: units.reduce((n, u) => n + u.questions.length, 0),
    calcs: papers.flatMap((p) => keysOf(p.id)).filter(isCalc).length,
    episodes: episodes.length,
    hours: Math.round((episodes.reduce((n, e) => n + e.seconds, 0) / 3600) * 10) / 10,
  };
};
export const accaTotals = () => totals(ACCA_PAPERS);
export const examTotals = () => totals(EXAMS);
