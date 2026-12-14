"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { createSession, currentUser, destroySession, missingConsents, recordConsents } from "@/lib/auth";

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
        d.prepare("INSERT INTO enrolments (user_id, course_id, fee_total_cents, instalment_count) VALUES (?, ?, ?, ?)").run(
          userId,
          course.id,
          course.fee_total_cents,
          course.instalment_count,
        );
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

export async function login(_prev: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const user = getDb().prepare("SELECT id, role, password_hash FROM users WHERE email = ?").get(email) as
    | { id: number; role: string; password_hash: string }
    | undefined;
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: "Email or password is not right.", values: { email } };
  }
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
