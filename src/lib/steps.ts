import "server-only";
import { randomInt } from "node:crypto";
import { connection } from "next/server";
import { getDb } from "./db";
import { recordStudyDay } from "./learning";
import { logActivity } from "./homeschool";
import { localToday } from "./time";
import { addDays, isSchoolWeek, mondayOf, schoolWeeks, weekday, YEAR_PLAN, YEAR_WEEKS, type SchoolWeek } from "@/content/steps/calendar";
import { afterSheet, blockOf, buildPlacement, buildSheet, firstStepOf, nextPlacement, pathOf, stepTitle, type Block, type Outcome, type Sheet, type SheetKind } from "@/content/steps/engine";
import { lastLevel, levelName, PACES, perWeek, startLevel, STEPS_SUBJECTS, type PaceId } from "@/content/steps/levels";
import { unitInfo } from "@/content/steps/index";
import { isRight } from "@/content/steps/mark";
import { STEPS_NAMES } from "@/content/steps/look";
import type { StepsSubject } from "@/content/steps/types";

// Prof Lakaz: short daily worksheets run by the parent. All marking is done here by
// code: a sheet is made again from its seed and marked against its own answers.

export type StepsPlan = { child_id: number; grade: number; pace: PaceId; starts_on: string };
export type StepsTrack = { subject: StepsSubject; level: number; step: number; status: "placing" | "active" | "paused"; start_level: number | null; start_step: number | null; blocks: Block[] };
type SheetRow = {
  id: number; child_id: number; subject: StepsSubject; level: number; step: number; kind: SheetKind; seed: number; answers: string | null;
  score: number | null; total: number | null; seconds: number | null; passed: number | null; reason: string | null; day: string | null; finished_at: string | null;
};

export async function stepsPlan(childId: number): Promise<StepsPlan | null> {
  await connection();
  return planOf(childId);
}
function planOf(childId: number): StepsPlan | null {
  const r = getDb().prepare("SELECT child_id, grade, pace, starts_on FROM steps_plans WHERE child_id = ?").get(childId) as StepsPlan | undefined;
  return r ? { ...r } : null;
}
export function stepsTracks(childId: number): StepsTrack[] {
  const rows = getDb().prepare("SELECT * FROM steps_tracks WHERE child_id = ?").all(childId) as (Omit<StepsTrack, "blocks"> & { placement: string })[];
  return STEPS_SUBJECTS.flatMap((s) => rows.filter((r) => r.subject === s)).map((r) => ({
    subject: r.subject, level: r.level, step: r.step, status: r.status, start_level: r.start_level, start_step: r.start_step, blocks: JSON.parse(r.placement) as Block[],
  }));
}
const trackOf = (childId: number, subject: StepsSubject) => stepsTracks(childId).find((t) => t.subject === subject);

/** Start (or change) a child's plan. New subjects begin with the level check, one level below the grade. */
export function startPlan(childId: number, p: { grade: number; pace: PaceId; subjects: StepsSubject[]; startsOn?: string }) {
  const d = getDb();
  d.prepare(
    `INSERT INTO steps_plans (child_id, grade, pace, starts_on) VALUES (?, ?, ?, ?)
     ON CONFLICT (child_id) DO UPDATE SET grade = excluded.grade, pace = excluded.pace`,
  ).run(childId, p.grade, p.pace, p.startsOn ?? localToday());
  for (const s of STEPS_SUBJECTS) {
    const has = trackOf(childId, s);
    if (p.subjects.includes(s)) {
      if (!has) d.prepare("INSERT INTO steps_tracks (child_id, subject, level) VALUES (?, ?, ?)").run(childId, s, startLevel(s, p.grade));
      else if (has.status === "paused") setStatus(childId, s, has.start_level === null ? "placing" : "active");
    } else if (has && has.status !== "paused") setStatus(childId, s, "paused");
  }
}
function setStatus(childId: number, s: StepsSubject, status: StepsTrack["status"]) {
  getDb().prepare("UPDATE steps_tracks SET status = ?, updated_at = datetime('now') WHERE child_id = ? AND subject = ?").run(status, childId, s);
}
/** Unfinished sheets are dropped when the child moves to another place. */
function dropOpen(childId: number, s: StepsSubject) {
  getDb().prepare("DELETE FROM steps_sheets WHERE child_id = ? AND subject = ? AND finished_at IS NULL").run(childId, s);
}
/** The parent puts the child at the start of a unit. */
export function moveTrack(childId: number, subject: StepsSubject, level: number, unit: number) {
  const step = firstStepOf(subject, unit);
  dropOpen(childId, subject);
  getDb()
    .prepare(
      `UPDATE steps_tracks SET level = ?, step = ?, status = 'active', start_level = COALESCE(start_level, ?), start_step = COALESCE(start_step, ?), updated_at = datetime('now')
       WHERE child_id = ? AND subject = ?`,
    )
    .run(level, step, level, step, childId, subject);
}
/** Do the level check again, from where the child is now. */
export function recheck(childId: number, subject: StepsSubject) {
  dropOpen(childId, subject);
  getDb().prepare("UPDATE steps_tracks SET status = 'placing', step = 0, placement = '[]', updated_at = datetime('now') WHERE child_id = ? AND subject = ?").run(childId, subject);
}

