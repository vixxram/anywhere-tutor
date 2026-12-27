import "server-only";
import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { DATA_DIR, getDb } from "./db";
import { canAccess, courseIdsFor } from "./scope";
import type { User } from "./auth";
import { WATCHED_AT, type VideoSource } from "@/content/videos";

export const VIDEO_DIR = path.join(DATA_DIR, "videos");
export const VIDEO_TYPES = ["video/mp4", "video/webm"];

export type Video = {
  id: number; course_id: number | null; topic_id: number | null; lesson_key: string | null; title: string; description: string; source: VideoSource; ref: string;
  mime: string | null; size_bytes: number | null; duration: number | null; quiz_id: number | null; status: "draft" | "published"; created_by: number | null; created_at: string;
};
export type VideoCard = Pick<Video, "id" | "title" | "description" | "source" | "duration"> & { percent: number; position: number; done: boolean; topic_title: string | null; course_title: string | null };

/** Room left for uploads. VIDEO_STORAGE_GB sets the total (5 GB if not set). */
export function videoRoom(): number {
  const used = (getDb().prepare("SELECT COALESCE(SUM(size_bytes), 0) AS n FROM videos WHERE source = 'file'").get() as { n: number }).n;
  return (Number(process.env.VIDEO_STORAGE_GB) || 5) * 1024 ** 3 - used;
}

/** The ready-made lesson behind a topic: "hs:<subject>:<grade>:<lesson>" (the topic's slug is hs-<course>-<lesson>). x: topics, xc: its course. */
const LESSON_KEY = "('hs:' || xc.subject || ':' || xc.grade || ':' || SUBSTR(x.slug, LENGTH('hs-' || x.course_id || '-') + 1))";
export function lessonKeyOf(topicId: number): string | null {
  return (getDb().prepare(`SELECT ${LESSON_KEY} AS k FROM topics x JOIN courses xc ON xc.id = x.course_id WHERE x.id = ? AND x.slug LIKE 'hs-%'`).get(topicId) as { k: string | null } | undefined)?.k ?? null;
}

export const getVideo = (id: number) => getDb().prepare("SELECT * FROM videos WHERE id = ?").get(id) as Video | undefined;

/** Staff: videos of their courses, and shared lesson videos for the owner. Learners: shared ones of a course or lesson they have. */
export function canWatch(user: Pick<User, "id" | "role">, v: Video): boolean {
  if (user.role === "owner") return true;
  if (user.role === "tutor") return v.course_id != null && canAccess(user, { courseId: v.course_id });
  if (user.role !== "student" || v.status !== "published") return false;
  if (v.course_id) return canAccess(user, { courseId: v.course_id });
  // ACCA lessons are open to every learner; a home school lesson to children who have it.
  if (v.lesson_key?.startsWith("acca:")) return true;
  const ids = courseIdsFor(user);
  return Boolean(v.lesson_key && ids.length && getDb().prepare(`SELECT 1 FROM topics x JOIN courses xc ON xc.id = x.course_id WHERE x.course_id IN (${ids.map(Number).join(",")}) AND x.slug LIKE 'hs-%' AND ${LESSON_KEY} = ?`).get(v.lesson_key));
}
export const canEditVideo = (user: Pick<User, "id" | "role">, v: Video) => user.role === "owner" || (user.role === "tutor" && v.course_id != null && canAccess(user, { courseId: v.course_id }));

const CARD = `v.id, v.title, v.description, v.source, v.duration, t.title AS topic_title, c.title AS course_title, COALESCE(w.percent, 0) AS percent, COALESCE(w.position, 0) AS position, w.done_at IS NOT NULL AS done
  FROM videos v LEFT JOIN topics t ON t.id = v.topic_id LEFT JOIN courses c ON c.id = v.course_id LEFT JOIN video_views w ON w.video_id = v.id AND w.user_id = ?`;
