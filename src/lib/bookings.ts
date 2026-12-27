import "server-only";
import { randomBytes } from "node:crypto";
import { connection } from "next/server";
import { getDb } from "./db";
import { addDays } from "./learning";
import { notify } from "./notify";
import { getSetting } from "./settings";
import { formatWhen, localToday, localToUtc } from "./time";
import { BOOK_TEXT, TRIAL_TEXT } from "@/content/booking";
import { FEATURE_MESSAGES } from "@/content/feature-messages";

export type BookingSettings = {
  tutor_id: number; enabled: number; slug: string | null; public_on: number; headline: string; minutes: number; gap_minutes: number;
  notice_hours: number; cancel_hours: number; weeks_ahead: number; need_credit: number;
};
export type Booking = {
  id: number; tutor_id: number; student_id: number | null; course_id: number | null; kind: "lesson" | "makeup" | "trial"; status: string; starts_at: string; minutes: number;
  note: string; guest_name: string | null; guest_email: string | null; guest_phone: string | null; used_credit: number; recap: string | null; token: string | null; place: string;
  tutor: string; learner: string | null;
};
const NONE: Omit<BookingSettings, "tutor_id"> = { enabled: 0, slug: null, public_on: 0, headline: "", minutes: 60, gap_minutes: 0, notice_hours: 12, cancel_hours: 24, weeks_ahead: 4, need_credit: 0 };
const BOOKING = "SELECT b.*, t.name AS tutor, u.name AS learner FROM bookings b JOIN users t ON t.id = b.tutor_id LEFT JOIN users u ON u.id = b.student_id";
const plain = <T>(rows: unknown[]) => rows.map((r) => ({ ...(r as T) }));

/** Public trial pages are open only when the owner allows them. */
export const trialsAllowed = () => getSetting("trial_pages") === "1";

export function bookingSettings(tutorId: number): BookingSettings {
  const row = getDb().prepare("SELECT * FROM booking_settings WHERE tutor_id = ?").get(tutorId) as BookingSettings | undefined;
  return row ? { ...row } : { tutor_id: tutorId, ...NONE };
}
export const availabilityOf = (tutorId: number) => plain<{ id: number; weekday: number; start_min: number; end_min: number }>(getDb().prepare("SELECT id, weekday, start_min, end_min FROM availability WHERE tutor_id = ? ORDER BY weekday, start_min").all(tutorId));
export const daysOffOf = (tutorId: number) => (getDb().prepare("SELECT day FROM days_off WHERE tutor_id = ? AND day >= ? ORDER BY day").all(tutorId, localToday()) as { day: string }[]).map((r) => r.day);

/** The courses a tutor teaches: theirs, and those with no tutor set (the same rule as `courseIdsFor`). */
const TEACHES = "(c.tutor_id = :t OR (c.tutor_id IS NULL AND c.family_id IS NULL))";

/** The tutors a learner may book, with their rules. */
export async function tutorsFor(studentId: number) {
  await connection();
  return plain<BookingSettings & { name: string; course_id: number }>(getDb().prepare(
    `SELECT s.*, t.name, MIN(c.id) AS course_id FROM booking_settings s JOIN users t ON t.id = s.tutor_id AND t.role IN ('tutor','owner')
     JOIN courses c ON c.status = 'active' AND ${TEACHES.replaceAll(":t", "t.id")} JOIN enrolments e ON e.course_id = c.id AND e.user_id = ? AND e.status = 'active'
     WHERE s.enabled = 1 GROUP BY t.id ORDER BY t.name`,
  ).all(studentId));
}

/** The active learners of a tutor's own courses. */
export async function learnersOfTutor(tutorId: number) {
  await connection();
  return plain<{ id: number; name: string; course_id: number }>(getDb().prepare(
    `SELECT u.id, u.name, MIN(c.id) AS course_id FROM users u JOIN enrolments e ON e.user_id = u.id AND e.status = 'active' JOIN courses c ON c.id = e.course_id
     WHERE u.role = 'student' AND ${TEACHES} GROUP BY u.id ORDER BY u.name`,
  ).all({ t: tutorId }));
}

export const creditsOf = (studentId: number, tutorId: number) => (getDb().prepare("SELECT COALESCE(SUM(change), 0) AS n FROM lesson_credits WHERE student_id = ? AND tutor_id = ?").get(studentId, tutorId) as { n: number }).n;
export function addCredit(c: { tutorId: number; studentId: number; change: number; reason: string; key?: string; by: number }): boolean {
  const r = getDb().prepare("INSERT OR IGNORE INTO lesson_credits (tutor_id, student_id, change, reason, key, created_by) VALUES (?, ?, ?, ?, ?, ?)").run(c.tutorId, c.studentId, c.change, c.reason, c.key ?? null, c.by);
  return r.changes > 0;
}

