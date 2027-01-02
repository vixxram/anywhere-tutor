import "server-only";
import { randomInt } from "node:crypto";
import { connection } from "next/server";
import { getDb } from "./db";
import { openAcca, paperProgress, startMock, type PaperProgress } from "./acca";
import { getSetting, setSetting } from "./settings";
import { localToday } from "./time";
import { FINAL_TEST, isSkill, SKILLS, skillInfo, TEST_OPENS_AT, type SkillId } from "@/content/skills/info";

// NuLekol Skills: the courses a learner follows, the final test and the certificate. The lessons, the
// practice and the test itself run on the exam school's engine (./acca).

// ---------- Certificates: off until the owner switches them on ----------

export type CertSettings = { on: boolean; reg: string; signer: string; role: string };

export function certSettings(): CertSettings {
  return { on: getSetting("skills_cert_on") === "1", reg: getSetting("skills_cert_reg") ?? "", signer: getSetting("skills_cert_signer") ?? "", role: getSetting("skills_cert_role") ?? "" };
}
export const certificatesOn = () => getSetting("skills_cert_on") === "1";

export function saveCertSettings(s: CertSettings) {
  setSetting("skills_cert_on", s.on ? "1" : "0");
  setSetting("skills_cert_reg", s.reg);
  setSetting("skills_cert_signer", s.signer);
  setSetting("skills_cert_role", s.role);
}

// ---------- Courses ----------

export async function myCourses(userId: number): Promise<SkillId[]> {
  await connection();
  const rows = getDb().prepare("SELECT paper FROM acca_papers WHERE user_id = ?").all(userId) as { paper: string }[];
  return SKILLS.map((s) => s.id).filter((id) => rows.some((r) => r.paper === id));
}

/** True when Skills courses are all this learner follows in the exam school's tables. */
export async function onlySkills(userId: number): Promise<boolean> {
  await connection();
  const rows = getDb().prepare("SELECT paper FROM acca_papers WHERE user_id = ?").all(userId) as { paper: string }[];
  return rows.length > 0 && rows.every((r) => isSkill(r.paper));
}

export function startCourse(userId: number, course: SkillId) {
  openAcca(userId);
  getDb().prepare("INSERT OR IGNORE INTO acca_papers (user_id, paper) VALUES (?, ?)").run(userId, course);
}

export type Certificate = { id: number; user_id: number; course: SkillId; name: string; score: number; total: number; code: string; issued_on: string };
type Test = { id: number; score: number | null; total: number; finished_at: string | null };

export type CourseState = {
  course: SkillId;
  progress: PaperProgress;
  /** Practice questions answered at least once. */
  seen: number;
  /** Questions still to answer before the final test opens; 0 when it is open. */
  need: number;
  /** A test that was started and not handed in. */
  openTest: number | null;
  /** The best finished test, in percent, with the day it was sat. */
  best: { id: number; pc: number; score: number; total: number; on: string } | null;
  passed: boolean;
  certificate: Certificate | null;
};

const passes = (t: { score: number; total: number }) => t.score * 100 >= FINAL_TEST.pass * t.total;

function testsOf(userId: number, course: SkillId): Test[] {
  // Only full-length tests in exam mode count.
  return getDb().prepare("SELECT id, score, total, finished_at FROM acca_mocks WHERE user_id = ? AND paper = ? AND number IS NULL AND instant = 0 AND total >= ? ORDER BY id").all(userId, course, FINAL_TEST.questions) as Test[];
}

export async function courseState(userId: number, course: SkillId): Promise<CourseState> {
  const progress = await paperProgress(userId, course);
  const seen = progress.units.reduce((n, u) => n + u.seen, 0);
  const tests = testsOf(userId, course);
  const done = tests.filter((t) => t.finished_at && t.score !== null).map((t) => ({ id: t.id, score: t.score!, total: t.total, on: t.finished_at!.slice(0, 10) }));
  const top = done.sort((a, b) => b.score / b.total - a.score / a.total || a.id - b.id)[0];
  return {
    course, progress, seen,
    need: Math.max(0, Math.ceil(progress.total * TEST_OPENS_AT) - seen),
    openTest: tests.find((t) => !t.finished_at)?.id ?? null,
    best: top ? { ...top, pc: Math.round((top.score / top.total) * 100) } : null,
    passed: Boolean(top && passes(top)),
    certificate: certificateOf(userId, course),
  };
}

