"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ActionState } from "@/components/action-form";
import { isSkill, type SkillId } from "@/content/skills/info";
import { SKILLS_OWNER, SKILLS_TEXT } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { claimCertificate, saveCertSettings, startCourse, startFinalTest } from "@/lib/skills";

// NuLekol Skills. Practice answers and the test itself go through acca-actions.ts, which marks on the server.

const Course = z.custom<SkillId>(isSkill, "Unknown course");

export async function beginCourse(fd: FormData) {
  const user = await requireUser("student");
  const course = Course.parse(fd.get("course"));
  startCourse(user.id, course);
  revalidatePath("/student", "layout");
  redirect(`/student/skills/${course}`);
}

export async function beginFinalTest(fd: FormData) {
  const user = await requireUser("student");
  const course = Course.parse(fd.get("course"));
  const id = await startFinalTest(user.id, course);
  redirect(id ? `/student/skills/test/${id}` : `/student/skills/${course}`);
}

export async function getCertificate(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("student");
  const course = Course.parse(fd.get("course"));
  const r = await claimCertificate(user.id, course, user.name);
  if (!r.ok) return { error: SKILLS_TEXT.cert[r.why] };
  revalidatePath(`/student/skills/${course}`);
  redirect(`/student/skills/${course}/certificate`);
}

export async function saveCertificates(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  const text = (name: string, max: number) => z.string().max(max).parse(String(fd.get(name) ?? "").trim());
  const on = fd.get("on") === "1";
  // Switching them on is the owner's statement that NuLekol may issue them.
  if (on && fd.get("confirm") !== "1") return { error: SKILLS_OWNER.needConfirm };
  saveCertSettings({ on, reg: text("reg", 80), signer: text("signer", 80), role: text("role", 80) });
  revalidatePath("/", "layout");
  return { ok: SKILLS_OWNER.saved };
}
