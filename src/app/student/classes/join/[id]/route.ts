import { NextResponse, type NextRequest } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { getDb } from "@/lib/db";

// "Join live class" goes through here: if the class is on now (from 15 minutes
// before until it ends), the learner is marked present, then sent to the meeting link.
// The tutor can still correct the register.

export async function GET(req: NextRequest, ctx: RouteContext<"/student/classes/join/[id]">) {
  const id = Number((await ctx.params).id);
  const user = await currentUser();
  if (!user || user.role !== "student" || missingConsents(user.id).length > 0) return NextResponse.redirect(new URL("/login", req.url));
  if (!Number.isInteger(id) || id <= 0) return new Response("Not found", { status: 404 });
  const d = getDb();
  const s = d
    .prepare(
      `SELECT s.id, s.starts_at, s.duration_minutes, s.cancelled, r.meeting_url FROM class_sessions s
       JOIN classrooms r ON r.id = s.classroom_id AND r.status = 'active'
       JOIN classroom_members m ON m.classroom_id = r.id AND m.user_id = ?
       JOIN enrolments e ON e.user_id = m.user_id AND e.course_id = r.course_id AND e.status = 'active'
       WHERE s.id = ?`,
    )
    .get(user.id, id) as { id: number; starts_at: string; duration_minutes: number; cancelled: number; meeting_url: string | null } | undefined;
  if (!s) return NextResponse.redirect(new URL("/student/classes", req.url));
  const start = Date.parse(s.starts_at);
  const now = Date.now();
  if (!s.cancelled && now >= start - 15 * 60_000 && now <= start + s.duration_minutes * 60_000) {
    const status = now > start + 10 * 60_000 ? "late" : "present";
    d.prepare("INSERT OR IGNORE INTO attendance (session_id, user_id, status, source) VALUES (?, ?, ?, 'joined')").run(s.id, user.id, status);
  }
  // The live classroom here, unless the tutor uses only an outside meeting link.
  const open = d.prepare("SELECT 1 FROM live_rooms WHERE key = ? AND open = 1").get(`s${s.id}`);
  return NextResponse.redirect(open || !s.meeting_url ? new URL(`/live/s${s.id}`, req.url) : s.meeting_url);
}