type Busy = { from: number; to: number };
/** Everything that takes the tutor's time from `from` on: classes and lessons. */
function busyOf(tutorId: number, from: number): Busy[] {
  const since = new Date(from - 864e5).toISOString();
  const rows = getDb().prepare(
    `SELECT s.starts_at AS at, s.duration_minutes AS m FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id AND r.status = 'active' JOIN courses c ON c.id = r.course_id
     WHERE s.cancelled = 0 AND s.starts_at > :since AND ${TEACHES}
     UNION ALL SELECT starts_at, minutes FROM bookings WHERE tutor_id = :t AND status IN ('requested','confirmed') AND starts_at > :since`,
  ).all({ t: tutorId, since }) as { at: string; m: number }[];
  return rows.map((r) => ({ from: Date.parse(r.at), to: Date.parse(r.at) + r.m * 60_000 }));
}
const clash = (busy: Busy[], from: number, to: number, gap = 0) => busy.some((b) => from < b.to + gap && to + gap > b.from);

export type SlotDay = { day: string; times: { at: string; label: string }[] };
/** The free start times, day by day. */
export function freeSlots(tutorId: number): SlotDay[] {
  const s = bookingSettings(tutorId);
  const hours = availabilityOf(tutorId);
  const off = new Set(daysOffOf(tutorId));
  const now = Date.now(), first = now + s.notice_hours * 3600_000, gap = s.gap_minutes * 60_000;
  const busy = busyOf(tutorId, now);
  const out: SlotDay[] = [];
  for (let i = 0, day = localToday(); i <= s.weeks_ahead * 7; i++, day = addDays(day, 1)) {
    if (off.has(day)) continue;
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay() || 7;
    const times = new Map<string, string>();
    for (const h of hours.filter((x) => x.weekday === weekday)) {
      for (let m = h.start_min; m + s.minutes <= h.end_min; m += s.minutes + s.gap_minutes) {
        const label = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
        const at = localToUtc(`${day}T${label}`)!.getTime();
        if (at >= first && !clash(busy, at, at + s.minutes * 60_000, gap)) times.set(label, new Date(at).toISOString());
      }
    }
    if (times.size) out.push({ day, times: [...times].sort(([a], [b]) => a.localeCompare(b)).map(([label, at]) => ({ at, label })) });
  }
  return out;
}

function inOneGo<T>(fn: () => T): T {
  const d = getDb();
  d.exec("BEGIN IMMEDIATE");
  try { const r = fn(); d.exec("COMMIT"); return r; } catch (e) { d.exec("ROLLBACK"); throw e; }
}
const learnerBusy = (studentId: number, from: number, to: number) => clash(
  (getDb().prepare(
    `SELECT starts_at AS at, minutes AS m FROM bookings WHERE student_id = :u AND status IN ('requested','confirmed') AND starts_at > :since
     UNION ALL SELECT s.starts_at, s.duration_minutes FROM class_sessions s JOIN classroom_members m ON m.classroom_id = s.classroom_id AND m.user_id = :u WHERE s.cancelled = 0 AND s.starts_at > :since`,
  ).all({ u: studentId, since: new Date(from - 864e5).toISOString() }) as { at: string; m: number }[]).map((r) => ({ from: Date.parse(r.at), to: Date.parse(r.at) + r.m * 60_000 })), from, to);

