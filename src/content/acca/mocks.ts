// The numbered mock exams of a paper: ten for ACCA, up to twenty for the other professional exams. Each one is always the same set of questions, and no
// written question is in two of them. Calculation questions may come back, with other numbers.
// Adding questions to a paper changes which mock they fall in; mocks already started keep theirs.

import { CALCS } from "./calc";
import { isExam } from "../exams/info";
import type { PaperId } from "./info";

/** An ACCA paper has this many. */
const MOCKS = 10;
export const MOST_MOCKS = 20;
export const MOCK_SIZE = 25;
/** The ACCA papers with enough questions for ten mocks. */
const NUMBERED: readonly PaperId[] = ["bt", "ma", "fa", "lw", "pm", "tx", "fr", "aa", "fm"];
export const hasNumberedMocks = (paper: PaperId) => NUMBERED.includes(paper) || isExam(paper);
/** At most this many calculation questions in a mock. */
const MOST_CALCS = 6;

export type MockKey = { key: string; seed: number | null };

const hash = (text: string) => [...text].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
/** The same order every time: by a hash of the key. */
const mixed = (keys: string[], salt: string) => keys.map((k) => ({ k, h: hash(`${salt}/${k}/${salt}`) })).sort((a, b) => a.h - b.h || a.k.localeCompare(b.k)).map((x) => x.k);

/** All the numbered mocks. `units` holds the keys of the written questions of each lesson. */
export function numberedMocks(paper: PaperId, units: string[][], calcs: string[]): MockKey[][] {
  const written = units.flatMap((u) => mixed(u, paper));
  // The other exams have their whole syllabus: as many mocks as the questions allow, with room for some calculations.
  const room = MOCK_SIZE - Math.min(MOST_CALCS, calcs.length);
  const count = isExam(paper) ? Math.min(MOST_MOCKS, Math.floor(written.length / room)) : MOCKS;
  const each = isExam(paper) ? room : Math.min(MOCK_SIZE, Math.floor(written.length / count));
  const sums = Math.min(MOCK_SIZE - each, MOST_CALCS, calcs.length);
  const asked = new Set<string>();
  return Array.from({ length: count }, (_, m) => {
    // Dealing the lessons out like cards gives every mock a fair share of each lesson.
    const own: MockKey[] = written.filter((_, i) => i % count === m).slice(0, each).map((key) => ({ key, seed: null }));
    for (let i = 0; i < sums; i++) {
      const key = calcs[(m * sums + i) % calcs.length];
      let seed = 1 + (hash(`${key}#${m}`) % 2147000000);
      for (let tries = 0; asked.has(CALCS[key](seed).q) && tries < 100; tries++) seed++;
      asked.add(CALCS[key](seed).q);
      own.push({ key, seed });
    }
    const order = mixed(own.map((k) => k.key), `${paper}${m}`);
    return own.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  });
}