/** Start the final test, or carry on with the open one. Null while the course is not far enough on. */
export async function startFinalTest(userId: number, course: SkillId): Promise<number | null> {
  const s = await courseState(userId, course);
  if (s.openTest) return s.openTest;
  if (s.need > 0) return null;
  return startMock(userId, course, false);
}

// ---------- Certificates ----------

export function certificateOf(userId: number, course: SkillId): Certificate | null {
  return (getDb().prepare("SELECT id, user_id, course, name, score, total, code, issued_on FROM skill_certificates WHERE user_id = ? AND course = ?").get(userId, course) as Certificate | undefined) ?? null;
}

/** No 0, O, 1 or I: the number is read aloud and typed by hand. */
const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = (year: string) => `NL-${year}-${Array.from({ length: 6 }, () => LETTERS[randomInt(LETTERS.length)]).join("")}`;

export type ClaimResult = { ok: true } | { ok: false; why: "off" | "notPassed" | "badName" };

/** Make the learner's certificate for a course they passed. Once made it is kept as it is. */
export async function claimCertificate(userId: number, course: SkillId, name: string): Promise<ClaimResult> {
  if (!certificatesOn()) return { ok: false, why: "off" };
  if (certificateOf(userId, course)) return { ok: true };
  const s = await courseState(userId, course);
  if (!s.passed || !s.best) return { ok: false, why: "notPassed" };
  const clean = name.trim().replace(/\s+/g, " ");
  if (clean.length < 3 || !clean.includes(" ")) return { ok: false, why: "badName" };
  const today = localToday();
  const d = getDb();
  for (let tries = 0; tries < 5; tries++) {
    const code = newCode(today.slice(0, 4));
    if (d.prepare("SELECT 1 FROM skill_certificates WHERE code = ?").get(code)) continue;
    d.prepare("INSERT OR IGNORE INTO skill_certificates (user_id, course, name, score, total, code, mock_id, issued_on) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(userId, course, clean.slice(0, 120), s.best.score, s.best.total, code, s.best.id, today);
    return { ok: true };
  }
  throw new Error("Could not make a certificate number");
}

// ---------- The owner's view ----------

export type IssuedRow = Certificate & { email: string };

export async function issuedCertificates(limit = 200): Promise<IssuedRow[]> {
  await connection();
  return (getDb().prepare("SELECT c.id, c.user_id, c.course, c.name, c.score, c.total, c.code, c.issued_on, u.email FROM skill_certificates c JOIN users u ON u.id = c.user_id ORDER BY c.id DESC LIMIT ?").all(limit) as IssuedRow[]).filter((r) => isSkill(r.course)).map((r) => ({ ...r }));
}

export async function certificateByCode(code: string): Promise<IssuedRow | null> {
  await connection();
  const r = getDb().prepare("SELECT c.id, c.user_id, c.course, c.name, c.score, c.total, c.code, c.issued_on, u.email FROM skill_certificates c JOIN users u ON u.id = c.user_id WHERE c.code = ?").get(code.trim().toUpperCase()) as IssuedRow | undefined;
  return r && isSkill(r.course) ? { ...r } : null;
}

/** How many learners started each course and how many passed its final test. */
export async function courseNumbers(): Promise<{ course: SkillId; name: string; learners: number; passed: number }[]> {
  await connection();
  const d = getDb();
  return SKILLS.map((s) => {
    const learners = (d.prepare("SELECT COUNT(*) AS n FROM acca_papers WHERE paper = ?").get(s.id) as { n: number }).n;
    const passed = (d.prepare("SELECT COUNT(DISTINCT user_id) AS n FROM acca_mocks WHERE paper = ? AND number IS NULL AND instant = 0 AND total >= ? AND finished_at IS NOT NULL AND score * 100 >= ? * total").get(s.id, FINAL_TEST.questions, FINAL_TEST.pass) as { n: number }).n;
    return { course: s.id, name: skillInfo(s.id).name, learners, passed };
  });
}
