import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { recordStudyDay } from "./learning";
import { localToday } from "./time";
import { askFor, chapterOf, chapterOfKey, paperOf } from "@/content/school";
import { gameOf } from "@/content/school/games";
import { XP, type SchoolSubject } from "@/content/school/info";
import { addToTopic, KEEP, summarise, type SchoolState, type Summary, type Topic } from "@/content/school/progress";
import { PAPER, PROGRESS } from "@/content/school/text";
import type { Answer, EventKind, SchoolEvent } from "@/content/school/types";

// The Mauritian School: work done by a signed-in student. No AI: the server marks from the
// content, never from the browser. Visitors are never stored here.

export type Work = { kind: EventKind; grade: number; subject: SchoolSubject; /** A chapter, "" for a mix, the number of a paper, or a game. */ chapter: string; answers: Answer[] };

/** The option picked is right for this question. Null if there is no such question. */
export function isRightAnswer(a: Answer): boolean | null {
  const q = askFor(a.key, a.seed, (x) => [...x]);
  return q && q.right === a.picked;
}

/** Mark finished work and store it. */
export function saveWork(userId: number, w: Work): SchoolEvent | null {
  const chapter = chapterOf(w.grade, w.subject, w.chapter);
  const title = w.kind === "game" ? gameOf(w.chapter)?.name : w.kind === "paper" ? PAPER.paper(Number(w.chapter)) : (chapter?.title ?? (w.chapter ? null : PROGRESS.all));
  if (!title || (w.kind === "lesson" && !chapter)) return null;
  const marked = w.answers.flatMap((a) => {
    const right = isRightAnswer(a);
    return right === null ? [] : [{ ...a, right }];
  });
  if (!marked.length && (w.kind === "practice" || w.kind === "paper")) return null;
  const total = w.kind === "paper" ? paperOf(w.grade, w.subject, Number(w.chapter)).length : marked.length;
  if (w.kind === "paper" && !total) return null;
  const right = Math.min(total, marked.filter((m) => m.right).length);
  const event: SchoolEvent = {
    kind: w.kind, grade: w.grade, subject: w.subject, chapter: w.chapter, title, right, total, day: localToday(),
    xp: w.kind === "game" ? XP.game : right * XP.right + (w.kind === "lesson" ? XP.lesson : 0),
  };
  const d = getDb();
  d.exec("BEGIN");
  try {
    d.prepare("INSERT INTO school_events (user_id, kind, grade, subject, chapter, title, right, total, xp, day) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .run(userId, event.kind, event.grade, event.subject, event.chapter, event.title, event.right, event.total, event.xp, event.day);
    for (const m of marked) {
      const c = chapterOfKey(m.key)!;
      const topic = `${c.grade}.${c.subject}.${c.id}`;
      const t = addToTopic(d.prepare("SELECT title, right, total FROM school_topics WHERE user_id = ? AND topic = ?").get(userId, topic) as Topic | undefined, c.title, m.right);
      d.prepare("INSERT INTO school_topics (user_id, topic, title, right, total) VALUES (?, ?, ?, ?, ?) ON CONFLICT (user_id, topic) DO UPDATE SET title = excluded.title, right = excluded.right, total = excluded.total")
        .run(userId, topic, t.title, t.right, t.total);
      if (m.right) d.prepare("DELETE FROM school_wrong WHERE user_id = ? AND qkey = ?").run(userId, m.key);
      else d.prepare("INSERT OR REPLACE INTO school_wrong (user_id, qkey, seed) VALUES (?, ?, ?)").run(userId, m.key, m.seed);
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  recordStudyDay(userId);
  return event;
}

export async function schoolState(userId: number): Promise<SchoolState> {
  await connection();
  const d = getDb();
  const events = d.prepare("SELECT kind, grade, subject, chapter, title, right, total, xp, day FROM school_events WHERE user_id = ? ORDER BY id DESC LIMIT ?").all(userId, KEEP.events) as SchoolEvent[];
  const topics = d.prepare("SELECT topic, title, right, total FROM school_topics WHERE user_id = ?").all(userId) as (Topic & { topic: string })[];
  const wrong = d.prepare("SELECT qkey AS key, seed FROM school_wrong WHERE user_id = ? ORDER BY rowid DESC LIMIT ?").all(userId, KEEP.wrong) as SchoolState["wrong"];
  return {
    events: events.reverse().map((e) => ({ ...e })),
    topics: Object.fromEntries(topics.map((t) => [t.topic, { title: t.title, right: t.right, total: t.total }])),
    wrong: wrong.map((w) => ({ ...w })),
  };
}

export async function schoolSummary(userId: number): Promise<Summary> {
  const state = await schoolState(userId);
  // Everything ever done, less what the list above already holds.
  const d = getDb();
  const all = d.prepare("SELECT COALESCE(SUM(xp), 0) AS xp, COALESCE(SUM(CASE WHEN kind <> 'game' THEN right END), 0) AS right, COALESCE(SUM(CASE WHEN kind <> 'game' THEN total END), 0) AS total FROM school_events WHERE user_id = ?").get(userId) as { xp: number; right: number; total: number };
  const days = (d.prepare("SELECT DISTINCT day FROM school_events WHERE user_id = ?").all(userId) as { day: string }[]).map((r) => r.day);
  const listed = summarise(state, localToday());
  return summarise(state, localToday(), { xp: all.xp - listed.xp, right: all.right - listed.right, total: all.total - listed.total, days });
}

/** Lessons finished in a subject, for the ticks on its page. All of them, however long ago. */
export async function finishedLessons(userId: number, grade: number, subject: SchoolSubject): Promise<string[]> {
  await connection();
  return (getDb().prepare("SELECT DISTINCT chapter FROM school_events WHERE user_id = ? AND kind = 'lesson' AND grade = ? AND subject = ?").all(userId, grade, subject) as { chapter: string }[]).map((r) => r.chapter);
}
