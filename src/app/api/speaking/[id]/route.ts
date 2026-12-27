import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { serveFile } from "@/lib/serve-file";
import { getAttempt } from "@/lib/speaking";

/** A learner's recording, for the learner and their tutor only. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connection();
  const user = await currentUser();
  const a = user && getAttempt(user, Number((await params).id));
  if (!a || !a.stored_path) return new Response("Not found", { status: 404 });
  return serveFile(req, a.stored_path, a.mime, "recording");
}