const cards = (rows: unknown[]) => (rows as (Omit<VideoCard, "done"> & { done: number })[]).map((r): VideoCard => ({ ...r, done: r.done === 1 }));

/** Videos shown inside one lesson. */
export async function lessonVideos(userId: number, o: { topicId?: number; key?: string | null }): Promise<VideoCard[]> {
  await connection();
  return cards(getDb().prepare(`SELECT ${CARD} WHERE v.status = 'published' AND (v.topic_id = ? OR (v.lesson_key IS NOT NULL AND v.lesson_key = ?)) ORDER BY v.id`).all(userId, o.topicId ?? -1, o.key ?? null));
}

export async function learnerVideos(user: Pick<User, "id" | "role">): Promise<VideoCard[]> {
  await connection();
  const ids = courseIdsFor(user).map(Number).join(",") || "0";
  return cards(getDb().prepare(
    `SELECT ${CARD} WHERE v.status = 'published' AND (v.course_id IN (${ids}) OR (v.lesson_key LIKE 'hs:%' AND v.lesson_key IN (SELECT ${LESSON_KEY} FROM topics x JOIN courses xc ON xc.id = x.course_id WHERE x.course_id IN (${ids}) AND x.slug LIKE 'hs-%')))
     ORDER BY w.done_at IS NOT NULL, v.id DESC`,
  ).all(user.id));
}

export async function tutorVideos(courseId: number | null) {
  await connection();
  return getDb().prepare(
    `SELECT v.*, t.title AS topic_title, (SELECT COUNT(*) FROM video_views w WHERE w.video_id = v.id) AS started, (SELECT COUNT(*) FROM video_views w WHERE w.video_id = v.id AND w.done_at IS NOT NULL) AS finished
     FROM videos v LEFT JOIN topics t ON t.id = v.topic_id WHERE ${courseId ? "v.course_id = ?" : "v.course_id IS NULL AND ? IS NULL"} ORDER BY v.id DESC`,
  ).all(courseId) as (Video & { topic_title: string | null; started: number; finished: number })[];
}

export const viewOf = (userId: number, id: number) =>
  (getDb().prepare("SELECT position, percent, done_at FROM video_views WHERE video_id = ? AND user_id = ?").get(id, userId) as { position: number; percent: number; done_at: string | null } | undefined) ?? { position: 0, percent: 0, done_at: null };

export function saveView(userId: number, id: number, position: number, percent: number): boolean {
  const done = percent >= WATCHED_AT;
  getDb().prepare(
    `INSERT INTO video_views (video_id, user_id, position, percent, done_at) VALUES (?, ?, ?, ?, ${done ? "datetime('now')" : "NULL"})
     ON CONFLICT (video_id, user_id) DO UPDATE SET position = excluded.position, percent = MAX(percent, excluded.percent), done_at = COALESCE(done_at, excluded.done_at), updated_at = datetime('now')`,
  ).run(id, userId, Math.round(position), Math.round(percent));
  return done;
}

/** Every learner of the course, with how much they watched. Shared lessons list only those who started. */
export function watchers(v: Video) {
  const d = getDb();
  return (v.course_id
    ? d.prepare(`SELECT u.id, u.name, COALESCE(w.percent, 0) AS percent, w.done_at FROM enrolments e JOIN users u ON u.id = e.user_id LEFT JOIN video_views w ON w.user_id = u.id AND w.video_id = ? WHERE e.course_id = ? AND e.status = 'active' ORDER BY percent DESC, u.name`).all(v.id, v.course_id)
    : d.prepare("SELECT u.id, u.name, w.percent, w.done_at FROM video_views w JOIN users u ON u.id = w.user_id WHERE w.video_id = ? ORDER BY w.percent DESC LIMIT 200").all(v.id)) as { id: number; name: string; percent: number; done_at: string | null }[];
}

export function deleteVideo(v: Video) {
  getDb().prepare("DELETE FROM videos WHERE id = ?").run(v.id);
  if (v.source === "file") fs.rmSync(v.ref, { force: true });
}
