"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { finishMock, markHeard, myPapers, practiceSet, saveAnswers, setExamDate, setPapers, startMock, startNumberedMock } from "@/lib/acca";
import { isPaper, PAPERS, type PaperId } from "@/content/acca/info";
import { MOST_MOCKS } from "@/content/acca/mocks";
import { PRACTICE_MODES, type Ask } from "@/content/acca/types";

// The ACCA school. Practice answers come from the browser as the option picked; the server marks them.

const PaperSchema = z.custom<PaperId>(isPaper, "Unknown paper");

export async function choosePapers(fd: FormData) {
  const user = await requireUser("student");
  const picked = fd.getAll("paper").filter(isPaper);
  setPapers(user.id, PAPERS.map((p) => p.id).filter((p) => picked.includes(p)));
  revalidatePath("/student", "layout");
  redirect("/student/exams");
}

export async function saveExamDate(fd: FormData) {
  const user = await requireUser("student");
  const paper = PaperSchema.parse(fd.get("paper"));
  const raw = String(fd.get("exam_on") ?? "");
  const ok = z.iso.date().safeParse(raw).success;
  setExamDate(user.id, paper, ok ? raw : null);
  revalidatePath(`/student/exams/${paper}`);
}

const AnswersSchema = z.array(z.object({ key: z.string().max(60), seed: z.number().int().positive().max(2 ** 31).nullable(), picked: z.string().max(400) })).min(1).max(200);

export async function submitAnswers(answers: unknown): Promise<{ ok: true }> {
  const user = await requireUser("student");
  saveAnswers(user.id, AnswersSchema.parse(answers));
  return { ok: true };
}

const MoreSchema = z.object({ paper: PaperSchema.nullable(), mode: z.enum(PRACTICE_MODES), unit: z.string().max(10).optional(), skip: z.array(z.string().max(60)).max(50) });

export async function moreQuestions(input: unknown): Promise<Ask[]> {
  const user = await requireUser("student");
  const { paper, mode, unit, skip } = MoreSchema.parse(input);
  const papers = paper ? [paper] : (await myPapers(user.id)).map((p) => p.paper);
  return practiceSet(user.id, papers, mode, unit, skip);
}

export async function beginMock(fd: FormData) {
  const user = await requireUser("student");
  const paper = PaperSchema.parse(fd.get("paper"));
  const number = z.coerce.number().int().min(1).max(MOST_MOCKS).nullable().parse(fd.get("number"));
  const id = number === null ? startMock(user.id, paper, fd.get("size") === "short") : startNumberedMock(user.id, paper, number, fd.get("how") !== "timed");
  if (id === null) redirect("/student/exams/mocks");
  redirect(`/student/exams/mocks/${id}`);
}

export async function handInMock(id: unknown, picked: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser("student");
  const ok = finishMock(user.id, z.number().int().positive().parse(id), z.array(z.string().max(400).nullable()).max(200).parse(picked));
  revalidatePath("/student/exams/mocks");
  return { ok };
}

export async function episodeHeard(episode: unknown): Promise<void> {
  const user = await requireUser("student");
  markHeard(user.id, z.string().max(20).parse(episode));
}
