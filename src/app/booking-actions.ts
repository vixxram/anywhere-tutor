"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser, type User } from "@/lib/auth";
import {
  addCredit, addLessons, askTrial, book, bookingById, bookingByToken, availabilityOf, cancelBooking, isComing, learnersOfTutor, trialsAllowed, trialTutor, tutorsFor, type Booking,
} from "@/lib/bookings";
import { parentChildren, sessionRegister, getSession } from "@/lib/data";
import { getDb } from "@/lib/db";
import { choice, dateField, errorText, intField, optionalText, rangeField, textField } from "@/lib/form";
import { normalisePhone, notify } from "@/lib/notify";
import { isMonth, payMonth, thisMonth } from "@/lib/pay";
import { assertAccess } from "@/lib/scope";
import { setSetting } from "@/lib/settings";
import { formatWhen, localToUtc } from "@/lib/time";
import { BOOK_TEXT, LESSON_LENGTHS, TAKEN_SLUGS, TUTOR_BOOK_TEXT } from "@/content/booking";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import type { ActionState } from "@/components/action-form";

/** The learner a booking is for: the student themselves, or one of the parent's children. */
async function learnerFor(user: User, fd: FormData): Promise<number> {
  if (user.role === "student") return user.id;
  const id = intField(fd, "student_id");
  if (user.role !== "parent" || !(await parentChildren(user.id)).some((c) => c.id === id)) throw new Error("Not found");
  return id;
}

export async function bookLesson(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser();
  try {
    const studentId = await learnerFor(user, fd);
    const tutor = (await tutorsFor(studentId)).find((t) => t.tutor_id === intField(fd, "tutor_id"));
    if (!tutor) throw new Error("Not found");
    book({ tutorId: tutor.tutor_id, studentId, courseId: tutor.course_id, at: textField(fd, "at", 40, "A time"), note: optionalText(fd, "note", 500), by: user.id });
  } catch (e) {
    return { error: errorText(e) };
  }
  revalidatePath("/student/book");
  revalidatePath("/parent/book");
  return { ok: BOOK_TEXT.booked };
}

export async function cancelLesson(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser();
  try {
    const b = bookingById(intField(fd, "id"));
    if (!b) throw new Error("Not found");
    const asTutor = user.id === b.tutor_id || user.role === "owner";
    const theirs = b.student_id === user.id || (user.role === "parent" && (await parentChildren(user.id)).some((c) => c.id === b.student_id));
    if (!asTutor && !theirs) throw new Error("Not found");
    const back = cancelBooking(b, user, asTutor);
    ["/student/book", "/parent/book", "/tutor/bookings"].forEach((p) => revalidatePath(p));
    return { ok: back ? BOOK_TEXT.kept : BOOK_TEXT.cancelled };
  } catch (e) {
    return { error: errorText(e) };
  }
}

// ---------- The tutor's side ----------

const minutesOf = (t: string) => { const m = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(t); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };
/** A booking of this tutor (the owner may help with any). */
function own(user: User, fd: FormData): Booking {
  const b = bookingById(intField(fd, "id"));
  if (!b || (b.tutor_id !== user.id && user.role !== "owner")) throw new Error("Not found");
  return b;
}