/** A learner (or their parent) takes a free time. A lesson credit is used when there is one. */
export function book(o: { tutorId: number; studentId: number; courseId: number; at: string; note: string; by: number }): number {
  const s = bookingSettings(o.tutorId);
  const id = inOneGo(() => {
    const slot = freeSlots(o.tutorId).some((d) => d.times.some((t) => t.at === o.at));
    if (!s.enabled || !slot) throw new Error(BOOK_TEXT.taken);
    if (learnerBusy(o.studentId, Date.parse(o.at), Date.parse(o.at) + s.minutes * 60_000)) throw new Error(BOOK_TEXT.otherAt);
    const coming = (getDb().prepare("SELECT COUNT(*) AS n FROM bookings WHERE student_id = ? AND tutor_id = ? AND status = 'confirmed' AND starts_at > ?").get(o.studentId, o.tutorId, new Date().toISOString()) as { n: number }).n;
    if (coming >= 12) throw new Error(BOOK_TEXT.tooMany);
    const credit = creditsOf(o.studentId, o.tutorId) > 0;
    if (s.need_credit && !credit) throw new Error(BOOK_TEXT.needCredit);
    const r = getDb().prepare("INSERT INTO bookings (tutor_id, student_id, booked_by, course_id, kind, starts_at, minutes, note, used_credit) VALUES (?, ?, ?, ?, 'lesson', ?, ?, ?, ?)").run(o.tutorId, o.studentId, o.by, o.courseId, o.at, s.minutes, o.note, credit ? 1 : 0);
    const n = Number(r.lastInsertRowid);
    if (credit) addCredit({ tutorId: o.tutorId, studentId: o.studentId, change: -1, reason: formatWhen(o.at), key: `use:${n}`, by: o.by });
    return n;
  });
  const b = bookingById(id)!;
  notify([o.tutorId], { kind: "class", ...FEATURE_MESSAGES.bookingMade(b.learner ?? "", formatWhen(b.starts_at)), url: "/tutor/bookings", key: `booking:${id}` });
  return id;
}

