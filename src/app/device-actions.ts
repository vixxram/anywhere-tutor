"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { currentUser, requireUser } from "@/lib/auth";
import { isPushService, removePushDevice, savePushDevice, sendPush } from "@/lib/push";
import { setSetting } from "@/lib/settings";
import { APP_STORE, PUSH } from "@/content/offline";
import type { ActionState } from "@/components/action-form";

// Alerts on a person's own devices, and the owner's settings for the Google Play app.

const b64 = z.string().regex(/^[\w-]+=*$/);
const Endpoint = z.string().max(1000).refine(isPushService, "Unknown push service");
const Subscription = z.object({ endpoint: Endpoint, keys: z.object({ p256dh: b64.max(200), auth: b64.max(60) }) });

export async function savePush(subscription: unknown, device: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser();
  const s = Subscription.safeParse(subscription);
  if (!s.success) return { ok: false };
  savePushDevice(user.id, { endpoint: s.data.endpoint, ...s.data.keys, device: z.string().max(80).catch("").parse(device) });
  return { ok: true };
}

/** Also called while signing out, so it does not redirect. */
export async function removePush(endpoint: unknown): Promise<void> {
  const user = await currentUser();
  if (user) removePushDevice(user.id, z.string().max(1000).parse(endpoint));
}

export async function testPush(endpoint: unknown): Promise<{ ok: boolean }> {
  const user = await requireUser();
  return { ok: (await sendPush(user.id, { ...PUSH.testNote, url: "/notifications", tag: "test" }, z.string().max(1000).parse(endpoint))) > 0 };
}

export async function savePlayApp(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  const name = String(fd.get("package") ?? "").trim();
  const prints = String(fd.get("prints") ?? "").toUpperCase().split(/[\s,]+/).filter(Boolean);
  if (name && !/^[a-z]\w*(\.[a-z]\w*)+$/i.test(name)) return { error: APP_STORE.badPackage };
  if (prints.length > 10 || prints.some((p) => !/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(p))) return { error: APP_STORE.badPrint };
  setSetting("play_package", name.slice(0, 200));
  setSetting("play_prints", prints.join("\n"));
  revalidatePath("/owner/app");
  return { ok: APP_STORE.saved };
}
