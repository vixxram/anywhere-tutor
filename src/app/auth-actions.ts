"use server";

import { createHash, randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { generateSchedule } from "@/lib/billing";
import { canAccess } from "@/lib/scope";
import { joinHomeSchool, linkParentToCode, ownerForPartnerCode, studentForFamilyCode } from "@/lib/family";
import { mustLearnWithParent } from "@/lib/homeschool";
import { emailConfigured, notify, sendEmail } from "@/lib/notify";
import { FAMILY_SIGNUP } from "@/content/offer";
import { MESSAGES } from "@/content/messages";
import { hashPassword, verifyPassword } from "@/lib/password";
import { openAcca, setPapers } from "@/lib/acca";
import { isPaper } from "@/content/acca/info";
import { isSkill } from "@/content/skills/info";
import { startCourse } from "@/lib/skills";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { createSession, currentUser, destroySession, homeFor, missingConsents, recordConsents, requireUser, type Role } from "@/lib/auth";

export type FormState = { error?: string; values?: Record<string, string> };

const SignupSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(200),
  password: z.string().min(10, "Use at least 10 characters for your password").max(200),
  code: z.string().trim().max(100).optional(),
  accept_privacy: z.literal("on", { message: "You must accept the privacy policy to sign up" }),
  accept_terms: z.literal("on", { message: "You must accept the terms and conditions to sign up" }),
});

export async function signup(_prev: FormState, fd: FormData): Promise<FormState> {
  const raw = Object.fromEntries(fd) as Record<string, string>;
  const values = { name: raw.name ?? "", email: raw.email ?? "", code: raw.code ?? "" };
  const parsed = SignupSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };
  const { name, email, password, code } = parsed.data;

  const d = getDb();
  // Owner and tutors sign up with their invite codes; students with their course's join code.
  const codeKey = code ? await codeTryKey() : null;
  if (codeKey && recentFailures(codeKey) >= MAX_CODE_FAILURES) return { error: "Too many wrong codes. Wait 15 minutes and try again.", values };
  let role: Role = "student";
  let join: CourseJoin | null = null;
  let acca = false;
  if (process.env.OWNER_INVITE_CODE && code === process.env.OWNER_INVITE_CODE) role = "owner";
  else if (process.env.TUTOR_INVITE_CODE && code === process.env.TUTOR_INVITE_CODE) role = "tutor";
  else if (code && studentForFamilyCode(code)) role = "parent"; // a learner's family code: a parent account
  else if (code && ownerForPartnerCode(code)) role = "parent"; // a partner code: joins a home school
  else if (!code && fd.get("account") === "home") {
    if (!FAMILY_SIGNUP.open) return { error: FAMILY_SIGNUP.text, values };
    role = "parent"; // a parent who home schools their children
  } else if (!code && fd.get("account") === "acca") {
    if (!ACCA_SIGNUP.open) return { error: ACCA_SIGNUP.paused.text, values };
    acca = true; // a student for the ACCA school: no course needed
  } else {
    join = courseForCode(code ?? "");
    if (!join && codeKey) d.prepare("INSERT INTO login_failures (email) VALUES (?)").run(codeKey);
    if (!join) return { error: "That code is not right. Students: ask your tutor for it. Parents: ask your child for their family code, or your partner for their partner code.", values };
  }

  if (d.prepare("SELECT 1 FROM users WHERE email = ?").get(email)) {
    return { error: "An account with this email already exists. Sign in instead.", values };
  }
  d.exec("BEGIN");
  let userId: number;
  try {
    userId = Number(
      d.prepare("INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)").run(email, name, hashPassword(password), role)
        .lastInsertRowid,
    );
    recordConsents(userId, ["privacy", "terms"]);
    if (role === "student" && join) enrol(userId, join);
    if (role === "parent" && code) linkParentToCode(userId, name, code);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  // A partner code: join that home school (its own transaction, so after the account exists).
  if (role === "parent" && code && ownerForPartnerCode(code)) joinHomeSchool(userId, name, code);
  await createSession(userId);
  if (acca) {
    const paper = fd.get("paper");
    if (isSkill(paper)) {
      startCourse(userId, paper);
      redirect(`/student/skills/${paper}`);
    }
    if (paper === "skills") {
      openAcca(userId);
      redirect("/student/skills");
    }
    if (isPaper(paper)) setPapers(userId, [paper]);
    else openAcca(userId);
    redirect("/student/exams");
  }
  redirect(homeFor(role as Role));
}

/**
 * The course a join code opens. A course's own code wins; STUDENT_SIGNUP_CODE (or no
 * code at all, when no course has one and the variable is unset) opens the first course.
 */
type CourseJoin = { courseId: number; classroomId: number | null };

