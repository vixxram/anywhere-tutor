import { connection } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { bundleFor } from "@/lib/offline";

// One lesson to keep on the learner's device.
export async function GET(_req: Request, ctx: RouteContext<"/api/offline/[key]">) {
  await connection();
  const { key } = await ctx.params;
  const user = await currentUser();
  if (!user || missingConsents(user.id).length > 0) return new Response("Sign in first", { status: 401 });
  const bundle = await bundleFor(user, key);
  return bundle ? Response.json(bundle, { headers: { "Cache-Control": "private, no-store" } }) : new Response("Not found", { status: 404 });
}
