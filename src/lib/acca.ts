import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { addDays, recordStudyDay } from "./learning";
import { localToday, nowMs } from "./time";
import { askFor, isCalc, keysOf, paperOfKey, questionFor, shuffled, unitOf, unitOfKey, unitsOf } from "@/content/acca";
import { isPaper, paperInfo, PAPERS, type PaperId } from "@/content/acca/info";
import type { Answer, Ask, MockAsk, PracticeMode } from "@/content/acca/types";

// The ACCA school: practice with spaced review, timed mocks, podcast progress. No AI: every
// question and answer is in the content, and the server marks from it, never from the browser.

const SET = 10;
/** Days until a question comes back after 1, 2, 3... right answers in a row. */
const REVIEW_DAYS = [2, 5, 14, 30, 60];

export type MyPaper = { paper: PaperId; exam_on: string | null };

/** Whether this learner has opened the ACCA school. */
export function hasAcca(userId: number): boolean {
  return Boolean(getDb().prepare("SELECT 1 FROM acca_learners WHERE user_id = ?").get(userId));
}

/** True when the ACCA school is all this student uses: no tutor's course. */
export async function isAccaOnly(userId: number): Promise<boolean> {
  await connection();
  return hasAcca(userId) && !getDb().prepare("SELECT 1 FROM enrolments WHERE user_id = ? AND status = 'active'").get(userId);
}

export function openAcca(userId: number) {
  getDb().prepare("INSERT OR IGNORE INTO acca_learners (user_id) VALUES (?)").run(userId);
}

export async function myPapers(userId: number): Promise<MyPaper[]> {
  await connection();
  const rows = getDb().prepare("SELECT paper, exam_on FROM acca_papers WHERE user_id = ?").all(userId) as MyPaper[];
  return PAPERS.flatMap((p) => rows.filter((r) => r.paper === p.id).map((r) => ({ ...r })));
}

