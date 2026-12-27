import "server-only";
import { connection } from "next/server";
import { hasAcca, openAcca } from "./acca";
import type { User } from "./auth";
import { getDb } from "./db";
import { notify } from "./notify";
import { isCell, type Sheet } from "./sheet";
import { nowMs } from "./time";
import { paperInfo, type PaperId } from "@/content/acca/info";
import { writtenMock } from "@/content/acca/written";
import type { WrittenMock, WrittenTask } from "@/content/acca/written/parse";
import { FEATURE_MESSAGES } from "@/content/feature-messages";

// Written ACCA mocks: the attempt, self-marking against the guide, and marking by a tutor.
// The model answers and the guide leave the server only after the learner has handed in.

export type WrittenAnswer = { text: string; sheet: Sheet };
export type WrittenAnswers = Record<string, WrittenAnswer>;
export type TaskMark = { marks: number; comment: string };
export type WrittenReview = { tasks: Record<string, { points: number[]; comment: string }>; feedback: string };
type Row = {
  id: number; user_id: number; paper: PaperId; mock: string; started_at: string; deadline_at: string | null; answers: string; submitted_at: string | null;
  self_marks: string | null; marking_status: "none" | "sent" | "released"; sent_at: string | null; review: string | null; review_error: string | null;
  marks: string | null; feedback: string | null; marker_id: number | null; released_at: string | null;
};
export type WrittenAttempt = Omit<Row, "answers" | "self_marks" | "marks" | "review"> & {
  content: WrittenMock; answers: WrittenAnswers; self: Record<string, number[]> | null; marks: Record<string, TaskMark> | null; review: WrittenReview | null;
};

/** Seconds after the end in which the browser's last save still counts. */
const GRACE = 60;
/** Attempts with a marker at one time, for one learner. */
const WITH_MARKER = 2;

/** The real pace: 1.8 minutes a mark, or 1.95 in the Strategic Professional papers. */
export const writtenMinutes = (paper: PaperId, marks: number) => Math.round(marks * (paperInfo(paper).level === "professional" ? 1.95 : 1.8));
/** Marks for how the answers are written, with nothing to type. */
export const isSkills = (taskId: string) => taskId.endsWith(".ps");
export const tasksOf = (m: WrittenMock) => m.questions.flatMap((q) => q.tasks);
export const mockName = (a: { paper: PaperId; content: WrittenMock }) => `${paperInfo(a.paper).code}: ${a.content.title}`;

function read(row: Row | undefined): WrittenAttempt | null {
  const content = row && writtenMock(row.paper, row.mock);
  if (!row || !content) return null;
  const json = <T,>(v: string | null) => (v ? (JSON.parse(v) as T) : null);
  return { ...row, content, answers: json<WrittenAnswers>(row.answers) ?? {}, self: json(row.self_marks), marks: json(row.marks), review: json(row.review) };
}

/** Points ticked in the guide, never more than the task is worth. */
export const markOf = (t: WrittenTask, points: number[]) => Math.min(t.marks, points.reduce((n, i) => n + (t.guide[i]?.marks ?? 0), 0));
export function totals(a: WrittenAttempt) {
  const tasks = tasksOf(a.content);
  return {
    self: a.self && tasks.reduce((n, t) => n + markOf(t, a.self![t.id] ?? []), 0),
    marked: a.marking_status === "released" && a.marks ? tasks.reduce((n, t) => n + (a.marks![t.id]?.marks ?? 0), 0) : null,
    of: a.content.marks,
  };
}

export async function myWritten(userId: number): Promise<WrittenAttempt[]> {
  await connection();
  getDb().prepare("UPDATE acca_written SET submitted_at = deadline_at WHERE user_id = ? AND submitted_at IS NULL AND deadline_at < ?").run(userId, new Date(nowMs() - GRACE * 1000).toISOString());
  const rows = getDb().prepare("SELECT * FROM acca_written WHERE user_id = ? ORDER BY id DESC").all(userId) as Row[];
  return rows.flatMap((r) => read({ ...r }) ?? []);
}

