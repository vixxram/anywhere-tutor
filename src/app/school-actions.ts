"use server";

import { z } from "zod";
import { currentUser } from "@/lib/auth";
import { saveWork } from "@/lib/school";
import { localToday } from "@/lib/time";
import { askFor, chapterOf, chaptersOf, drawAsks, gameSet, paperOf, shuffled } from "@/content/school";
import { isSubject, subjectInfo, XP, type SchoolSubject } from "@/content/school/info";
import { EVENT_KINDS, type Ask, type GameSet, type SchoolEvent } from "@/content/school/types";
import { PAPER } from "@/content/school/text";

// The Mauritian School is open to visitors, so these actions do not ask for an account. They only
// read the public content; what they store is stored for a signed-in student alone.

const Place = z.object({ grade: z.number().int().min(1).max(13), subject: z.custom<SchoolSubject>(isSubject, "Unknown subject") }).refine((p) => subjectInfo(p.subject).grades.includes(p.grade), "Not taught in this grade");
const AnswerSchema = z.object({ key: z.string().max(80), seed: z.number().int().positive().max(2 ** 31).nullable(), picked: z.string().max(400) });

/** Ten more questions on a chapter, or on the whole subject. */
export async function moreAsks(place: unknown, chapter: unknown, skip: unknown): Promise<Ask[]> {
  const { grade, subject } = Place.parse(place);
  const id = z.string().max(60).nullable().parse(chapter);
  const one = id ? chapterOf(grade, subject, id) : null;
  return drawAsks(one ? [one] : chaptersOf(grade, subject), 10, z.array(z.string().max(80)).max(200).parse(skip));
}

/** The questions a visitor got wrong, from the keys kept in their browser. */
export async function asksFor(items: unknown): Promise<Ask[]> {
  const list = z.array(z.object({ key: z.string().max(80), seed: z.number().int().positive().max(2 ** 31).nullable() })).max(200).parse(items);
  return shuffled(list).slice(0, 10).flatMap((i) => askFor(i.key, i.seed) ?? []);
}

export async function newGame(place: unknown): Promise<GameSet> {
  const { grade, subject } = Place.parse(place);
  return gameSet(grade, subject);
}

const WorkSchema = z.object({ kind: z.enum(EVENT_KINDS).exclude(["paper"]), chapter: z.string().max(60), answers: z.array(AnswerSchema).max(100) });

/** Store finished work for a signed-in student. Null for anyone else: their browser keeps it. */
export async function saveSchoolWork(place: unknown, work: unknown): Promise<SchoolEvent | null> {
  const { grade, subject } = Place.parse(place);
  const w = WorkSchema.parse(work);
  const user = await currentUser();
  return user?.role === "student" ? saveWork(user.id, { grade, subject, ...w }) : null;
}

export type PaperResult = { event: SchoolEvent; answers: (Ask & { picked: string | null })[] };

/** Mark an exam paper done on screen. Its answers are sent only now. */
export async function markPaper(place: unknown, number: unknown, picked: unknown): Promise<PaperResult | null> {
  const { grade, subject } = Place.parse(place);
  const n = z.number().int().min(1).max(10).parse(number);
  const picks = z.array(z.string().max(400).nullable()).max(100).parse(picked);
  const asks = paperOf(grade, subject, n);
  if (!asks.length) return null;
  const answers = asks.map((a, i) => ({ ...a, picked: picks[i] ?? null }));
  const user = await currentUser();
  const sent = answers.flatMap((a) => (a.picked === null ? [] : [{ key: a.key, seed: a.seed, picked: a.picked }]));
  const saved = user?.role === "student" ? saveWork(user.id, { kind: "paper", grade, subject, chapter: String(n), answers: sent }) : null;
  const right = answers.filter((a) => a.picked === a.right).length;
  return { answers, event: saved ?? { kind: "paper", grade, subject, chapter: String(n), title: PAPER.paper(n), right, total: asks.length, xp: right * XP.right, day: localToday() } };
}