function courseForCode(code: string): CourseJoin | null {
  const d = getDb();
  const trimmed = code.trim();
  if (trimmed) {
    const c = d.prepare("SELECT id FROM courses WHERE signup_code = ? COLLATE NOCASE AND status = 'active'").get(trimmed) as { id: number } | undefined;
    if (c) return { courseId: c.id, classroomId: null };
    // A classroom's code puts the student straight into that classroom.
    const r = d
      .prepare("SELECT r.id, r.course_id FROM classrooms r JOIN courses c ON c.id = r.course_id WHERE r.signup_code = ? COLLATE NOCASE AND r.status = 'active' AND c.status = 'active'")
      .get(trimmed) as { id: number; course_id: number } | undefined;
    if (r) return { courseId: r.course_id, classroomId: r.id };
  }
  const envCode = process.env.STUDENT_SIGNUP_CODE;
  const anyCourseCodes = d.prepare("SELECT 1 FROM courses WHERE signup_code IS NOT NULL").get();
  const openByEnv = envCode ? trimmed === envCode : !trimmed && !anyCourseCodes;
  if (!openByEnv) return null;
  const first = d.prepare("SELECT id FROM courses WHERE status = 'active' ORDER BY id LIMIT 1").get() as { id: number } | undefined;
  return first ? { courseId: first.id, classroomId: null } : null;
}

/** Enrol a student, copying the course's fee plan so later price changes don't alter it. */
function enrol(userId: number, { courseId, classroomId }: CourseJoin) {
  const d = getDb();
  const course = d.prepare("SELECT fee_total_cents, instalment_count FROM courses WHERE id = ?").get(courseId) as {
    fee_total_cents: number | null;
    instalment_count: number | null;
  };
  const r = d
    .prepare("INSERT INTO enrolments (user_id, course_id, fee_total_cents, instalment_count) VALUES (?, ?, ?, ?)")
    .run(userId, courseId, course.fee_total_cents, course.instalment_count);
  generateSchedule(d, Number(r.lastInsertRowid)); // no-op until the fee plan is set
  if (classroomId) d.prepare("INSERT OR IGNORE INTO classroom_members (classroom_id, user_id) VALUES (?, ?)").run(classroomId, userId);
}

/** A signed-in student joins another course with its join code. */
export async function joinCourse(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser("student");
  const code = String(fd.get("code") ?? "").trim().slice(0, 100);
  const join = code ? courseForCode(code) : null;
  if (!join) return { error: "That course code is not right. Ask your tutor for it." };
  const d = getDb();
  if (d.prepare("SELECT 1 FROM enrolments WHERE user_id = ? AND course_id = ?").get(user.id, join.courseId)) {
    if (join.classroomId && !d.prepare("SELECT 1 FROM classroom_members m JOIN classrooms r ON r.id = m.classroom_id WHERE m.user_id = ? AND r.course_id = ?").get(user.id, join.courseId)) {
      d.prepare("INSERT INTO classroom_members (classroom_id, user_id) VALUES (?, ?)").run(join.classroomId, user.id);
      revalidatePath("/student");
      return { values: { done: "1" } };
    }
    return { error: "You are already in that course." };
  }
  d.exec("BEGIN");
  try {
    enrol(user.id, join);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  revalidatePath("/student");
  return { values: { done: "1" } };
}

const MAX_FAILURES = 5;
// Higher than for passwords: a whole class can share one school connection.
const MAX_CODE_FAILURES = 20;

/** Failed tries in the last 15 minutes for an email, or for a sign-up code key. */
function recentFailures(key: string): number {
  const row = getDb().prepare("SELECT COUNT(*) AS n FROM login_failures WHERE email = ? AND created_at >= datetime('now', '-15 minutes')").get(key) as { n: number };
  return row.n;
}

/** Counts wrong sign-up codes per connection. Only a hash of the address is kept. */
async function codeTryKey(): Promise<string> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return `code:${sha256(ip).slice(0, 32)}`;
}

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const d = getDb();
  // Slow down password guessing: after MAX_FAILURES wrong tries for an email, wait 15 minutes.
  if (recentFailures(email) >= MAX_FAILURES) {
    return { error: "Too many wrong passwords. Wait 15 minutes, or use \"Forgot your password?\".", values: { email } };
  }
  const user = d.prepare("SELECT id, role, password_hash, managed_by, birth_date FROM users WHERE email = ?").get(email) as
    | { id: number; role: string; password_hash: string; managed_by: number | null; birth_date: string | null }
    | undefined;
  if (!user || !verifyPassword(password, user.password_hash)) {
    d.prepare("INSERT INTO login_failures (email) VALUES (?)").run(email);
    return { error: "Email or password is not right.", values: { email } };
  }
  d.prepare("DELETE FROM login_failures WHERE email = ?").run(email);
  if (user.managed_by && mustLearnWithParent(user.birth_date)) {
    return { error: "Young learners sign in with a parent: ask your parent to open your lessons with “Learn together”.", values: { email } };
  }
  await createSession(user.id);
  redirect(homeFor(user.role as Role));
}

export async function logout() {
  await destroySession();
  redirect("/login");
}