const late = (deadline: string | null, extra = 0) => Boolean(deadline) && nowMs() > Date.parse(deadline!) + extra * 1000;

/** One attempt of this learner. Time that ran out while they were away hands in what was saved. */
export async function writtenAttempt(userId: number, id: number): Promise<WrittenAttempt | null> {
  await connection();
  const d = getDb();
  const get = () => read(d.prepare("SELECT * FROM acca_written WHERE id = ? AND user_id = ?").get(id, userId) as Row | undefined);
  const a = get();
  if (a && !a.submitted_at && late(a.deadline_at, GRACE)) {
    d.prepare("UPDATE acca_written SET submitted_at = deadline_at WHERE id = ? AND submitted_at IS NULL").run(id);
    return get();
  }
  return a;
}

export function startWritten(userId: number, paper: PaperId, mockId: string, timed: boolean): number | null {
  const mock = writtenMock(paper, mockId);
  if (!mock) return null;
  if (!hasAcca(userId)) openAcca(userId);
  const d = getDb();
  const open = d.prepare("SELECT id, deadline_at FROM acca_written WHERE user_id = ? AND paper = ? AND mock = ? AND submitted_at IS NULL ORDER BY id DESC").get(userId, paper, mockId) as { id: number; deadline_at: string | null } | undefined;
  if (open && !late(open.deadline_at)) return open.id;
  const now = nowMs();
  const end = timed ? new Date(now + writtenMinutes(paper, mock.marks) * 60_000).toISOString() : null;
  return Number(d.prepare("INSERT INTO acca_written (user_id, paper, mock, started_at, deadline_at) VALUES (?, ?, ?, ?, ?)").run(userId, paper, mockId, new Date(now).toISOString(), end).lastInsertRowid);
}

/** Store answers while the paper is open. Returns false when it is closed. */
export function saveWritten(userId: number, id: number, input: WrittenAnswers, handIn: boolean): boolean {
  const d = getDb();
  const a = read(d.prepare("SELECT * FROM acca_written WHERE id = ? AND user_id = ?").get(id, userId) as Row | undefined);
  if (!a) return false;
  if (a.submitted_at) return handIn;
  const known = new Set(tasksOf(a.content).filter((t) => !isSkills(t.id)).map((t) => t.id));
  // Too late to change anything, but handing in still works with what was saved in time.
  const answers = late(a.deadline_at, GRACE) ? a.answers : Object.fromEntries(Object.entries(input).filter(([k]) => known.has(k)).map(([k, v]) => [k, { text: v.text, sheet: Object.fromEntries(Object.entries(v.sheet).filter(([c, t]) => isCell(c) && t !== "")) }]));
  d.prepare(`UPDATE acca_written SET answers = ?${handIn ? ", submitted_at = ?" : ""} WHERE id = ?`).run(...[JSON.stringify(answers), ...(handIn ? [new Date(nowMs()).toISOString()] : []), id]);
  return true;
}

export function saveSelfMarks(userId: number, id: number, self: Record<string, number[]>) {
  const d = getDb();
  const a = read(d.prepare("SELECT * FROM acca_written WHERE id = ? AND user_id = ? AND submitted_at IS NOT NULL").get(id, userId) as Row | undefined);
  if (!a) return;
  const clean = Object.fromEntries(tasksOf(a.content).map((t) => [t.id, [...new Set(self[t.id] ?? [])].filter((i) => t.guide[i])]));
  d.prepare("UPDATE acca_written SET self_marks = ? WHERE id = ?").run(JSON.stringify(clean), id);
}

export function deleteWritten(userId: number, id: number) {
  getDb().prepare("DELETE FROM acca_written WHERE id = ? AND user_id = ? AND marking_status <> 'sent'").run(id, userId);
}

// ---------- Marking by a tutor ----------

export type Marker = { id: number; name: string; role: string; on: number };
export const markerIds = () => (getDb().prepare("SELECT m.user_id AS id FROM acca_markers m JOIN users u ON u.id = m.user_id AND u.role IN ('tutor','owner')").all() as { id: number }[]).map((r) => r.id);
export const isMarker = (user: Pick<User, "id" | "role">) => user.role === "owner" || (user.role === "tutor" && markerIds().includes(user.id));

