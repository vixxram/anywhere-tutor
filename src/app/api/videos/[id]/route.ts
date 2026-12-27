import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { canWatch, getVideo, saveView } from "@/lib/videos";
import { serveFile } from "@/lib/serve-file";

type Ctx = { params: Promise<{ id: string }> };

async function open(params: Ctx["params"]) {
  await connection();
  const user = await currentUser();
  const id = Number((await params).id);
  const v = Number.isInteger(id) ? getVideo(id) : undefined;
  return user && v && canWatch(user, v) ? { user, v } : null;
}

/** The uploaded file. */
export async function GET(req: Request, { params }: Ctx) {
  const o = await open(params);
  if (!o || o.v.source !== "file") return new Response("Not found", { status: 404 });
  return serveFile(req, o.v.ref, o.v.mime ?? "video/mp4", o.v.title);
}

/** Where a learner is in the video. */
export async function POST(req: Request, { params }: Ctx) {
  const o = await open(params);
  if (!o) return new Response(null, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as { position?: number; percent?: number };
  const position = Number(b.position), percent = Number(b.percent);
  if (o.user.role !== "student") return Response.json({ done: false });
  if (!Number.isFinite(position) || !Number.isFinite(percent) || position < 0 || percent < 0 || percent > 100) return new Response(null, { status: 400 });
  return Response.json({ done: saveView(o.user.id, o.v.id, position, percent) });
}
