import "server-only";
import { randomBytes } from "node:crypto";
import { getDb } from "./db";
import { courseIdsFor } from "./scope";
import { idList } from "./data";
import { BRAND } from "@/content/brand";

// Classes in the learner's (or tutor's) own calendar app. The calendar subscribes to a
// secret address, so it updates itself when classes are added, moved or cancelled.
// Anyone with the address can see class times and the live class link, so it can be reset.

/** The user's calendar secret, created on first use. */
export function calendarToken(userId: number, renew = false): string {
  const d = getDb();
  const row = d.prepare("SELECT calendar_token FROM users WHERE id = ?").get(userId) as { calendar_token: string | null };
  if (row.calendar_token && !renew) return row.calendar_token;
  const token = randomBytes(24).toString("base64url");
  d.prepare("UPDATE users SET calendar_token = ? WHERE id = ?").run(token, userId);
  return token;
}

type Row = { id: number; starts_at: string; duration_minutes: number; title: string; cancelled: number; classroom_name: string; course_title: string; meeting_url: string | null };

function sessionsFor(user: { id: number; role: "student" | "tutor" | "owner" }): Row[] {
  const d = getDb();
  const base = `SELECT s.id, s.starts_at, s.duration_minutes, s.title, s.cancelled, r.name AS classroom_name, c.title AS course_title, r.meeting_url
    FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id AND r.status = 'active' JOIN courses c ON c.id = r.course_id`;
  const window = "s.starts_at >= datetime('now', '-60 days') AND s.starts_at <= datetime('now', '+365 days')";
  if (user.role === "student") {
    return d
      .prepare(
        `${base} JOIN classroom_members m ON m.classroom_id = r.id AND m.user_id = ?
         JOIN enrolments e ON e.user_id = m.user_id AND e.course_id = r.course_id AND e.status = 'active'
         WHERE ${window} ORDER BY s.starts_at`,
      )
      .all(user.id) as Row[];
  }
  return d.prepare(`${base} WHERE r.course_id IN ${idList(courseIdsFor(user))} AND ${window} ORDER BY s.starts_at`).all() as Row[];
}

const stamp = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
/** Escape text for iCalendar and fold lines at 75 characters. */
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (m) => `\\${m}`);
function fold(line: string): string {
  const out: string[] = [];
  for (let i = 0; i < line.length; i += 73) out.push((i ? " " : "") + line.slice(i, i + 73));
  return out.join("\r\n");
}

/** The calendar file for the user with this token, or null if the token is unknown. */
export function calendarFeed(token: string, appUrl: string): string | null {
  const user = getDb().prepare("SELECT id, role FROM users WHERE calendar_token = ?").get(token) as { id: number; role: "student" | "tutor" | "owner" } | undefined;
  if (!user) return null;
  const now = stamp(new Date().toISOString());
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${BRAND.name}//Classes//EN`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${BRAND.name} classes`, "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H"];
  for (const s of sessionsFor(user)) {
    const start = new Date(s.starts_at);
    const end = new Date(start.getTime() + s.duration_minutes * 60_000);
    const join = user.role === "student" ? `${appUrl}/student/classes` : `${appUrl}/tutor`;
    const desc = [s.course_title, s.title, s.meeting_url ? `Join: ${join}` : ""].filter(Boolean).join("\n");
    lines.push(
      "BEGIN:VEVENT",
      `UID:class-${s.id}@${BRAND.domain}`,
      `DTSTAMP:${now}`,
      `DTSTART:${stamp(start.toISOString())}`,
      `DTEND:${stamp(end.toISOString())}`,
      fold(`SUMMARY:${esc(`${s.cancelled ? "Cancelled: " : ""}${s.classroom_name}${s.title ? ` · ${s.title}` : ""}`)}`),
      fold(`DESCRIPTION:${esc(desc)}`),
      `URL:${join}`,
      `STATUS:${s.cancelled ? "CANCELLED" : "CONFIRMED"}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Class soon", "TRIGGER:-PT30M", "END:VALARM",
      "END:VEVENT",
    );
  }
  const col = user.role === "student" ? "student_id" : "tutor_id";
  const lessons = getDb().prepare(
    `SELECT b.id, b.starts_at, b.minutes, b.status, t.name AS tutor, COALESCE(u.name, b.guest_name, '') AS learner FROM bookings b JOIN users t ON t.id = b.tutor_id LEFT JOIN users u ON u.id = b.student_id
     WHERE b.${col} = ? AND b.status IN ('confirmed','done','missed','cancelled') AND b.starts_at >= ?`,
  ).all(user.id, new Date(Date.now() - 60 * 864e5).toISOString()) as { id: number; starts_at: string; minutes: number; status: string; tutor: string; learner: string }[];
  for (const b of lessons) {
    const off = b.status === "cancelled";
    lines.push(
      "BEGIN:VEVENT", `UID:lesson-${b.id}@${BRAND.domain}`, `DTSTAMP:${now}`, `DTSTART:${stamp(b.starts_at)}`, `DTEND:${stamp(new Date(Date.parse(b.starts_at) + b.minutes * 60_000).toISOString())}`,
      fold(`SUMMARY:${esc(`${off ? "Cancelled: " : ""}Lesson · ${user.role === "student" ? b.tutor : b.learner}`)}`),
      `URL:${appUrl}/live/b${b.id}`, `STATUS:${off ? "CANCELLED" : "CONFIRMED"}`, "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Lesson soon", "TRIGGER:-PT30M", "END:VALARM", "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
