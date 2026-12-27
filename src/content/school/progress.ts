// How a learner is doing, worked out the same way for an account (server) and a visitor (browser).
// Pure and client-safe.
import { levelFor, type SchoolSubject } from "./info";
import type { SchoolEvent } from "./types";

/** Answers on a chapter. Only about the latest 20 count, so a chapter can be mended. */
export type Topic = { title: string; right: number; total: number };
export type SchoolState = {
  events: SchoolEvent[];
  /** By "<grade>.<subject>.<chapter>". */
  topics: Record<string, Topic>;
  wrong: { key: string; seed: number | null }[];
};
export const EMPTY: SchoolState = { events: [], topics: {}, wrong: [] };
export const KEEP = { events: 400, wrong: 200 } as const;

const LATEST = 20;
export function addToTopic(t: Topic | undefined, title: string, right: boolean): Topic {
  const n = (t?.total ?? 0) + 1, r = (t?.right ?? 0) + (right ? 1 : 0);
  return n > LATEST ? { title, right: (r * LATEST) / n, total: LATEST } : { title, right: r, total: n };
}

/** The chapter part of a question key: "7.maths.algebra~2" and "7.maths.algebra.3" are both "7.maths.algebra". */
export const topicOf = (key: string) => key.split("~")[0].split(".").slice(0, 3).join(".");

const shift = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

/** Fewer answers than this say nothing about a chapter yet. */
const ENOUGH = 4;
export type WeakChapter = { grade: number; subject: SchoolSubject; chapter: string; title: string; percent: number };
export type Summary = {
  xp: number;
  level: ReturnType<typeof levelFor>;
  streak: number;
  best: number;
  right: number;
  total: number;
  /** The last seven days, oldest first. */
  week: { day: string; answered: number }[];
  subjects: { subject: SchoolSubject; right: number; total: number }[];
  weak: WeakChapter[];
  recent: SchoolEvent[];
};

/** `before`: totals of older events that are no longer in the list. */
export function summarise(s: SchoolState, today: string, before = { xp: 0, right: 0, total: 0, days: [] as string[] }): Summary {
  const days = [...new Set([...before.days, ...s.events.map((e) => e.day)])].sort();
  const has = new Set(days);
  let streak = 0;
  for (let d = has.has(today) ? today : shift(today, -1); has.has(d); d = shift(d, -1)) streak++;
  let best = 0, run = 0;
  days.forEach((d, i) => {
    run = i && shift(days[i - 1], 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
  });
  // Games mark themselves, so only marked work counts as questions answered.
  const marked = s.events.filter((e) => e.total > 0 && e.kind !== "game");
  const subjects = new Map<SchoolSubject, { right: number; total: number }>();
  for (const e of marked) {
    const x = subjects.get(e.subject) ?? { right: 0, total: 0 };
    subjects.set(e.subject, { right: x.right + e.right, total: x.total + e.total });
  }
  const xp = before.xp + s.events.reduce((n, e) => n + e.xp, 0);
  return {
    xp, level: levelFor(xp), streak, best,
    right: before.right + marked.reduce((n, e) => n + e.right, 0),
    total: before.total + marked.reduce((n, e) => n + e.total, 0),
    week: Array.from({ length: 7 }, (_, i) => shift(today, i - 6)).map((day) => ({ day, answered: marked.filter((e) => e.day === day).reduce((n, e) => n + e.total, 0) })),
    subjects: [...subjects].map(([subject, x]) => ({ subject, ...x })).sort((a, b) => b.total - a.total),
    weak: Object.entries(s.topics)
      .filter(([, t]) => t.total >= ENOUGH && t.right / t.total < 0.7)
      .map(([k, t]) => {
        const [grade, subject, chapter] = k.split(".");
        return { grade: Number(grade), subject: subject as SchoolSubject, chapter, title: t.title, percent: Math.round((t.right / t.total) * 100) };
      })
      .sort((a, b) => a.percent - b.percent)
      .slice(0, 8),
    recent: s.events.slice(-12).reverse(),
  };
}

/** Chapters whose lesson is finished, in one subject. */
export const lessonsDone = (s: SchoolState, grade: number, subject: SchoolSubject) =>
  new Set(s.events.filter((e) => e.kind === "lesson" && e.grade === grade && e.subject === subject).map((e) => e.chapter));
