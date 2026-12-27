import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { addPiece, PIECE, uploadOf } from "@/lib/chunks";

type Ctx = { params: Promise<{ id: string }> };

/** How much has arrived, to carry on after a lost connection. */
export async function GET(_: Request, { params }: Ctx) {
  await connection();
  const user = await currentUser();
  const u = user && uploadOf(user.id, (await params).id);
  return u ? Response.json({ received: u.received, size: u.size }) : new Response(null, { status: 404 });
}

export async function PUT(req: Request, { params }: Ctx) {
  await connection();
  const user = await currentUser();
  const u = user && uploadOf(user.id, (await params).id);
  if (!u) return new Response(null, { status: 404 });
  if (Number(req.headers.get("content-length")) > PIECE) return new Response(null, { status: 413 });
  const at = Number(new URL(req.url).searchParams.get("at"));
  return Response.json({ received: addPiece(u, at, Buffer.from(await req.arrayBuffer())) });
}