// ---------- A sheet ----------

const sheetOf = (r: Pick<SheetRow, "kind" | "level" | "subject" | "step" | "seed">): Sheet =>
  r.kind === "placement" ? buildPlacement(r.level, r.subject, r.seed) : buildSheet(r.level, r.subject, r.step, r.seed);

/** The sheet the child should do now in a subject. Coming back to an unfinished one gives the same sheet. */
export function openSheet(childId: number, subject: StepsSubject): { id: number; sheet: Sheet; round: number } | null {
  const t = trackOf(childId, subject);
  if (!t || t.status === "paused") return null;
  const d = getDb();
  const kind: SheetKind = t.status === "placing" ? "placement" : pathOf(subject)[t.step].kind;
  const step = t.status === "placing" ? t.blocks.length : t.step;
  let row = d
    .prepare("SELECT * FROM steps_sheets WHERE child_id = ? AND subject = ? AND finished_at IS NULL AND kind = ? AND level = ? AND step = ? ORDER BY id DESC LIMIT 1")
    .get(childId, subject, kind, t.level, step) as SheetRow | undefined;
  if (!row) {
    dropOpen(childId, subject);
    const seed = randomInt(1, 2 ** 31);
    const id = Number(d.prepare("INSERT INTO steps_sheets (child_id, subject, level, step, kind, seed) VALUES (?, ?, ?, ?, ?, ?)").run(childId, subject, t.level, step, kind, seed).lastInsertRowid);
    row = { id, child_id: childId, subject, level: t.level, step, kind, seed } as SheetRow;
  }
  return { id: row.id, sheet: sheetOf(row), round: t.blocks.length };
}

export type SheetResult = { score: number; total: number; passed: boolean; reason: Outcome["reason"] | "placing" | "placed"; stars: number; next: string; level: string };

