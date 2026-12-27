import { connection } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { storeOfflineWork, SyncSchema } from "@/lib/offline";
import { z } from "zod";

// Work done on saved lessons without a connection. The device says whose work it is, so that a
// brother's or sister's answers are never stored under the wrong name.
const Body = z.object({ user: z.number().int().positive(), items: SyncSchema });

export async function POST(req: Request) {
  await connection();
  if (!req.headers.get("content-type")?.includes("application/json")) return new Response(null, { status: 415 });
  const user = await currentUser();
  if (!user || user.role !== "student" || missingConsents(user.id).length > 0) return new Response(null, { status: 401 });
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return new Response(null, { status: 400 });
  if (body.data.user !== user.id) return new Response(null, { status: 409 });
  return Response.json({ done: storeOfflineWork(user, body.data.items) }, { headers: { "Cache-Control": "no-store" } });
}
