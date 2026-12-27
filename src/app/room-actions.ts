"use server";
import { redirect } from "next/navigation";
import { requireUser, type User } from "@/lib/auth";
import { aiConfigured } from "@/lib/ai";
import { draftRecap } from "@/lib/ai-recap";
import { takeUpload } from "@/lib/chunks";
import { getLibrary } from "@/lib/data";
import { getDb } from "@/lib/db";
import { errorText, intField, optionalInt, rangeField } from "@/lib/form";
import { notify } from "@/lib/notify";
import { classWords, closeRoom, getRoom, liveRow, roleIn, type Room } from "@/lib/rooms";
import { assertAccess } from "@/lib/scope";
import { formatWhen } from "@/lib/time";
import { saveMaterialFile } from "@/lib/uploads";
import { VIDEO_DIR, VIDEO_TYPES } from "@/lib/videos";
import { ROOM_TEXT } from "@/content/room";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import type { ActionState } from "@/components/action-form";

function myRoom(user: User, key: string): Room {
  const r = getRoom(key);
  if (!r || roleIn(user, r) !== "tutor") throw new Error("Not found");
  return r;
}
function topicOf(r: Room, id: number | null): number | null {
  return id && r.courseId && getDb().prepare("SELECT 1 FROM topics WHERE id = ? AND course_id = ?").get(id, r.courseId) ? id : null;
}
const jpegs = async (fd: FormData) => {
  const out = [];
  for (const f of fd.getAll("page").slice(0, 8)) {
    if (!(f instanceof File) || f.size > 3 * 1024 * 1024) continue;
    const b = Buffer.from(await f.arrayBuffer());
    if (b[0] === 0xff && b[1] === 0xd8) out.push({ mediaType: "image/jpeg", data: b.toString("base64"), name: "board" });
  }
  return out;
};

/** Ends the class: keeps the board for the learners and writes a draft of the notes, if the tutor wants them. */
export async function endClass(fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let next: string;
  try {
    const r = myRoom(user, String(fd.get("key")));
    const d = getDb();
    const topicId = topicOf(r, optionalInt(fd, "topic_id"));
    const when = formatWhen(r.startsAt);
    const pdf = fd.get("pdf");
    if (pdf instanceof File && pdf.size && r.courseId && r.classroomId) {
      const f = await saveMaterialFile(pdf);
      const m = d.prepare("INSERT INTO materials (course_id, classroom_id, topic_id, title, description, filename, stored_path, mime, size_bytes, access, status, created_by) VALUES (?, ?, ?, ?, '', ?, ?, ?, ?, 'download', 'published', ?)")
        .run(r.courseId, r.classroomId, topicId, ROOM_TEXT.boardTitle(when), "class-board.pdf", f.stored, f.mime, f.size, user.id);
      const who = d.prepare("SELECT user_id AS id FROM classroom_members WHERE classroom_id = ?").all(r.classroomId) as { id: number }[];
      notify(who.map((x) => x.id), { kind: "material", title: ROOM_TEXT.boardTitle(when), body: ROOM_TEXT.boardSaved, url: "/student/materials", key: `material:${Number(m.lastInsertRowid)}` });
    }
    // The class ends even if the draft cannot be written.
    closeRoom(r.key);
    if (fd.get("draft") && topicId && aiConfigured()) {
      try {
        const recap = await draftRecap(await getLibrary(topicId), r.title, classWords(r), await jpegs(fd));
        d.prepare("UPDATE live_rooms SET notes = ?, topic_id = ? WHERE key = ?").run(recap, topicId, r.key);
      } catch (e) {
        console.error("Class notes draft failed", e);
      }
    }
    next = r.sessionId ? `/tutor/sessions/${r.sessionId}?ended=1` : `/tutor/bookings/${r.bookingId}`;
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(next);
}

/** The recording of the board and the tutor's voice becomes a draft video of the course. */
export async function saveClassRecording(fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const r = myRoom(user, String(fd.get("key")));
    if (!r.courseId) throw new Error("This lesson has no course to save the video in");
    const f = takeUpload(user.id, String(fd.get("upload")), "video", VIDEO_DIR, VIDEO_TYPES);
    getDb().prepare("INSERT INTO videos (course_id, topic_id, title, description, source, ref, mime, size_bytes, duration, status, created_by) VALUES (?, ?, ?, '', 'file', ?, ?, ?, ?, 'draft', ?)")
      .run(r.courseId, liveRow(r.key)?.topic_id ?? null, `${r.title}, ${formatWhen(r.startsAt)}`.slice(0, 200), f.stored, f.mime, f.size, rangeField(fd, "duration", 0, 86400, 0) || null, user.id);
    return { ok: ROOM_TEXT.recordSaved };
  } catch (e) {
    return { error: errorText(e) };
  }
}

/** A class right now, without planning it first. */
export async function startClassNow(fd: FormData) {
  const user = await requireUser("tutor");
  const classroomId = intField(fd, "classroom_id");
  assertAccess(user, { classroomId });
  const r = getDb().prepare("INSERT INTO class_sessions (classroom_id, starts_at, duration_minutes, title) VALUES (?, ?, 60, '')").run(classroomId, new Date().toISOString());
  redirect(`/live/s${Number(r.lastInsertRowid)}`);
}

/** The tutor's checked notes of a booked lesson, for the learner. */
export async function saveLessonNotes(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const r = myRoom(user, `b${intField(fd, "booking_id")}`);
    const recap = String(fd.get("recap") ?? "").trim();
    if (recap.length > 20000) throw new Error("The notes are too long");
    const before = getDb().prepare("SELECT recap FROM bookings WHERE id = ?").get(r.bookingId) as { recap: string | null };
    getDb().prepare("UPDATE bookings SET recap = ? WHERE id = ?").run(recap || null, r.bookingId);
    if (recap && !before.recap && r.learnerId) notify([r.learnerId], { kind: "class", ...FEATURE_MESSAGES.lessonNotes(formatWhen(r.startsAt)), url: "/student/book", key: `lessonnotes:${r.bookingId}` });
    return { ok: "Saved and shared." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
