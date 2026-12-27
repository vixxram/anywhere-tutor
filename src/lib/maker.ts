import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { idList } from "./data";
import type { MakerBody, MakerKind, QuizBody, CardsBody, WorksheetBody, WorksheetItemKind } from "@/content/maker";
import { ITEM_KINDS } from "@/content/maker";
import type { CitationFlag } from "./types";

export type MakerDraft = {
  id: number; course_id: number; topic_id: number | null; kind: MakerKind; title: string; source: string; body: MakerBody;
  flags: CitationFlag[]; status: "making" | "ready" | "failed" | "saved"; error: string | null; created_at: string;
  course_title: string; course_type: string; topic_title: string | null;
};

type Raw = Omit<MakerDraft, "body" | "flags"> & { body: string; flags: string };
const read = (r: Raw): MakerDraft => ({ ...r, body: JSON.parse(r.body), flags: JSON.parse(r.flags) });

const SELECT = `SELECT d.*, c.title AS course_title, c.course_type, t.title AS topic_title FROM maker_drafts d
  JOIN courses c ON c.id = d.course_id LEFT JOIN topics t ON t.id = d.topic_id`;

export async function getMakerDraft(id: number): Promise<MakerDraft | null> {
  await connection();
  const r = getDb().prepare(`${SELECT} WHERE d.id = ?`).get(id) as Raw | undefined;
  return r ? read(r) : null;
}

/** Drafts not yet turned into something, newest first. */
export async function openMakerDrafts(courseIds: number[]): Promise<MakerDraft[]> {
  await connection();
  return (getDb().prepare(`${SELECT} WHERE d.course_id IN ${idList(courseIds)} AND d.status != 'saved' ORDER BY d.id DESC LIMIT 30`).all() as Raw[]).map(read);
}

export type Worksheet = {
  id: number; course_id: number; classroom_id: number | null; topic_id: number | null; title: string; body: WorksheetBody;
  status: "draft" | "published"; show_answers: number; created_at: string; course_title: string; course_type: string; classroom_name: string | null; topic_title: string | null;
};
type RawSheet = Omit<Worksheet, "body"> & { body: string };
const SHEET = `SELECT w.*, c.title AS course_title, c.course_type, r.name AS classroom_name, t.title AS topic_title FROM worksheets w
  JOIN courses c ON c.id = w.course_id LEFT JOIN classrooms r ON r.id = w.classroom_id LEFT JOIN topics t ON t.id = w.topic_id`;

export async function getWorksheet(id: number): Promise<Worksheet | null> {
  await connection();
  const r = getDb().prepare(`${SHEET} WHERE w.id = ?`).get(id) as RawSheet | undefined;
  return r ? { ...r, body: JSON.parse(r.body) } : null;
}

export async function listWorksheets(courseIds: number[]): Promise<Worksheet[]> {
  await connection();
  return (getDb().prepare(`${SHEET} WHERE w.course_id IN ${idList(courseIds)} ORDER BY w.id DESC`).all() as RawSheet[]).map((r) => ({ ...r, body: JSON.parse(r.body) }));
}

/** Worksheets a learner may open: published, in an active course, for everyone or their classroom. */
const LEARNER_SHEETS = `w.status = 'published'
  AND EXISTS (SELECT 1 FROM enrolments e WHERE e.course_id = w.course_id AND e.user_id = :uid AND e.status = 'active')
  AND (w.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = w.classroom_id AND m.user_id = :uid))`;

export async function learnerWorksheets(userId: number): Promise<Worksheet[]> {
  await connection();
  return (getDb().prepare(`${SHEET} WHERE ${LEARNER_SHEETS} ORDER BY w.id DESC`).all({ uid: userId }) as RawSheet[]).map((r) => ({ ...r, body: JSON.parse(r.body) }));
}

export async function learnerWorksheet(userId: number, id: number): Promise<Worksheet | null> {
  await connection();
  const r = getDb().prepare(`${SHEET} WHERE w.id = :id AND ${LEARNER_SHEETS}`).get({ uid: userId, id }) as RawSheet | undefined;
  return r ? { ...r, body: JSON.parse(r.body) } : null;
}

// ---------- Checking what the editor sends ----------

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});

/** Clean a body from the browser. With `finished`, empty or impossible items are an error; otherwise they are kept as they are. */
export function cleanBody(kind: MakerKind, raw: unknown, finished: boolean): MakerBody {
  const b = obj(raw);
  if (kind === "quiz") {
    const questions = list(b.questions).slice(0, 60).map((q, n) => {
      const o = obj(q);
      const all = list(o.options).slice(0, 6).map((x) => str(x, 500));
      const correct = Number(o.correct);
      if (!finished) return { prompt: str(o.prompt, 2000), options: all, correct: all[correct] !== undefined ? correct : 0, explanation: str(o.explanation, 2000) };
      const options = all.filter(Boolean);
      const right = all[correct];
      if (!str(o.prompt, 2000)) throw new Error(`Question ${n + 1} is empty. Write it or remove it.`);
      if (options.length < 2) throw new Error(`Question ${n + 1} needs at least two answers.`);
      if (!right) throw new Error(`Question ${n + 1}: tick the right answer.`);
      return { prompt: str(o.prompt, 2000), options, correct: options.indexOf(right), explanation: str(o.explanation, 2000) };
    });
    if (finished && questions.length === 0) throw new Error("Add at least one question.");
    return { questions } satisfies QuizBody;
  }
  if (kind === "cards") {
    const cards = list(b.cards).slice(0, 200).map((c) => ({ front: str(obj(c).front, 1000), back: str(obj(c).back, 3000) }));
    if (!finished) return { cards } satisfies CardsBody;
    const full = cards.filter((c) => c.front || c.back);
    full.forEach((c, n) => {
      if (!c.front || !c.back) throw new Error(`Card ${n + 1} needs both a front and a back.`);
    });
    if (full.length === 0) throw new Error("Add at least one card.");
    return { cards: full };
  }
  const kinds = new Set(ITEM_KINDS.map((k) => k.id));
  let n = 0;
  const sections = list(b.sections).slice(0, 12).map((s) => {
    const o = obj(s);
    const items = list(o.items).slice(0, 60).map((i) => {
      n++;
      const it = obj(i);
      const k = kinds.has(it.kind as WorksheetItemKind) ? (it.kind as WorksheetItemKind) : "short";
      const options = k === "choice" ? list(it.options).slice(0, 6).map((x) => str(x, 500)) : [];
      const prompt = str(it.prompt, 4000);
      if (finished && !prompt) throw new Error(`Question ${n} is empty. Write it or remove it.`);
      if (finished && k === "choice" && options.filter(Boolean).length < 2) throw new Error(`Question ${n} needs at least two options.`);
      return { kind: k, prompt, options: finished ? options.filter(Boolean) : options, marks: Math.min(100, Math.max(0, Math.round(Number(it.marks)) || 0)), answer: str(it.answer, 4000) };
    });
    return { title: str(o.title, 200), instructions: str(o.instructions, 1000), items };
  });
  const out = { intro: str(b.intro, 2000), sections: finished ? sections.filter((s) => s.items.length > 0) : sections } satisfies WorksheetBody;
  if (finished && out.sections.length === 0) throw new Error("Add at least one question.");
  return out;
}

/** All the text of a body, for the citation check. */
export function bodyText(body: MakerBody): string {
  return JSON.stringify(body, null, 1).replace(/\\n/g, "\n");
}
