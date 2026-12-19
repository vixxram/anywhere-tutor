import { connection } from "next/server";
import { getDb } from "@/lib/db";
import { currentUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { addLessonTime, HEARTBEAT_SECONDS } from "@/lib/homeschool";

// Lesson heartbeat: while a learner has a lesson open, visible and in use, the page
// sends a beat every 30 seconds. This is the "time spent" in the parent's progress view.
export async function POST(req: Request) {
  await connection();
  const user = await currentUser();
  if (!user || user.role !== "student") return new Response(null, { status: 204 });
  let body: { topicId?: unknown; seconds?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  const topicId = Number(body.topicId);
  const seconds = Number(body.seconds);
  if (!Number.isInteger(topicId) || !Number.isFinite(seconds) || seconds <= 0 || seconds > HEARTBEAT_SECONDS) return new Response(null, { status: 400 });
  if (!canAccess(user, { topicId })) return new Response(null, { status: 404 });
  const t = getDb().prepare("SELECT course_id, title, status FROM topics WHERE id = ?").get(topicId) as { course_id: number; title: string; status: string } | undefined;
  if (!t || t.status !== "published") return new Response(null, { status: 404 });
  addLessonTime(user.id, topicId, t.course_id, t.title, seconds);
  return new Response(null, { status: 204 });
}