export async function possibleMarkers(): Promise<Marker[]> {
  await connection();
  return (getDb().prepare("SELECT u.id, u.name, u.role, m.user_id IS NOT NULL AS 'on' FROM users u LEFT JOIN acca_markers m ON m.user_id = u.id WHERE u.role IN ('tutor','owner') ORDER BY u.role, u.name").all() as Marker[]).map((r) => ({ ...r }));
}

export function setMarkers(ids: number[]) {
  const d = getDb();
  d.exec("BEGIN");
  try {
    d.prepare("DELETE FROM acca_markers").run();
    for (const id of new Set(ids)) d.prepare("INSERT INTO acca_markers (user_id) SELECT id FROM users WHERE id = ? AND role IN ('tutor','owner')").run(id);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/** Why this attempt cannot go to a marker now, or null. */
export function sendBlock(userId: number): "busy" | "noMarkers" | null {
  if (!markerIds().length) return "noMarkers";
  const { n } = getDb().prepare("SELECT COUNT(*) AS n FROM acca_written WHERE user_id = ? AND marking_status = 'sent'").get(userId) as { n: number };
  return n >= WITH_MARKER ? "busy" : null;
}

export function sendToMarker(user: User, id: number): boolean {
  if (sendBlock(user.id)) return false;
  const d = getDb();
  const done = d.prepare("UPDATE acca_written SET marking_status = 'sent', sent_at = ? WHERE id = ? AND user_id = ? AND submitted_at IS NOT NULL AND marking_status = 'none'").run(new Date(nowMs()).toISOString(), id, user.id);
  if (!done.changes) return false;
  const a = read(d.prepare("SELECT * FROM acca_written WHERE id = ?").get(id) as Row);
  if (a) notify(markerIds(), { kind: "submission", ...FEATURE_MESSAGES.writtenSent(user.name, mockName(a)), url: `/tutor/acca/${id}`, key: `written:${id}` });
  return true;
}

export type MarkingRow = WrittenAttempt & { name: string };
/** One attempt for a marker. The caller checks isMarker first. */
export async function attemptToMark(id: number): Promise<MarkingRow | null> {
  await connection();
  const row = getDb().prepare("SELECT w.*, u.name FROM acca_written w JOIN users u ON u.id = w.user_id WHERE w.id = ? AND w.marking_status <> 'none'").get(id) as (Row & { name: string }) | undefined;
  const a = read(row);
  return a && { ...a, name: row!.name };
}

export async function markingQueue(): Promise<{ waiting: MarkingRow[]; done: MarkingRow[] }> {
  await connection();
  const get = (where: string) => (getDb().prepare(`SELECT w.*, u.name FROM acca_written w JOIN users u ON u.id = w.user_id WHERE ${where}`).all() as (Row & { name: string })[]).flatMap((r) => { const a = read(r); return a ? [{ ...a, name: r.name }] : []; });
  return { waiting: get("w.marking_status = 'sent' ORDER BY w.sent_at"), done: get("w.marking_status = 'released' ORDER BY w.released_at DESC LIMIT 30") };
}

export function waitingToMark(user: Pick<User, "id" | "role">): number {
  if (!isMarker(user)) return 0;
  return (getDb().prepare("SELECT COUNT(*) AS n FROM acca_written WHERE marking_status = 'sent'").get() as { n: number }).n;
}

export function releaseWritten(markerId: number, a: MarkingRow, marks: Record<string, TaskMark>, feedback: string) {
  getDb().prepare("UPDATE acca_written SET marking_status = 'released', marks = ?, feedback = ?, marker_id = ?, released_at = ? WHERE id = ?").run(JSON.stringify(marks), feedback, markerId, new Date(nowMs()).toISOString(), a.id);
  if (a.marking_status === "sent") notify([a.user_id], { kind: "feedback", ...FEATURE_MESSAGES.writtenReleased(mockName(a)), url: `/student/exams/written/${a.id}`, key: `writtendone:${a.id}` });
}
