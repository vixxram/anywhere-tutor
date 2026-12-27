"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import type { ActionState } from "@/components/action-form";
import { isPaper } from "@/content/acca/info";
import { WRITTEN } from "@/content/acca/written-text";
import { attemptToMark, deleteWritten, isMarker, releaseWritten, saveSelfMarks, saveWritten, sendBlock, sendToMarker, setMarkers, startWritten, tasksOf } from "@/lib/acca-written";
import { reviewWritten } from "@/lib/ai-written";
import { requireUser } from "@/lib/auth";
import { choice, errorText, intField, optionalText, textField } from "@/lib/form";

const Id = z.number().int().positive();
const Answers = z.record(z.string().max(12), z.object({ text: z.string().max(30_000), sheet: z.record(z.string().max(4), z.string().max(300)) }));

export async function beginWritten(fd: FormData) {
  const user = await requireUser("student");
  const paper = fd.get("paper");
  const id = isPaper(paper) ? startWritten(user.id, paper, textField(fd, "mock", 10), choice(fd, "how", ["timed", "free"]) === "timed") : null;
  redirect(id ? `/student/exams/written/${id}` : "/student/exams/written");
}

export async function keepWritten(id: unknown, answers: unknown, handIn: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser("student");
  const n = Id.parse(id), done = z.boolean().parse(handIn);
  const ok = saveWritten(user.id, n, Answers.parse(answers), done);
  if (ok && done) revalidatePath("/student/exams/written", "layout");
  return { ok };
}

export async function markMyself(id: unknown, marks: unknown): Promise<void> {
  const user = await requireUser("student");
  saveSelfMarks(user.id, Id.parse(id), z.record(z.string().max(12), z.array(z.number().int().min(0).max(50)).max(50)).parse(marks));
}

export async function removeWritten(fd: FormData) {
  const user = await requireUser("student");
  deleteWritten(user.id, intField(fd, "id"));
  revalidatePath("/student/exams/written");
  redirect("/student/exams/written");
}

export async function sendWritten(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("student");
  try {
    const id = intField(fd, "id");
    const block = sendBlock(user.id);
    if (block) return { error: WRITTEN[block] };
    if (!sendToMarker(user, id)) throw new Error("This mock was already sent.");
    after(() => reviewWritten(id));
    revalidatePath(`/student/exams/written/${id}`);
    return { ok: WRITTEN.sent };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function chooseMarkers(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  setMarkers(fd.getAll("marker").map(Number).filter((n) => Number.isSafeInteger(n) && n > 0));
  revalidatePath("/tutor", "layout");
  return { ok: "Saved." };
}

async function toMark(fd: FormData) {
  const user = await requireUser("tutor");
  const a = isMarker(user) ? await attemptToMark(intField(fd, "id")) : null;
  if (!a) throw new Error("Not found");
  return { user, a };
}

export async function draftWritten(fd: FormData) {
  const { a } = await toMark(fd);
  await reviewWritten(a.id);
  revalidatePath(`/tutor/acca/${a.id}`);
}

export async function sendMarks(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { user, a } = await toMark(fd);
    const marks = Object.fromEntries(tasksOf(a.content).map((t) => {
      const raw = String(fd.get(`marks:${t.id}`) ?? "").trim(), n = Number(raw);
      if (!raw || !Number.isFinite(n) || n < 0 || n > t.marks || (n * 2) % 1) throw new Error(`Give 0 to ${t.marks}, in whole or half marks, for: ${t.task.slice(0, 60)}`);
      return [t.id, { marks: n, comment: optionalText(fd, `comment:${t.id}`, 4000) }];
    }));
    releaseWritten(user.id, a, marks, textField(fd, "feedback", 20000, "Advice"));
  } catch (e) {
    return { error: errorText(e) };
  }
  revalidatePath("/tutor/acca");
  redirect("/tutor/acca?sent=1");
}
