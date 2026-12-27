import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { waitFor } from "@/lib/live";
import { act, getRoom, lastEvent, leave, newsFor, roleIn, seen, stateKey, stateOf, type Doing } from "@/lib/rooms";

type Ctx = { params: Promise<{ key: string }> };
const PEER = /^[\w-]{6,40}$/;

async function enter(params: Ctx["params"]) {
  await connection();
  const user = await currentUser();
  const room = getRoom((await params).key);
  const role = user && room && !room.cancelled ? roleIn(user, room) : null;
  return role ? { user: user!, room: room!, tutor: role === "tutor" } : null;
}

export async function GET(req: Request, { params }: Ctx) {
  const e = await enter(params);
  const q = new URL(req.url).searchParams;
  const peer = q.get("peer") ?? "";
  if (!e || !PEER.test(peer)) return new Response(null, { status: 404 });
  const { key } = e.room;
  const after = Number(q.get("after")) || 0;
  seen(key, e.user.id, peer);
  await waitFor(`room:${key}`, () => lastEvent(key, e.user.id, e.tutor) > after || stateKey(stateOf(key)) !== q.get("v"), req.signal, 15_000);
  if (!req.signal.aborted) seen(key, e.user.id, peer);
  return Response.json(newsFor(key, e.user.id, e.tutor, after, peer), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request, { params }: Ctx) {
  const e = await enter(params);
  if (!e || !req.headers.get("content-type")?.includes("application/json")) return new Response(null, { status: 404 });
  const b = (await req.json().catch(() => ({}))) as Doing;
  if (b.do === "leave") {
    leave(e.room.key, e.user.id, String(b.peer));
    return Response.json({ ok: true });
  }
  return Response.json({ ok: act(e.room, e.user, e.tutor, b) });
}
