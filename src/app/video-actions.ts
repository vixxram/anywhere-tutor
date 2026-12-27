"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser, type User } from "@/lib/auth";
import { takeUpload } from "@/lib/chunks";
import { getDb } from "@/lib/db";
import { choice, errorText, intField, optionalInt, optionalText, rangeField, textField } from "@/lib/form";
import { readyMadeLessons } from "@/lib/lesson-list";
import { learnersOf, notify } from "@/lib/notify";
import { assertAccess } from "@/lib/scope";
import { canEditVideo, deleteVideo, getVideo, VIDEO_DIR, VIDEO_TYPES, videoRoom } from "@/lib/videos";
import { parseVideoLink, VIDEO_TEXT } from "@/content/videos";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import type { ActionState } from "@/components/action-form";

function tell(id: number) {
  const v = getVideo(id);
  if (v?.course_id && v.status === "published") notify(learnersOf(v.course_id), { kind: "video", ...FEATURE_MESSAGES.newVideo(v.title), url: `/student/videos/${id}`, key: `video:${id}` });
}

function linked(courseId: number | null, topicId: number | null, quizId: number | null) {
  const d = getDb();
  if (topicId && !d.prepare("SELECT 1 FROM topics WHERE id = ? AND course_id = ?").get(topicId, courseId)) throw new Error("Choose a lesson of this course");
  if (quizId && !d.prepare("SELECT 1 FROM quizzes WHERE id = ? AND course_id = ?").get(quizId, courseId)) throw new Error("Choose a quiz of this course");
}

export async function addVideo(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let id: number;
  try {
    const key = String(fd.get("lesson_key") ?? "");
    const courseId = key ? null : intField(fd, "course_id");
    if (courseId) assertAccess(user, { courseId });
    // Only the owner adds to the lessons everyone shares.
    else if (user.role !== "owner" || !readyMadeLessons().some((g) => g.items.some((l) => l.key === key))) throw new Error("Choose a lesson");
    const topicId = courseId ? optionalInt(fd, "topic_id") : null;
    const quizId = courseId ? optionalInt(fd, "quiz_id") : null;
    linked(courseId, topicId, quizId);
    const title = textField(fd, "title", 200, "Title");
    const upload = String(fd.get("upload") ?? "");
    const link = upload ? null : parseVideoLink(textField(fd, "link", 500, "Link"));
    if (!upload && !link) throw new Error(VIDEO_TEXT.badLink);
    const file = upload ? takeUpload(user.id, upload, "video", VIDEO_DIR, VIDEO_TYPES) : null;
    const r = getDb().prepare(
      "INSERT INTO videos (course_id, topic_id, lesson_key, title, description, source, ref, mime, size_bytes, duration, quiz_id, status, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
    ).run(courseId, topicId, key || null, title, optionalText(fd, "description", 2000), link?.source ?? "file", link?.ref ?? file!.stored, file?.mime ?? null, file?.size ?? null,
      rangeField(fd, "duration", 0, 86400, 0) || null, quizId, fd.get("publish") ? "published" : "draft", user.id);
    id = Number(r.lastInsertRowid);
    tell(id);
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(`/tutor/videos/${id}`);
}

/** Asked before a large upload starts, so nobody waits for a file that cannot be kept. */
export async function videoFits(bytes: number): Promise<boolean> {
  await requireUser("tutor");
  return Number.isFinite(bytes) && bytes <= videoRoom();
}

function mine(user: User, fd: FormData) {
  const v = getVideo(intField(fd, "video_id"));
  if (!v || !canEditVideo(user, v)) throw new Error("Not found");
  return v;
}

export async function saveVideo(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const v = mine(user, fd);
    const topicId = v.course_id ? optionalInt(fd, "topic_id") : null;
    const quizId = v.course_id ? optionalInt(fd, "quiz_id") : null;
    linked(v.course_id, topicId, quizId);
    getDb().prepare("UPDATE videos SET title = ?, description = ?, topic_id = ?, quiz_id = ? WHERE id = ?").run(textField(fd, "title", 200, "Title"), optionalText(fd, "description", 2000), topicId, quizId, v.id);
    revalidatePath(`/tutor/videos/${v.id}`);
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function setVideoStatus(fd: FormData) {
  const user = await requireUser("tutor");
  const v = mine(user, fd);
  getDb().prepare("UPDATE videos SET status = ? WHERE id = ?").run(choice(fd, "status", ["draft", "published"] as const), v.id);
  tell(v.id);
  revalidatePath(`/tutor/videos/${v.id}`);
}

export async function removeVideo(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let back = "/tutor/videos";
  try {
    const v = mine(user, fd);
    if (v.course_id) back += `?course=${v.course_id}`;
    deleteVideo(v);
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(back);
}
