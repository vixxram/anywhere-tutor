"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { ageFrom, createChild, managesChild, mustLearnWithParent, USERNAME_RE } from "@/lib/homeschool";
import { finishSheet, moveTrack, openSheet, recheck, startPlan, stepsPlan, stepsTracks, type SheetResult } from "@/lib/steps";
import { isLevel, isPace, isStepsSubject, type PaceId } from "@/content/steps/levels";
import type { StepsSubject } from "@/content/steps/types";

// Prof Lakaz. The parent sets up and steers the plan; the child does the sheets.

export type StepsState = { error?: string };

const PlanSchema = z.object({
  grade: z.coerce.number().refine(isLevel, "Pick your child's grade"),
  pace: z.custom<PaceId>(isPace, "Pick how many days a week"),
});
const NewChildSchema = PlanSchema.extend({
  name: z.string().trim().min(2, "Enter your child's name").max(100),
  birth_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter your child's date of birth"),
  username: z.string().trim().toLowerCase().refine((u) => u === "" || USERNAME_RE.test(u), "Usernames are 3 to 40 letters, numbers, dots or dashes").default(""),
  password: z.string().max(200).default(""),
});

function subjectsOf(fd: FormData): StepsSubject[] {
  return [...new Set(fd.getAll("subjects").map(String))].filter(isStepsSubject);
}
/** The managed child in the form, or an error. */
function childOf(parentId: number, fd: FormData): number {
  const id = Number(fd.get("child_id"));
  if (!Number.isInteger(id) || !managesChild(parentId, id)) throw new Error("Not found");
  return id;
}
function subjectOf(fd: FormData): StepsSubject {
  const s = String(fd.get("subject"));
  if (!isStepsSubject(s)) throw new Error("Invalid subject");
  return s;
}
const taken = (username: string) => Boolean(getDb().prepare("SELECT 1 FROM users WHERE email = ?").get(username));

/** A username made from the child's name, for parents who leave it blank. */
function makeUsername(name: string): string {
  const base = name.normalize("NFD").replace(/[^a-zA-Z]/g, "").toLowerCase().slice(0, 20) || "child";
  let u = `${base}${randomInt(100, 1000)}`;
  while (taken(u) || !USERNAME_RE.test(u)) u = `${base}${randomInt(1000, 1_000_000)}`;
  return u;
}

/** Add a child of any grade and start their plan. */
export async function addStepsChild(_prev: StepsState, fd: FormData): Promise<StepsState> {
  const user = await requireUser("parent");
  const parsed = NewChildSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { name, birth_date, grade, pace, password } = parsed.data;
  const age = ageFrom(birth_date);
  if (age === null || age < 2 || age > 21) return { error: "Check the date of birth" };
  const subjects = subjectsOf(fd);
  if (!subjects.length) return { error: "Pick at least one subject" };
  const alone = !mustLearnWithParent(birth_date);
  if (alone && password && password.length < 8) return { error: "Use at least 8 characters for your child's password" };
  const username = parsed.data.username || makeUsername(name);
  if (taken(username)) return { error: "That username is taken. Try another." };
  const childId = createChild(user.id, { name, birthDate: birth_date, username, password: alone && password ? password : null });
  startPlan(childId, { grade, pace, subjects });
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}&new=1`);
}

/** Start or change the plan of a child the parent already runs: grade, pace, subjects. */
export async function saveStepsPlan(_prev: StepsState, fd: FormData): Promise<StepsState> {
  const user = await requireUser("parent");
  const childId = childOf(user.id, fd);
  const parsed = PlanSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const subjects = subjectsOf(fd);
  if (!subjects.length) return { error: "Pick at least one subject" };
  startPlan(childId, { ...parsed.data, subjects });
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}`);
}

/** Add one more subject to a child's plan, keeping the grade, the pace and the other subjects. */
export async function addStepsSubject(fd: FormData) {
  const user = await requireUser("parent");
  const childId = childOf(user.id, fd);
  const subject = subjectOf(fd);
  const plan = await stepsPlan(childId);
  if (!plan) throw new Error("Make a plan first");
  const live = stepsTracks(childId).filter((t) => t.status !== "paused").map((t) => t.subject);
  startPlan(childId, { grade: plan.grade, pace: plan.pace, subjects: [...new Set([...live, subject])] });
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}`);
}

/** Put the child at the start of a unit the parent picked. */
export async function moveSteps(fd: FormData) {
  const user = await requireUser("parent");
  const childId = childOf(user.id, fd);
  const level = Number(fd.get("level"));
  const unit = Number(fd.get("unit"));
  const subject = subjectOf(fd);
  if (!isLevel(level, subject) || !Number.isInteger(unit) || unit < 0 || unit > 11) throw new Error("Pick a unit from the list");
  moveTrack(childId, subject, level, unit);
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}`);
}

export async function recheckSteps(fd: FormData) {
  const user = await requireUser("parent");
  const childId = childOf(user.id, fd);
  recheck(childId, subjectOf(fd));
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}`);
}

/** A sheet done on paper: the parent marks it with the answer page and types the score. */
export async function recordPaperSheet(fd: FormData) {
  const user = await requireUser("parent");
  const childId = childOf(user.id, fd);
  const subject = subjectOf(fd);
  const score = Number(fd.get("score"));
  const minutes = Number(fd.get("minutes") || 0);
  if (!Number.isInteger(score) || score < 0 || score > 100 || !Number.isFinite(minutes) || minutes < 0 || minutes > 180) throw new Error("Check the score and the minutes");
  const open = openSheet(childId, subject);
  // The form names the sheet that was printed, so the score cannot land on another one.
  if (!open || open.sheet.kind === "placement" || open.id !== Number(fd.get("sheet_id"))) redirect(`/parent/prof-lakaz?child=${childId}`);
  finishSheet(childId, open.id, null, minutes * 60, score);
  revalidatePath("/parent", "layout");
  redirect(`/parent/prof-lakaz?child=${childId}`);
}

const AnswersSchema = z.object({ id: z.number().int().positive(), answers: z.array(z.string().max(500)).max(40), seconds: z.number().min(0).max(86400) });

/** The child finished a sheet: mark it here, and say what comes next. */
export async function submitSheet(input: { id: number; answers: string[]; seconds: number }): Promise<SheetResult | { error: string }> {
  const user = await requireUser("student");
  const parsed = AnswersSchema.safeParse(input);
  if (!parsed.success) return { error: "Something went wrong. Please start the sheet again." };
  const r = finishSheet(user.id, parsed.data.id, parsed.data.answers, parsed.data.seconds);
  if (!r) return { error: "This sheet was already finished. Go back to see your next one." };
  revalidatePath("/student", "layout");
  return r;
}
