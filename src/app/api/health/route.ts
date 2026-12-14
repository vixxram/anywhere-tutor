import { connection } from "next/server";
import { getDb } from "@/lib/db";
import { aiConfigured } from "@/lib/ai";
import { lastBackupAt } from "@/lib/backup";

// For uptime monitors: 200 when the app and database answer, 503 otherwise.
// Shows no user data.
export async function GET() {
  await connection();
  try {
    getDb().prepare("SELECT 1").get();
    return Response.json({
      ok: true,
      ai: aiConfigured() ? "live" : "demo",
      lastBackup: lastBackupAt()?.toISOString() ?? null,
    });
  } catch {
    return Response.json({ ok: false }, { status: 503 });
  }
}