export async function saveBookingRules(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const d = getDb();
    const on = fd.get("enabled") === "on";
    if (on && !availabilityOf(user.id).length) throw new Error("Add at least one free time first");
    const publicOn = fd.get("public_on") === "on" && trialsAllowed();
    const slug = optionalText(fd, "slug", 40).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || null;
    if (publicOn && !on) throw new Error("Switch on online booking first");
    if (publicOn && (!slug || slug.length < 3)) throw new Error("Choose a page address of at least 3 letters");
    if (slug && (TAKEN_SLUGS.includes(slug) || d.prepare("SELECT 1 FROM booking_settings WHERE slug = ? AND tutor_id != ?").get(slug, user.id))) throw new Error("This page address is taken. Choose another one.");
    const minutes = Number(fd.get("minutes"));
    if (!LESSON_LENGTHS.includes(minutes)) throw new Error("Choose a lesson length");
    d.prepare(
      `INSERT INTO booking_settings (tutor_id, enabled, slug, public_on, headline, minutes, gap_minutes, notice_hours, cancel_hours, weeks_ahead, need_credit) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (tutor_id) DO UPDATE SET enabled = excluded.enabled, slug = excluded.slug, public_on = excluded.public_on, headline = excluded.headline, minutes = excluded.minutes, gap_minutes = excluded.gap_minutes,
         notice_hours = excluded.notice_hours, cancel_hours = excluded.cancel_hours, weeks_ahead = excluded.weeks_ahead, need_credit = excluded.need_credit`,
    ).run(user.id, on ? 1 : 0, slug, publicOn ? 1 : 0, optionalText(fd, "headline", 200), minutes, rangeField(fd, "gap", 0, 120, 0), rangeField(fd, "notice", 0, 168, 12), rangeField(fd, "cancel", 0, 168, 24), rangeField(fd, "weeks", 1, 12, 4), fd.get("need_credit") === "on" ? 1 : 0);
    revalidatePath("/tutor/bookings");
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function addFreeTime(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const days = fd.getAll("weekday").map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= 7);
    const from = minutesOf(String(fd.get("from"))), to = minutesOf(String(fd.get("to")));
    if (!days.length) throw new Error("Choose at least one day");
    if (from == null || to == null || to <= from) throw new Error("The end must be after the start");
    const d = getDb();
    const mine = availabilityOf(user.id);
    if (mine.length + days.length > 60) throw new Error("That is too many lines");
    for (const w of days) {
      // Lines that touch become one line.
      const near = mine.filter((x) => x.weekday === w && x.start_min <= to && x.end_min >= from);
      near.forEach((x) => d.prepare("DELETE FROM availability WHERE id = ?").run(x.id));
      d.prepare("INSERT INTO availability (tutor_id, weekday, start_min, end_min) VALUES (?, ?, ?, ?)").run(user.id, w, Math.min(from, ...near.map((x) => x.start_min)), Math.max(to, ...near.map((x) => x.end_min)));
    }
    revalidatePath("/tutor/bookings");
    return { ok: "Added." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function removeFreeTime(fd: FormData) {
  const user = await requireUser("tutor");
  getDb().prepare("DELETE FROM availability WHERE id = ? AND tutor_id = ?").run(intField(fd, "id"), user.id);
  revalidatePath("/tutor/bookings");
}
export async function addDayOff(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    getDb().prepare("INSERT OR IGNORE INTO days_off (tutor_id, day) VALUES (?, ?)").run(user.id, dateField(fd, "day"));
    revalidatePath("/tutor/bookings");
    return { ok: "Added. Lessons already booked that day stay booked." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function removeDayOff(fd: FormData) {
  const user = await requireUser("tutor");
  getDb().prepare("DELETE FROM days_off WHERE day = ? AND tutor_id = ?").run(dateField(fd, "day"), user.id);
  revalidatePath("/tutor/bookings");
}

export async function addTutorLesson(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const studentId = intField(fd, "student_id");
    const learner = (await learnersOfTutor(user.id)).find((l) => l.id === studentId);
    if (!learner) throw new Error("Choose a learner");
    const at = localToUtc(String(fd.get("at")));
    if (!at || at.getTime() < Date.now() - 864e5) throw new Error("Choose a date and time that has not passed");
    const minutes = Number(fd.get("minutes"));
    if (!LESSON_LENGTHS.includes(minutes)) throw new Error("Choose a lesson length");
    const n = addLessons({ tutorId: user.id, studentId, courseId: learner.course_id, at, minutes, weeks: rangeField(fd, "weeks", 1, 20, 1), useCredit: fd.get("use_credit") === "on", note: optionalText(fd, "note", 500), by: user.id });
    revalidatePath("/tutor/bookings");
    return { ok: n === 1 ? "Lesson added." : `${n} lessons added.` };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function giveCredits(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const studentId = intField(fd, "student_id");
    if (!(await learnersOfTutor(user.id)).some((l) => l.id === studentId)) throw new Error("Choose a learner");
    const n = Math.round(Number(fd.get("change")));
    if (!Number.isFinite(n) || !n || Math.abs(n) > 100) throw new Error("Type a number of credits");
    const reason = textField(fd, "reason", 200, "A reason");
    addCredit({ tutorId: user.id, studentId, change: n, reason, by: user.id });
    if (n > 0) notify([studentId], { kind: "class", ...FEATURE_MESSAGES.creditGiven(n, reason), url: "/student/book" });
    revalidatePath("/tutor/bookings");
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}

/** One credit for a learner who missed this class, given once only. */
export async function giveMakeUp(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const id = intField(fd, "session_id"), studentId = intField(fd, "student_id");
    assertAccess(user, { sessionId: id });
    const s = await getSession(id);
    const row = (await sessionRegister(id)).find((r) => r.id === studentId);
    if (!s || !row || !["absent", "excused"].includes(row.status ?? "")) throw new Error("Save the register first");
    const tutorId = (getDb().prepare("SELECT tutor_id FROM courses WHERE id = ?").get(s.course_id) as { tutor_id: number | null }).tutor_id ?? user.id;
    const reason = TUTOR_BOOK_TEXT.makeUpReason(s.classroom_name, formatWhen(s.starts_at));
    if (addCredit({ tutorId, studentId, change: 1, reason, key: `missed:${id}:${studentId}`, by: user.id }))
      notify([studentId], { kind: "class", ...FEATURE_MESSAGES.creditGiven(1, reason), url: "/student/book" });
    return { ok: TUTOR_BOOK_TEXT.creditGiven };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function answerTrial(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  try {
    const b = own(user, fd);
    if (b.status !== "requested") throw new Error("This request has already been answered");
    const yes = fd.get("answer") === "yes";
    getDb().prepare("UPDATE bookings SET status = ?, place = ? WHERE id = ?").run(yes ? "confirmed" : "declined", optionalText(fd, "place", 300), b.id);
    revalidatePath("/tutor/bookings");
    return { ok: yes ? "Confirmed." : "Declined." };
  } catch (e) {
    return { error: errorText(e) };
  }
}

export async function closeLesson(fd: FormData) {
  const user = await requireUser("tutor");
  const b = own(user, fd);
  if (["confirmed", "done", "missed"].includes(b.status) && Date.parse(b.starts_at) < Date.now())
    getDb().prepare("UPDATE bookings SET status = ? WHERE id = ?").run(choice(fd, "status", ["done", "missed"]), b.id);
  revalidatePath("/tutor/bookings");
}

// ---------- Trial lessons, no account ----------

export async function requestTrial(_: ActionState, fd: FormData): Promise<ActionState> {
  let token: string;
  try {
    const tutor = await trialTutor(String(fd.get("slug")));
    if (!tutor) throw new Error("This page is closed");
    // People do not see this field; only programs fill it in.
    if (fd.get("website")) throw new Error("Please try again");
    const email = textField(fd, "email", 200, "Your email").toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Check your email address");
    const phone = normalisePhone(textField(fd, "phone", 30, "Your phone number"));
    if (!phone) throw new Error("Check your phone number");
    token = askTrial({ tutorId: tutor.tutor_id, at: textField(fd, "at", 40, "A time"), name: textField(fd, "name", 100, "Your name"), email, phone, note: textField(fd, "note", 500, "Who the lesson is for") });
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(`/book/status/${token}`);
}
export async function withdrawTrial(fd: FormData) {
  const token = String(fd.get("token") ?? "");
  const b = bookingByToken(token);
  if (b && isComing(b)) {
    getDb().prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(b.id);
    notify([b.tutor_id], { kind: "class", ...FEATURE_MESSAGES.bookingCancelled(b.guest_name ?? "", formatWhen(b.starts_at)), url: "/tutor/bookings" });
  }
  revalidatePath(`/book/status/${token}`);
}

// ---------- Tutor pay (owner) ----------

const cents = (fd: FormData, key: string) => {
  const n = Number(String(fd.get(key) ?? "").replace(/[\s,]/g, ""));
  if (!Number.isFinite(n) || Math.abs(n) > 1_000_000) throw new Error("Type an amount");
  return Math.round(n * 100);
};
function tutorField(fd: FormData): number {
  const id = intField(fd, "tutor_id");
  if (!getDb().prepare("SELECT 1 FROM users WHERE id = ? AND role = 'tutor'").get(id)) throw new Error("Not found");
  return id;
}
function openMonth(fd: FormData, tutorId: number): string {
  const month = String(fd.get("month"));
  if (!isMonth(month)) throw new Error("Choose a month");
  if (getDb().prepare("SELECT 1 FROM payslips WHERE tutor_id = ? AND month = ?").get(tutorId, month)) throw new Error("This month is already marked as paid");
  return month;
}

export async function savePayRate(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  try {
    const amount = cents(fd, "amount");
    if (amount < 0) throw new Error("Type an amount");
    getDb().prepare("INSERT INTO pay_rates (tutor_id, basis, amount_cents) VALUES (?, ?, ?) ON CONFLICT (tutor_id) DO UPDATE SET basis = excluded.basis, amount_cents = excluded.amount_cents").run(tutorField(fd), choice(fd, "basis", ["hour", "lesson", "student"]), amount);
    revalidatePath("/owner/pay");
    return { ok: "Saved." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function addPayAdjustment(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  try {
    const tutorId = tutorField(fd), amount = cents(fd, "amount");
    if (!amount) throw new Error("Type an amount");
    getDb().prepare("INSERT INTO pay_adjustments (tutor_id, month, amount_cents, note) VALUES (?, ?, ?, ?)").run(tutorId, openMonth(fd, tutorId), amount, textField(fd, "note", 200, "What it is for"));
    revalidatePath("/owner/pay");
    return { ok: "Added." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function removePayAdjustment(fd: FormData) {
  await requireUser("owner");
  const tutorId = tutorField(fd);
  getDb().prepare("DELETE FROM pay_adjustments WHERE id = ? AND tutor_id = ? AND month = ?").run(intField(fd, "id"), tutorId, openMonth(fd, tutorId));
  revalidatePath("/owner/pay");
}
export async function markPaid(_: ActionState, fd: FormData): Promise<ActionState> {
  await requireUser("owner");
  try {
    const tutorId = tutorField(fd), month = openMonth(fd, tutorId);
    if (month >= thisMonth()) throw new Error("This month is not over yet");
    const p = await payMonth(tutorId, month);
    if (!p.basis) throw new Error("Set a rate first");
    getDb().prepare("INSERT INTO payslips (tutor_id, month, total_cents, detail) VALUES (?, ?, ?, ?)").run(tutorId, month, p.total, JSON.stringify(p));
    revalidatePath("/owner/pay");
    return { ok: "Marked as paid." };
  } catch (e) {
    return { error: errorText(e) };
  }
}
export async function undoPaid(fd: FormData) {
  await requireUser("owner");
  getDb().prepare("DELETE FROM payslips WHERE tutor_id = ? AND month = ?").run(tutorField(fd), String(fd.get("month")));
  revalidatePath("/owner/pay");
}
export async function setTrialPages(fd: FormData) {
  await requireUser("owner");
  setSetting("trial_pages", fd.get("on") === "1" ? "1" : "0");
  revalidatePath("/owner/pay");
}
