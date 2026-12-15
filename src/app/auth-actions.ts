"use server";

import { createHash, randomBytes } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { generateSchedule } from "@/lib/billing";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, currentUser, destroySession, missingConsents, recordConsents, requireUser } from "@/lib/auth";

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

  // Tutors sign up with the tutor invite code. Students need the course code if one is set.
  const tutorCode = process.env.TUTOR_INVITE_CODE;
  const studentCode = process.env.STUDENT_SIGNUP_CODE;
  let role: "student" | "tutor" = "student";
  if (tutorCode && code === tutorCode) role = "tutor";
  else if (studentCode && code !== studentCode) return { error: "That course code is not right. Ask your tutor for it.", values };

  const d = getDb();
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
    if (role === "student") {
      // Pilot: one course. Copy its fee plan so later price changes don't alter this student's plan.
      const course = d.prepare("SELECT id, fee_total_cents, instalment_count FROM courses ORDER BY id LIMIT 1").get() as
        | { id: number; fee_total_cents: number | null; instalment_count: number | null }
        | undefined;
      if (course) {
        const enrolment = d.prepare("INSERT INTO enrolments (user_id, course_id, fee_total_cents, instalment_count) VALUES (?, ?, ?, ?)").run(
          userId,
          course.id,
          course.fee_total_cents,
          course.instalment_count,
        );
        generateSchedule(d, Number(enrolment.lastInsertRowid)); // no-op until the tutor sets the fee plan
      }
    }
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  await createSession(userId);
  redirect(role === "tutor" ? "/tutor" : "/student");
}

const MAX_FAILURES = 5;

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const d = getDb();
  // Slow down password guessing: after MAX_FAILURES wrong tries for an email, wait 15 minutes.
  const failures = (
    d.prepare("SELECT COUNT(*) AS n FROM login_failures WHERE email = ? AND created_at >= datetime('now', '-15 minutes')").get(email) as { n: number }
  ).n;
  if (failures >= MAX_FAILURES) {
    return { error: "Too many wrong passwords. Wait 15 minutes, or use \"Forgot your password?\".", values: { email } };
  }
  const user = d.prepare("SELECT id, role, password_hash FROM users WHERE email = ?").get(email) as
    | { id: number; role: string; password_hash: string }
    | undefined;
  if (!user || !verifyPassword(password, user.password_hash)) {
    d.prepare("INSERT INTO login_failures (email) VALUES (?)").run(email);
    return { error: "Email or password is not right.", values: { email } };
  }
  d.prepare("DELETE FROM login_failures WHERE email = ?").run(email);
  await createSession(user.id);
  redirect(user.role === "tutor" ? "/tutor" : "/student");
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
  redirect(user.role === "tutor" ? "/tutor" : "/student");
}

// ---------- Password reset ----------
// There is no email sending yet, so a student who forgot their password asks
// here; the tutor sees the request and sends a one-time link (e.g. on WhatsApp).

const RESET_HOURS = 24;
const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");

export async function requestPasswordReset(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase().slice(0, 200);
  if (!email) return { error: "Enter your email address." };
  const d = getDb();
  const user = d.prepare("SELECT id FROM users WHERE email = ?").get(email) as { id: number } | undefined;
  // Same answer whether or not the account exists, so emails can't be probed.
  if (user) {
    const pending = d
      .prepare("SELECT 1 FROM password_resets WHERE user_id = ? AND token_hash IS NULL AND used_at IS NULL AND created_at >= datetime('now', '-1 day')")
      .get(user.id);
    if (!pending) d.prepare("INSERT INTO password_resets (user_id) VALUES (?)").run(user.id);
  }
  return { error: undefined, values: { done: "1" } };
}

export type ResetLinkState = { link?: string; name?: string; error?: string };

/** Tutor only: make a one-time reset link for a student, to send them directly. */
export async function createResetLink(_prev: ResetLinkState, fd: FormData): Promise<ResetLinkState> {
  await requireUser("tutor");
  const userId = Number(fd.get("user_id"));
  if (!Number.isInteger(userId) || userId <= 0) return { error: "Invalid student" };
  const d = getDb();
  const student = d.prepare("SELECT id, name FROM users WHERE id = ? AND role = 'student'").get(userId) as { id: number; name: string } | undefined;
  if (!student) return { error: "Student not found" };
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + RESET_HOURS * 3600_000).toISOString();
  d.exec("BEGIN");
  try {
    // Close the student's open requests and any earlier unused links.
    d.prepare("UPDATE password_resets SET used_at = datetime('now') WHERE user_id = ? AND used_at IS NULL").run(userId);
    d.prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)").run(userId, sha256(token), expires);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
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
  if (!row) return { error: "This link has expired or was already used. Ask your tutor for a new one." };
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
  redirect(user.role === "tutor" ? "/tutor" : "/student");
}