/** Mark a finished sheet and move the child on. `paper` is a score the parent counted by hand. */
export function finishSheet(childId: number, id: number, given: string[] | null, seconds: number, paper?: number): SheetResult | null {
  const d = getDb();
  const row = d.prepare("SELECT * FROM steps_sheets WHERE id = ? AND child_id = ?").get(id, childId) as SheetRow | undefined;
  const t = row && trackOf(childId, row.subject);
  if (!row || !t || row.finished_at) return null;
  const placing = row.kind === "placement";
  // Only the sheet for the child's present place counts.
  if (placing ? t.status !== "placing" || row.level !== t.level : t.status !== "active" || row.level !== t.level || row.step !== t.step) return null;
  const sheet = sheetOf(row);
  const right = given ? sheet.questions.map((q, i) => isRight(q, given[i] ?? "")) : null;
  const total = sheet.questions.length;
  const score = right ? right.filter(Boolean).length : Math.max(0, Math.min(total, paper ?? 0));
  const time = Math.max(0, Math.min(3 * 3600, Math.round(seconds)));
  const save = d.prepare(
    "UPDATE steps_sheets SET answers = ?, score = ?, total = ?, seconds = ?, passed = ?, reason = ?, day = ?, finished_at = datetime('now') WHERE id = ?",
  );
  const move = d.prepare(
    `UPDATE steps_tracks SET level = ?, step = ?, status = ?, placement = ?, start_level = COALESCE(start_level, ?), start_step = COALESCE(start_step, ?), updated_at = datetime('now')
     WHERE child_id = ? AND subject = ?`,
  );
  const answers = given ? JSON.stringify(given) : null;
  let result: SheetResult;
  d.exec("BEGIN");
  try {
    if (placing) {
      const blocks = [...t.blocks, blockOf(row.subject, row.level, right ?? [])];
      const next = nextPlacement(blocks, row.subject);
      save.run(answers, score, total, time, null, "check" in next ? "placing" : "placed", localToday(), id);
      if ("check" in next) move.run(next.check, 0, "placing", JSON.stringify(blocks), null, null, childId, row.subject);
      else {
        const step = firstStepOf(row.subject, next.unit);
        move.run(next.level, step, "active", JSON.stringify(blocks), next.level, step, childId, row.subject);
      }
      const level = "check" in next ? next.check : next.level;
      result = {
        score, total, passed: true, reason: "check" in next ? "placing" : "placed", stars: 1, level: levelName(row.subject, level),
        next: "check" in next ? "" : unitInfo(next.level, row.subject, next.unit).title,
      };
    } else {
      const tries = d
        .prepare(
          `SELECT score, total FROM steps_sheets WHERE child_id = ? AND subject = ? AND level = ? AND step = ? AND finished_at IS NOT NULL
             AND id > COALESCE((SELECT MAX(id) FROM steps_sheets WHERE child_id = ? AND subject = ? AND finished_at IS NOT NULL AND (level <> ? OR step <> ?)), 0) ORDER BY id DESC`,
        )
        .all(childId, row.subject, row.level, row.step, childId, row.subject, row.level, row.step) as { score: number; total: number }[];
      const last = d
        .prepare("SELECT score, total, level, step FROM steps_sheets WHERE child_id = ? AND subject = ? AND kind <> 'placement' AND finished_at IS NOT NULL ORDER BY id DESC LIMIT 1")
        .get(childId, row.subject) as { score: number; total: number; level: number; step: number } | undefined;
      const lastPerfect = Boolean(last && last.score === last.total && last.level === row.level && last.step === row.step - 1);
      const o = afterSheet(row, given ? sheet.target : null, sheet.pass, score, total, time, { tries, lastPerfect });
      save.run(answers, score, total, time, o.passed ? 1 : 0, o.reason, localToday(), id);
      move.run(o.level, o.step, "active", JSON.stringify(t.blocks), null, null, childId, row.subject);
      result = { score, total, passed: o.passed, reason: o.reason, stars: o.passed ? 3 : 1, level: levelName(row.subject, Math.min(o.level, lastLevel(row.subject))), next: stepTitle(o.level, row.subject, o.step) };
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  recordStudyDay(childId);
  logActivity(childId, { kind: "steps", detail: `${STEPS_NAMES[row.subject]}: ${placing ? "Level check" : sheet.title}`, score, total });
  return result;
}

// ---------- Today and this week ----------

export type SubjectToday = {
  subject: StepsSubject; level: number; step: number; status: StepsTrack["status"]; title: string; kind: SheetKind; unit: number;
  /** Sheets still to do today, and done today. */
  todo: number; doneToday: number; weekDone: number; weekTarget: number;
  /** The last two tries of this step did not pass: the parent should sit alongside. */
  stuck: boolean;
};
export type StepsToday = { plan: StepsPlan; subjects: SubjectToday[]; school: boolean; nextTerm: string; stars: number; sheets: number; minutesWeek: number; streakDays: string[] };

export async function stepsToday(childId: number): Promise<StepsToday | null> {
  await connection();
  const plan = planOf(childId);
  if (!plan) return null;
  const d = getDb();
  const today = localToday();
  const monday = mondayOf(today);
  const school = isSchoolWeek(today);
  const week = d
    .prepare("SELECT subject, day, kind, seconds FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL AND day >= ?")
    .all(childId, monday) as { subject: string; day: string; kind: string; seconds: number }[];
  const lastTwo = d.prepare("SELECT passed, level, step, reason FROM steps_sheets WHERE child_id = ? AND subject = ? AND kind <> 'placement' AND finished_at IS NOT NULL ORDER BY id DESC LIMIT 2");
  const subjects = stepsTracks(childId).map((t): SubjectToday => {
    const days = PACES[plan.pace].days[t.subject];
    const mine = week.filter((w) => w.subject === t.subject && w.kind !== "placement");
    const doneToday = mine.filter((w) => w.day === today).length;
    // What was planned from the start of the week (or of the plan) up to today, less what is done.
    let due = 0;
    for (let i = 0; i <= weekday(today); i++) if (addDays(monday, i) >= plan.starts_on) due += days[i];
    const last = lastTwo.all(childId, t.subject) as { passed: number; level: number; step: number; reason: string }[];
    const s = pathOf(t.subject)[t.step];
    return {
      subject: t.subject, level: t.level, step: t.step, status: t.status,
      title: t.status === "placing" ? "" : stepTitle(t.level, t.subject, t.step), kind: t.status === "placing" ? "placement" : s.kind, unit: s.units[0],
      todo: t.status === "paused" ? 0 : t.status === "placing" ? 1 : Math.max(0, Math.min(2, due - mine.length)),
      doneToday, weekDone: mine.length, weekTarget: perWeek(plan.pace, t.subject),
      stuck: last.length === 2 && last.every((x) => !x.passed && x.reason !== "slow"),
    };
  });
  const sum = d
    .prepare("SELECT COUNT(*) AS n, COALESCE(SUM(CASE WHEN passed = 1 THEN 3 ELSE 1 END), 0) AS stars FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL")
    .get(childId) as { n: number; stars: number };
  const upcoming = schoolWeeks(today, 1)[0];
  return {
    plan, subjects, school, nextTerm: upcoming.monday, stars: sum.stars, sheets: sum.n,
    minutesWeek: Math.round(week.reduce((n, w) => n + w.seconds, 0) / 60), streakDays: [...new Set(week.map((w) => w.day))],
  };
}

// ---------- The year ahead, from where the child is now ----------

export type YearRow = SchoolWeek & { past: boolean; now: boolean; subjects: { subject: StepsSubject; level: number; label: string; kind: "unit" | "review" | "check" | "catchup"; done: number }[] };

/** What a week of the 36-week plan covers. */
export function weekLabel(level: number, subject: StepsSubject, week: number): { kind: YearRow["subjects"][number]["kind"]; label: string } {
  const w = YEAR_PLAN[week];
  if (w.kind === "unit") return { kind: "unit", label: unitInfo(level, subject, w.unit).title };
  if (w.kind === "review") return { kind: "review", label: `Review units ${w.n * 2 + 1} and ${w.n * 2 + 2}` };
  if (w.kind === "check") return { kind: "check", label: `Term check, units ${w.n * 4 + 1} to ${w.n * 4 + 4}` };
  return { kind: "catchup", label: "Catch-up week" };
}

/** The child's own calendar: a full school year from the plan's start, moving with the child. */
export async function yearCalendar(childId: number): Promise<{ plan: StepsPlan; rows: YearRow[] } | null> {
  await connection();
  const plan = planOf(childId);
  if (!plan) return null;
  const today = localToday();
  const thisMonday = mondayOf(today);
  const tracks = stepsTracks(childId).filter((t) => t.status === "active");
  const done = getDb()
    .prepare("SELECT subject, day FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL AND kind <> 'placement'")
    .all(childId) as { subject: string; day: string }[];
  const past = schoolWeeks(plan.starts_on, YEAR_WEEKS).filter((w) => w.monday < thisMonday);
  const ahead = schoolWeeks(today, YEAR_WEEKS);
  const rows: YearRow[] = past.map((w) => ({
    ...w, past: true, now: false,
    subjects: tracks.map((t) => ({ subject: t.subject, level: t.level, label: "", kind: "unit" as const, done: done.filter((x) => x.subject === t.subject && mondayOf(x.day) === w.monday).length })),
  }));
  ahead.forEach((w, i) => {
    rows.push({
      ...w, past: false, now: w.monday === thisMonday,
      subjects: tracks.map((t) => {
        // A lighter or stronger pace moves through the plan more slowly or quickly.
        const speed = perWeek(plan.pace, t.subject) / perWeek("standard", t.subject);
        const at = pathOf(t.subject)[t.step].week + Math.floor(i * speed);
        const level = Math.min(lastLevel(t.subject), t.level + Math.floor(at / YEAR_WEEKS));
        const end = t.level + Math.floor(at / YEAR_WEEKS) > lastLevel(t.subject);
        return {
          subject: t.subject, level, done: done.filter((x) => x.subject === t.subject && mondayOf(x.day) === w.monday).length,
          ...(end ? { kind: "review" as const, label: t.subject === "abacus" ? "Speed practice" : "Exam practice" } : weekLabel(level, t.subject, at % YEAR_WEEKS)),
        };
      }),
    });
  });
  return { plan, rows };
}

// ---------- For the parent ----------

export type SheetSummary = { id: number; subject: StepsSubject; level: number; title: string; kind: SheetKind; score: number; total: number; seconds: number; passed: boolean | null; reason: string; day: string; paper: boolean };

export async function recentSheets(childId: number, limit = 12): Promise<SheetSummary[]> {
  await connection();
  const rows = getDb().prepare("SELECT * FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL ORDER BY id DESC LIMIT ?").all(childId, limit) as SheetRow[];
  return rows.map((r) => ({
    id: r.id, subject: r.subject, level: r.level, kind: r.kind, title: r.kind === "placement" ? "Level check" : stepTitle(r.level, r.subject, r.step),
    score: r.score ?? 0, total: r.total ?? 0, seconds: r.seconds ?? 0, passed: r.passed === null ? null : r.passed === 1, reason: r.reason ?? "", day: r.day ?? "", paper: r.answers === null,
  }));
}

/** A finished sheet with every question and what the child answered first. */
export async function finishedSheet(id: number) {
  await connection();
  const row = getDb().prepare("SELECT * FROM steps_sheets WHERE id = ? AND finished_at IS NOT NULL").get(id) as SheetRow | undefined;
  if (!row) return null;
  const sheet = sheetOf(row);
  const given = row.answers ? (JSON.parse(row.answers) as string[]) : null;
  return {
    childId: row.child_id, day: row.day ?? "", score: row.score ?? 0, total: row.total ?? 0, seconds: row.seconds ?? 0, passed: row.passed, sheet,
    rows: sheet.questions.map((q, i) => ({ q, given: given?.[i] ?? null, right: given ? isRight(q, given[i] ?? "") : null })),
  };
}

/** Accuracy and time per subject over the last weeks. */
export async function stepsReport(childId: number) {
  await connection();
  const since = addDays(mondayOf(localToday()), -7 * 7);
  const rows = getDb()
    .prepare("SELECT subject, day, score, total, seconds, passed FROM steps_sheets WHERE child_id = ? AND finished_at IS NOT NULL AND kind <> 'placement' AND day >= ?")
    .all(childId, since) as { subject: StepsSubject; day: string; score: number; total: number; seconds: number; passed: number }[];
  const weeks = Array.from({ length: 8 }, (_, i) => addDays(since, i * 7)).map((monday) => {
    const mine = rows.filter((r) => mondayOf(r.day) === monday);
    return { monday, sheets: mine.length, minutes: Math.round(mine.reduce((n, r) => n + r.seconds, 0) / 60) };
  });
  const subjects = STEPS_SUBJECTS.map((s) => {
    const mine = rows.filter((r) => r.subject === s);
    const total = mine.reduce((n, r) => n + r.total, 0);
    return { subject: s, sheets: mine.length, accuracy: total ? Math.round((mine.reduce((n, r) => n + r.score, 0) / total) * 100) : null, passed: mine.filter((r) => r.passed).length };
  }).filter((s) => s.sheets > 0);
  return { weeks, subjects };
}