/** The tutor puts lessons in directly, at any time that is not already taken. Returns the number added. */
export function addLessons(o: { tutorId: number; studentId: number; courseId: number; at: Date; minutes: number; weeks: number; useCredit: boolean; note: string; by: number }): number {
  const added = inOneGo(() => {
    const busy = busyOf(o.tutorId, o.at.getTime());
    let n = 0;
    const seen: string[] = [];
    for (let i = 0; i < o.weeks; i++) {
      const from = o.at.getTime() + i * 7 * 864e5;
      if (clash(busy, from, from + o.minutes * 60_000)) { seen.push(formatWhen(new Date(from).toISOString())); continue; }
      const credit = o.useCredit && creditsOf(o.studentId, o.tutorId) > 0;
      const r = getDb().prepare("INSERT INTO bookings (tutor_id, student_id, booked_by, course_id, starts_at, minutes, note, used_credit) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .run(o.tutorId, o.studentId, o.by, o.courseId, new Date(from).toISOString(), o.minutes, o.note, credit ? 1 : 0);
      if (credit) addCredit({ tutorId: o.tutorId, studentId: o.studentId, change: -1, reason: formatWhen(new Date(from).toISOString()), key: `use:${Number(r.lastInsertRowid)}`, by: o.by });
      n++;
    }
    if (!n) throw new Error(`You already have a class or lesson at that time: ${seen[0]}`);
    return n;
  });
  notify([o.studentId], { kind: "class", ...FEATURE_MESSAGES.bookingConfirmed(formatWhen(o.at.toISOString())), url: "/student/book" });
  return added;
}

export const bookingById = (id: number) => { const r = getDb().prepare(`${BOOKING} WHERE b.id = ?`).get(id) as Booking | undefined; return r ? { ...r } : null; };
export const bookingByToken = (token: string) => { const r = getDb().prepare(`${BOOKING} WHERE b.token = ?`).get(token) as Booking | undefined; return r ? { ...r } : null; };

export async function bookingsOf(who: { tutorId: number } | { studentId: number }): Promise<Booking[]> {
  await connection();
  const [col, id] = "tutorId" in who ? ["tutor_id", who.tutorId] : ["student_id", who.studentId];
  return plain<Booking>(getDb().prepare(`${BOOKING} WHERE b.${col} = ? AND b.starts_at > ? ORDER BY b.starts_at`).all(id, new Date(Date.now() - 120 * 864e5).toISOString()));
}
export const isComing = (b: Booking) => ["requested", "confirmed"].includes(b.status) && Date.parse(b.starts_at) + b.minutes * 60_000 > Date.now();
export const canKeepCredit = (b: Booking, cancelHours: number) => Date.parse(b.starts_at) - Date.now() >= cancelHours * 3600_000;

/** Cancels a coming lesson. The credit comes back in time, and always when the tutor cancels. Returns true when a credit came back. */
export function cancelBooking(b: Booking, by: { id: number; name: string }, asTutor: boolean): boolean {
  const back = Boolean(b.used_credit && b.student_id) && (asTutor || canKeepCredit(b, bookingSettings(b.tutor_id).cancel_hours));
  const done = inOneGo(() => {
    const r = getDb().prepare("UPDATE bookings SET status = 'cancelled', cancelled_by = ? WHERE id = ? AND status IN ('requested','confirmed') AND starts_at > ?").run(by.id, b.id, new Date(Date.now() - b.minutes * 60_000).toISOString());
    if (!r.changes) return false;
    if (back) addCredit({ tutorId: b.tutor_id, studentId: b.student_id!, change: 1, reason: `${formatWhen(b.starts_at)}, cancelled`, key: `back:${b.id}`, by: by.id });
    return true;
  });
  if (!done) throw new Error("This lesson can no longer be cancelled");
  const to = asTutor ? (b.student_id ? [b.student_id, ...parentsOf(b.student_id)] : []) : [b.tutor_id, ...(b.student_id && by.id !== b.student_id ? [b.student_id] : [])];
  notify(to, { kind: "class", ...FEATURE_MESSAGES.bookingCancelled(by.name, formatWhen(b.starts_at)), key: `cancel:${b.id}` });
  return back;
}
export const parentsOf = (studentId: number) => (getDb().prepare("SELECT parent_id AS id FROM family_links WHERE student_id = ?").all(studentId) as { id: number }[]).map((r) => r.id);

// ---------- Trial lessons ----------

/** The tutor of a public trial page, when it is open. */
export async function trialTutor(slug: string) {
  await connection();
  if (!/^[a-z0-9-]{3,40}$/.test(slug) || !trialsAllowed()) return null;
  const r = getDb().prepare("SELECT s.*, u.name FROM booking_settings s JOIN users u ON u.id = s.tutor_id AND u.role IN ('tutor','owner') WHERE s.slug = ? AND s.public_on = 1").get(slug) as (BookingSettings & { name: string }) | undefined;
  return r ? { ...r } : null;
}

export function askTrial(o: { tutorId: number; at: string; name: string; email: string; phone: string; note: string }): string {
  const token = randomBytes(18).toString("base64url");
  const d = getDb();
  const id = inOneGo(() => {
    const waiting = d.prepare("SELECT COUNT(*) AS n, COALESCE(SUM(guest_email = :e OR guest_phone = :p), 0) AS mine FROM bookings WHERE tutor_id = :t AND kind = 'trial' AND status = 'requested' AND starts_at > :now").get({ e: o.email, p: o.phone, t: o.tutorId, now: new Date().toISOString() }) as { n: number; mine: number };
    if (waiting.mine) throw new Error(TRIAL_TEXT.tooMany);
    if (waiting.n >= 15) throw new Error(TRIAL_TEXT.busy);
    if (!freeSlots(o.tutorId).some((x) => x.times.some((t) => t.at === o.at))) throw new Error(BOOK_TEXT.taken);
    return Number(d.prepare("INSERT INTO bookings (tutor_id, kind, status, starts_at, minutes, note, guest_name, guest_email, guest_phone, token) VALUES (?, 'trial', 'requested', ?, ?, ?, ?, ?, ?, ?)")
      .run(o.tutorId, o.at, bookingSettings(o.tutorId).minutes, o.note, o.name, o.email, o.phone, token).lastInsertRowid);
  });
  notify([o.tutorId], { kind: "class", ...FEATURE_MESSAGES.bookingAsked(o.name, formatWhen(o.at)), url: "/tutor/bookings", key: `trial:${id}` });
  return token;
}

/** Reminders of lessons in the next 24 hours, and guests' details removed 90 days after the date. */
export function bookingReminders(now = new Date()) {
  const d = getDb();
  const soon = plain<Booking>(d.prepare(`${BOOKING} WHERE b.status = 'confirmed' AND b.starts_at > ? AND b.starts_at <= ?`).all(now.toISOString(), new Date(now.getTime() + 864e5).toISOString()));
  for (const b of soon) {
    const when = formatWhen(b.starts_at);
    if (b.student_id) notify([b.student_id, ...parentsOf(b.student_id)], { kind: "class", ...FEATURE_MESSAGES.bookingSoon(b.tutor, when), key: `lesson:${b.id}` });
    notify([b.tutor_id], { kind: "class", ...FEATURE_MESSAGES.bookingSoon(b.learner ?? b.guest_name ?? "", when), url: "/tutor/bookings", key: `lesson:${b.id}` });
  }
  d.prepare("UPDATE bookings SET guest_name = NULL, guest_email = NULL, guest_phone = NULL, note = '', token = NULL WHERE kind = 'trial' AND guest_email IS NOT NULL AND starts_at < ?").run(new Date(now.getTime() - 90 * 864e5).toISOString());
}