/** Set the papers a learner studies. Results for papers taken off the list are kept. */
export function setPapers(userId: number, papers: PaperId[]) {
  const d = getDb();
  d.exec("BEGIN");
  try {
    openAcca(userId);
    for (const p of PAPERS) {
      if (papers.includes(p.id)) d.prepare("INSERT OR IGNORE INTO acca_papers (user_id, paper) VALUES (?, ?)").run(userId, p.id);
      else d.prepare("DELETE FROM acca_papers WHERE user_id = ? AND paper = ?").run(userId, p.id);
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

export function setExamDate(userId: number, paper: PaperId, examOn: string | null) {
  openAcca(userId);
  getDb()
    .prepare("INSERT INTO acca_papers (user_id, paper, exam_on) VALUES (?, ?, ?) ON CONFLICT (user_id, paper) DO UPDATE SET exam_on = excluded.exam_on")
    .run(userId, paper, examOn);
}

type Item = { qkey: string; streak: number; last_correct: number; due_on: string };
function itemsOf(userId: number, paper: PaperId): Map<string, Item> {
  const rows = getDb().prepare("SELECT qkey, streak, last_correct, due_on FROM acca_items WHERE user_id = ? AND paper = ?").all(userId, paper) as Item[];
  return new Map(rows.map((r) => [r.qkey, r]));
}

/**
 * The next questions to practise. "mix" and "unit" take what is due, then new questions, then
 * the ones seen longest ago, so practice never runs out.
 */
export async function practiceSet(userId: number, papers: PaperId[], mode: PracticeMode, unit?: string, skip: string[] = []): Promise<Ask[]> {
  await connection();
  const today = localToday();
  const due: string[] = [], wrong: string[] = [], fresh: string[] = [], fine: { key: string; due: string }[] = [];
  for (const paper of papers) {
    const items = itemsOf(userId, paper);
    for (const key of keysOf(paper, unit)) {
      const it = items.get(key);
      if (!it) fresh.push(key);
      else {
        if (!it.last_correct) wrong.push(key);
        if (it.due_on <= today) due.push(key);
        else fine.push({ key, due: it.due_on });
      }
    }
  }
  const later = fine.sort((a, b) => a.due.localeCompare(b.due)).map((f) => f.key);
  const order =
    mode === "due" ? shuffled(due)
    : mode === "weak" ? shuffled(wrong)
    : mode === "calc" ? shuffled([...due, ...fresh, ...later].filter(isCalc))
    : [...shuffled(due).slice(0, unit ? SET : SET - 3), ...shuffled(fresh), ...shuffled(due).slice(unit ? SET : SET - 3), ...later];
  const seen = new Set(skip);
  const unique = [...new Set(order)];
  // Questions from the last set go to the back; calculations may repeat, as their numbers change.
  const picked = [...unique.filter((k) => !seen.has(k)), ...(mode === "due" || mode === "weak" ? [] : unique.filter((k) => seen.has(k)))].slice(0, SET);
  return shuffled(picked).flatMap((k) => askFor(k) ?? []);
}

/** Mark and store practice answers. Unknown questions are ignored. */
export function saveAnswers(userId: number, answers: Answer[]) {
  const d = getDb();
  const today = localToday();
  let saved = 0;
  d.exec("BEGIN");
  try {
    for (const a of answers) {
      const q = questionFor(a.key, a.seed);
      if (!q) continue;
      store(userId, a.key, q.options[0] === a.picked, today);
      saved++;
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  if (saved) {
    openAcca(userId);
    recordStudyDay(userId);
  }
}

function store(userId: number, key: string, correct: boolean, today: string) {
  const d = getDb();
  const paper = paperOfKey(key), unit = unitOfKey(key);
  d.prepare("INSERT INTO acca_answers (user_id, paper, unit, qkey, correct, day) VALUES (?, ?, ?, ?, ?, ?)").run(userId, paper, unit, key, correct ? 1 : 0, today);
  const was = d.prepare("SELECT streak, due_on FROM acca_items WHERE user_id = ? AND qkey = ?").get(userId, key) as { streak: number; due_on: string } | undefined;
  // Answering again before it is due does not push it further away.
  const early = was && was.streak > 0 && was.due_on > today;
  const streak = correct ? (early ? was.streak : (was?.streak ?? 0) + 1) : 0;
  const due = correct ? (early ? was.due_on : addDays(today, REVIEW_DAYS[Math.min(streak, REVIEW_DAYS.length) - 1])) : today;
  d.prepare(
    `INSERT INTO acca_items (user_id, qkey, paper, unit, streak, last_correct, due_on) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT (user_id, qkey) DO UPDATE SET streak = excluded.streak, last_correct = excluded.last_correct, due_on = excluded.due_on`,
  ).run(userId, key, paper, unit, streak, correct ? 1 : 0, due);
}

export type UnitProgress = { id: string; title: string; summary: string; total: number; seen: number; right: number };
export type PaperProgress = { paper: PaperId; units: UnitProgress[]; total: number; right: number; due: number; wrong: number };

export async function paperProgress(userId: number, paper: PaperId): Promise<PaperProgress> {
  await connection();
  const items = itemsOf(userId, paper);
  const today = localToday();
  const units = unitsOf(paper).map((u) => {
    const keys = keysOf(paper, u.id);
    const mine = keys.flatMap((k) => items.get(k) ?? []);
    return { id: u.id, title: u.title, summary: u.summary, total: keys.length, seen: mine.length, right: mine.filter((i) => i.last_correct).length };
  });
  const all = keysOf(paper).flatMap((k) => items.get(k) ?? []);
  return {
    paper, units,
    total: units.reduce((n, u) => n + u.total, 0),
    right: units.reduce((n, u) => n + u.right, 0),
    due: all.filter((i) => i.due_on <= today).length,
    wrong: all.filter((i) => !i.last_correct).length,
  };
}

export async function answeredToday(userId: number): Promise<number> {
  await connection();
  return (getDb().prepare("SELECT COUNT(*) AS n FROM acca_answers WHERE user_id = ? AND day = ?").get(userId, localToday()) as { n: number }).n;
}

// ---------- Podcast ----------

export async function heardEpisodes(userId: number): Promise<Set<string>> {
  await connection();
  return new Set((getDb().prepare("SELECT episode FROM acca_listens WHERE user_id = ?").all(userId) as { episode: string }[]).map((r) => r.episode));
}

export function markHeard(userId: number, episode: string) {
  const [paper, unit] = episode.split("-");
  if (!isPaper(paper) || !unitOf(paper, unit ?? "")) return;
  getDb().prepare("INSERT OR IGNORE INTO acca_listens (user_id, episode) VALUES (?, ?)").run(userId, episode);
  recordStudyDay(userId);
}

// ---------- Mock exams ----------

type MockItem = { key: string; seed: number | null; options: string[] };
type MockRow = { id: number; user_id: number; paper: PaperId; minutes: number; questions: string; picked: string | null; score: number | null; total: number; started_at: string; finished_at: string | null };
export type MockSummary = Pick<MockRow, "id" | "paper" | "minutes" | "score" | "total" | "started_at" | "finished_at">;

export async function myMocks(userId: number): Promise<MockSummary[]> {
  await connection();
  return (getDb().prepare("SELECT id, paper, minutes, score, total, started_at, finished_at FROM acca_mocks WHERE user_id = ? ORDER BY id DESC LIMIT 50").all(userId) as MockSummary[]).map((r) => ({ ...r }));
}

/** Start a mock: questions spread evenly over the lessons of the paper. */
export function startMock(userId: number, paper: PaperId, short: boolean): number {
  const open = getDb().prepare("SELECT id FROM acca_mocks WHERE user_id = ? AND paper = ? AND finished_at IS NULL ORDER BY id DESC").get(userId, paper) as { id: number } | undefined;
  if (open) return open.id;
  const size = paperInfo(paper).mock;
  const count = short ? Math.round(size.questions / 3) : size.questions;
  const pools = shuffled(unitsOf(paper)).map((u) => shuffled(keysOf(paper, u.id)));
  const keys: string[] = [];
  for (let round = 0; keys.length < count && pools.some((p) => p.length > round); round++) {
    for (const p of pools) if (p[round] && keys.length < count) keys.push(p[round]);
  }
  const items: MockItem[] = shuffled(keys).flatMap((k) => {
    const a = askFor(k);
    return a ? [{ key: a.key, seed: a.seed, options: a.options }] : [];
  });
  const minutes = Math.round((size.minutes * items.length) / size.questions);
  openAcca(userId);
  return Number(
    getDb().prepare("INSERT INTO acca_mocks (user_id, paper, minutes, questions, total, started_at) VALUES (?, ?, ?, ?, ?, ?)")
      .run(userId, paper, minutes, JSON.stringify(items), items.length, new Date(nowMs()).toISOString()).lastInsertRowid,
  );
}

function mockRow(userId: number, id: number): MockRow | null {
  return (getDb().prepare("SELECT * FROM acca_mocks WHERE id = ? AND user_id = ?").get(id, userId) as MockRow | undefined) ?? null;
}

export type MockView =
  | { state: "open"; id: number; paper: PaperId; endsAt: number; questions: MockAsk[] }
  | { state: "done"; id: number; paper: PaperId; score: number; total: number; answers: (Omit<Ask, "seed"> & { picked: string | null })[] };

export async function mockView(userId: number, id: number): Promise<MockView | null> {
  await connection();
  const m = mockRow(userId, id);
  if (!m) return null;
  const items = JSON.parse(m.questions) as MockItem[];
  if (!m.finished_at) {
    return {
      state: "open", id: m.id, paper: m.paper, endsAt: Date.parse(m.started_at) + m.minutes * 60_000,
      questions: items.map((i) => ({ key: i.key, q: questionFor(i.key, i.seed)?.q ?? "", options: i.options })),
    };
  }
  const picked = JSON.parse(m.picked ?? "[]") as (string | null)[];
  return {
    state: "done", id: m.id, paper: m.paper, score: m.score ?? 0, total: m.total,
    answers: items.flatMap((i, n) => {
      const a = askFor(i.key, i.seed);
      return a ? [{ key: a.key, unit: a.unit, unitTitle: a.unitTitle, q: a.q, why: a.why, right: a.right, options: i.options, picked: picked[n] ?? null }] : [];
    }),
  };
}

/** Mark a mock and store each answer for review, once. */
export function finishMock(userId: number, id: number, picked: (string | null)[]): boolean {
  const d = getDb();
  const m = mockRow(userId, id);
  if (!m) return false;
  if (m.finished_at) return true;
  const items = JSON.parse(m.questions) as MockItem[];
  const today = localToday();
  let score = 0;
  d.exec("BEGIN");
  try {
    items.forEach((it, n) => {
      const right = questionFor(it.key, it.seed)?.options[0] === picked[n];
      if (right) score++;
      if (picked[n]) store(userId, it.key, right, today);
    });
    d.prepare("UPDATE acca_mocks SET picked = ?, score = ?, finished_at = ? WHERE id = ?").run(JSON.stringify(items.map((_, n) => picked[n] ?? null)), score, new Date(nowMs()).toISOString(), id);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  recordStudyDay(userId);
  return true;
}
