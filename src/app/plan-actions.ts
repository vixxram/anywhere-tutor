"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionState } from "@/components/action-form";
import { OWNER_PLANS, PLAN_IDS, PLAN_TEXT, TERMS } from "@/content/plans";
import { requireUser } from "@/lib/auth";
import { choice, errorText, intField, optionalInt, optionalText, rangeField } from "@/lib/form";
import { cancelTransfer, giveMonths, savePlanSettings, sentTransfer, settle, startPlanPayment, TRANSFER_KEYS, transferNotFound, tutorPlansOn, type TransferDetails } from "@/lib/plans";
import { appUrl } from "@/lib/url";

async function payer() {
  const user = await requireUser();
  if (user.role !== "parent" && !(user.role === "tutor" && tutorPlansOn())) throw new Error("Not found");
  return { user, home: user.role === "parent" ? "/parent/billing" : "/tutor/billing" };
}

export async function payPlan(_: ActionState, fd: FormData): Promise<ActionState> {
  let to: string;
  try {
    const { user, home } = await payer();
    const months = intField(fd, "months");
    if (!TERMS.some((t) => t.months === months)) throw new Error("Choose the number of months");
    to = await startPlanPayment(user, { plan: choice(fd, "plan", PLAN_IDS), units: optionalInt(fd, "units") ?? 1, months, method: choice(fd, "method", ["card", "transfer"]) }, home, await appUrl());
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(to);
}

export async function transferSent(_: ActionState, fd: FormData): Promise<ActionState> {
  const { user, home } = await payer();
  if (!sentTransfer(user, intField(fd, "id"), optionalText(fd, "note", 80))) return { error: "This payment is closed. Start a new one." };
  revalidatePath(home);
  return { ok: PLAN_TEXT.waiting };
}

export async function dropTransfer(fd: FormData) {
  const { user, home } = await payer();
  cancelTransfer(user, intField(fd, "id"));
  redirect(home);
}

export async function checkPayment(fd: FormData) {
  const user = await requireUser("owner");
  const id = intField(fd, "id");
  if (choice(fd, "do", ["confirm", "missing"]) === "confirm") settle(id, user.id);
  else transferNotFound(id);
  revalidatePath("/owner/billing");
}

export async function giveFreeMonths(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("owner");
  try {
    giveMonths(intField(fd, "user_id"), rangeField(fd, "months", 1, 24, 1), user.id);
  } catch (e) {
    return { error: errorText(e) };
  }
  revalidatePath("/owner/billing");
  return { ok: OWNER_PLANS.giveDone };
}

export async function saveBillingSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  savePlanSettings(Object.fromEntries(TRANSFER_KEYS.map((k) => [k, optionalText(fd, k, 100)])) as TransferDetails, fd.has("tutors"), fd.has("lock"));
  revalidatePath("/", "layout");
  return { ok: OWNER_PLANS.saved };
}
