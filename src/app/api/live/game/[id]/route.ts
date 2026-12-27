import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { waitFor } from "@/lib/live";
import { answer, channel, closeQuestion, endGame, getGame, isHost, nextQuestion, removePlayer, swapName, tick, versionFor, viewFor } from "@/lib/games";

// The live game: GET waits for news, POST plays or leads.

type Ctx = { params: Promise<{ id: string }> };
const none = () => new Response(null, { status: 404 });

export async function GET(req: Request, { params }: Ctx) {
  await connection();
  const user = await currentUser();
  const id = Number((await params).id);
  const g = Number.isInteger(id) ? getGame(id) : undefined;
  if (!user || !g || !viewFor(user, id)) return none();
  const seen = new URL(req.url).searchParams.get("v");
  const host = isHost(user, g);
  // Not a game of theirs to lead, but the game may close by the clock while they wait.
  await waitFor(channel(id), () => { const now = tick(id); return !now || versionFor(now, host) !== seen; }, req.signal);
  return Response.json(viewFor(user, id), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request, { params }: Ctx) {
  await connection();
  const user = await currentUser();
  const id = Number((await params).id);
  const g = Number.isInteger(id) ? getGame(id) : undefined;
  if (!user || !g || !req.headers.get("content-type")?.includes("application/json")) return none();
  const body = (await req.json().catch(() => ({}))) as { do?: string; index?: number; choice?: number; player?: number };
  if (isHost(user, g)) {
    if (body.do === "next") nextQuestion(id, Number(body.index));
    else if (body.do === "close") closeQuestion(id);
    else if (body.do === "end") { if (g.status !== "done") endGame(id); }
    else if (body.do === "remove") removePlayer(id, Number(body.player));
  } else if (body.do === "answer") {
    if (!answer(user.id, id, Number(body.index), Number(body.choice))) return Response.json(viewFor(user, id), { status: 409 });
  } else if (body.do === "swap") swapName(user.id, id);
  const v = viewFor(user, id);
  return v ? Response.json(v, { headers: { "Cache-Control": "no-store" } }) : none();
}
