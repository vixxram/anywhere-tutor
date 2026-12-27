import { connection } from "next/server";
import { currentUser } from "@/lib/auth";
import { PIECE, startUpload } from "@/lib/chunks";
import { MAX_VIDEO_MB } from "@/content/videos";

// Starts an upload in pieces. Who may send what, and how large.
const RULES: Record<string, { roles: string[]; mb: number }> = {
  video: { roles: ["tutor", "owner"], mb: MAX_VIDEO_MB },
  speech: { roles: ["student", "tutor", "owner"], mb: 25 },
};

export async function POST(req: Request) {
  await connection();
  const user = await currentUser();
  if (!user || !req.headers.get("content-type")?.includes("application/json")) return new Response(null, { status: 404 });
  const { purpose, size } = (await req.json().catch(() => ({}))) as { purpose?: string; size?: number };
  const rule = RULES[String(purpose)];
  if (!rule?.roles.includes(user.role) || !Number.isInteger(size) || size! <= 0) return Response.json({ error: "Not allowed" }, { status: 400 });
  if (size! > rule.mb * 1024 * 1024) return Response.json({ error: `The file is larger than ${rule.mb} MB.` }, { status: 400 });
  try {
    return Response.json({ id: startUpload(user.id, purpose!, size!), piece: PIECE });
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 429 });
  }
}
