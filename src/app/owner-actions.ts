"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { COURSE_TYPES } from "@/content/course-types";
import { adoptSyllabus, parseSyllabusChoice } from "@/lib/homeschool";

// Owner-only: courses, course types, tutor assignment and roles.

function text(fd: FormData, key: string, max: number, required = true): string {
  const v = String(fd.get(key) ?? "").trim();
  if (required && !v) throw new Error(`${key} is required`);
  if (v.length > max) throw new Error(`${key} is too long`);
  return v;
}

export async function saveCourse(fd: FormData) {
  await requireUser("owner");
  const id = Number(fd.get("course_id") || 0);
  const title = text(fd, "title", 200);
  const type = String(fd.get("course_type"));
  if (!(type in COURSE_TYPES)) throw new Error("Choose a course type");
  const code = text(fd, "signup_code", 60, false) || null;
  if (code && !/^[A-Za-z0-9-]{4,60}$/.test(code)) throw new Error("Join codes use 4-60 letters, numbers or dashes");
  const tutorId = Number(fd.get("tutor_id") || 0) || null;
  const status = fd.get("status") === "archived" ? "archived" : "active";
  const d = getDb();
  if (tutorId && !d.prepare("SELECT 1 FROM users WHERE id = ? AND role IN ('tutor','owner')").get(tutorId)) throw new Error("Tutor not found");
  if (code && d.prepare("SELECT 1 FROM courses WHERE signup_code = ? COLLATE NOCASE AND id != ?").get(code, id)) {
    throw new Error("Another course already uses that join code");
  }
  if (id > 0) {
    d.prepare("UPDATE courses SET title = ?, course_type = ?, signup_code = ?, tutor_id = ?, status = ? WHERE id = ?").run(
      title, type, code, tutorId, status, id,
    );
    revalidatePath("/owner");
    redirect("/owner");
  }
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50)}-${Date.now().toString(36)}`;
  const syllabus = parseSyllabusChoice(fd.get("syllabus"));
  if (fd.get("syllabus") && !syllabus) throw new Error("Choose a syllabus from the list");
  const courseId = Number(
    d.prepare("INSERT INTO courses (slug, title, course_type, signup_code, tutor_id, status) VALUES (?, ?, ?, ?, ?, ?)").run(
      slug, title, type, code, tutorId, status,
    ).lastInsertRowid,
  );
  if (syllabus) adoptSyllabus(courseId, syllabus.grade, syllabus.subject);
  revalidatePath("/owner");
  redirect("/owner");
}

/** Make someone a tutor or a student. The owner role is only given by OWNER_INVITE_CODE at sign-up. */
export async function setRole(fd: FormData) {
  const me = await requireUser("owner");
  const userId = Number(fd.get("user_id"));
  const role = fd.get("role") === "tutor" ? "tutor" : "student";
  if (!Number.isInteger(userId) || userId <= 0 || userId === me.id) throw new Error("Invalid account");
  const d = getDb();
  const u = d.prepare("SELECT role FROM users WHERE id = ?").get(userId) as { role: string } | undefined;
  if (!u || u.role === "owner" || u.role === "parent") throw new Error("Account not found");
  d.prepare("UPDATE users SET role = ? WHERE id = ?").run(role, userId);
  if (role === "student") d.prepare("UPDATE courses SET tutor_id = NULL WHERE tutor_id = ?").run(userId);
  revalidatePath("/owner/people");
}