export async function acceptUpdatedConsents(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await currentUser();
  if (!user) redirect("/login");
  const missing = missingConsents(user.id);
  for (const doc of missing) {
    if (fd.get(`accept_${doc}`) !== "on") return { error: "Please accept both documents to continue." };
  }
  recordConsents(user.id, missing);
  redirect(homeFor(user.role as Role));
}

// ---------- Password reset ----------
// When email is set up, the link goes straight to the account's address. Until then the
// request is shown to the learner's tutor and to the owner (People page), who send a
// one-time link themselves.

const RESET_HOURS = 24;
const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

export async function requestPasswordReset(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  if (!email) return { error: "Enter your email address." };
  const d = getDb();
  const user = d.prepare("SELECT id, name FROM users WHERE email = ?").get(email) as { id: number; name: string } | undefined;
  // Same answer whether or not the account exists, so emails can't be probed.
  if (user && emailConfigured() && email.includes("@")) {
    // One email every 5 minutes at most. Sent after the reply, so timing gives nothing away.
    const recent = d
      .prepare("SELECT 1 FROM password_resets WHERE user_id = ? AND token_hash IS NOT NULL AND used_at IS NULL AND created_at >= datetime('now', '-5 minutes')")
      .get(user.id);
    if (!recent) {
      const url = `/reset-password/${issueResetToken(user.id)}`;
      after(() => sendEmail(email, { ...MESSAGES.passwordReset(RESET_HOURS), url }).catch((e) => console.error("Reset email failed", user.id, e)));
    }
  } else if (user) {
    const pending = d
      .prepare("SELECT 1 FROM password_resets WHERE user_id = ? AND token_hash IS NULL AND used_at IS NULL AND created_at >= datetime('now', '-1 day')")
      .get(user.id);
    if (!pending) {
      const id = d.prepare("INSERT INTO password_resets (user_id) VALUES (?)").run(user.id).lastInsertRowid;
      const owners = d.prepare("SELECT id FROM users WHERE role = 'owner'").all() as { id: number }[];
      notify(owners.map((o) => o.id), { kind: "account", ...MESSAGES.resetRequested(user.name), url: "/owner/people", key: `reset:${id}` });
    }
  }
  return { error: undefined, values: { done: "1" } };
}

/** A new one-time token for the account; closes its open requests and earlier unused links. */
function issueResetToken(userId: number): string {
  const d = getDb();
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + RESET_HOURS * 3600_000).toISOString();
  d.exec("BEGIN");
  try {
    d.prepare("UPDATE password_resets SET used_at = datetime('now') WHERE user_id = ? AND used_at IS NULL").run(userId);
    d.prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)").run(userId, sha256(token), expires);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  return token;
}

export type ResetLinkState = { link?: string; name?: string; error?: string };

/** Tutor only: make a one-time reset link for a student, to send them directly. */
export async function createResetLink(_prev: ResetLinkState, fd: FormData): Promise<ResetLinkState> {
  const me = await requireUser("tutor");
  const userId = Number(fd.get("user_id"));
  if (!Number.isInteger(userId) || userId <= 0) return { error: "Invalid account" };
  const d = getDb();
  // Tutors: students in their own courses. Owner: any account except another owner's.
  const student = d
    .prepare(`SELECT id, name FROM users WHERE id = ? AND ${me.role === "owner" ? "role != 'owner'" : "role = 'student'"}`)
    .get(userId) as { id: number; name: string } | undefined;
  if (!student || (me.role !== "owner" && !canAccess(me, { userId }))) return { error: "Account not found" };
  const token = issueResetToken(userId);
  revalidatePath("/tutor/students");
  return { link: `${await baseUrl()}/reset-password/${token}`, name: student.name };
}

async function baseUrl() {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

const ResetSchema = z.object({
  token: z.string().min(20).max(100),
  password: z.string().min(10, "Use at least 10 characters for your password").max(200),
  confirm: z.string(),
});

export async function resetPassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = ResetSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { token, password, confirm } = parsed.data;
  if (password !== confirm) return { error: "The two passwords don't match." };
  const d = getDb();
  const row = d
    .prepare("SELECT id, user_id FROM password_resets WHERE token_hash = ? AND used_at IS NULL AND expires_at > ?")
    .get(sha256(token), new Date().toISOString()) as { id: number; user_id: number } | undefined;
  if (!row) return { error: "This link has expired or was already used. Ask for a new one with “Forgot your password?”." };
  const user = d.prepare("SELECT email, role FROM users WHERE id = ?").get(row.user_id) as { email: string; role: string };
  d.exec("BEGIN");
  try {
    d.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hashPassword(password), row.user_id);
    d.prepare("UPDATE password_resets SET used_at = datetime('now') WHERE id = ?").run(row.id);
    d.prepare("DELETE FROM sessions WHERE user_id = ?").run(row.user_id); // sign out everywhere
    d.prepare("DELETE FROM login_failures WHERE email = ?").run(user.email);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  await createSession(row.user_id);
  redirect(homeFor(user.role as Role));
}
