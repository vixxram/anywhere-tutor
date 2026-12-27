import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { getDb } from "./db";
import { formatMoney } from "./billing";
import { formatWhen } from "./time";
import { MESSAGES } from "@/content/messages";
import { BRAND } from "@/content/brand";
import { LEARNING_MESSAGES } from "@/content/learning";
import { addDays, homeworkNotDoneDueOn, mondayOf } from "./learning";
import { learnerWeek } from "./data";
import { FAMILY_MESSAGES } from "@/content/family";
import { localToday } from "./time";
import { clearOldRecordings } from "./speaking";
import { planReminders } from "./plans";
import { bookingReminders } from "./bookings";

// Reminders and alerts. Every one is stored and shown in the app (the bell).
// When email (SMTP_*) or WhatsApp (WHATSAPP_*) settings exist, they are also sent
// there, to users who have not turned that channel off.

export type Note = { kind: string; title: string; body: string; url?: string; key?: string };

/** Create the same notification for each user. With `key`, a repeat (same key + user) is ignored. */
export function notify(userIds: number[], n: Note) {
  const ins = getDb().prepare(
    "INSERT OR IGNORE INTO notifications (user_id, kind, title, body, url, dedupe_key) VALUES (?, ?, ?, ?, ?, ?)",
  );
  for (const uid of new Set(userIds)) ins.run(uid, n.kind, n.title, n.body, n.url ?? null, n.key ? `${n.key}:${uid}` : null);
}

/** Active learners of a course (optionally only one classroom). */
export function learnersOf(courseId: number, classroomId?: number | null): number[] {
  const d = getDb();
  const rows = classroomId
    ? d.prepare(
        `SELECT m.user_id AS id FROM classroom_members m JOIN enrolments e ON e.user_id = m.user_id AND e.status = 'active'
         JOIN classrooms r ON r.id = m.classroom_id AND e.course_id = r.course_id WHERE m.classroom_id = ?`,
      ).all(classroomId)
    : d.prepare("SELECT user_id AS id FROM enrolments WHERE course_id = ? AND status = 'active'").all(courseId);
  return (rows as { id: number }[]).map((r) => r.id);
}

/** The course's tutor, or every tutor and owner when none is assigned. */
export function staffOf(courseId: number): number[] {
  const d = getDb();
  const c = d.prepare("SELECT tutor_id FROM courses WHERE id = ?").get(courseId) as { tutor_id: number | null } | undefined;
  if (c?.tutor_id) return [c.tutor_id];
  return (d.prepare("SELECT id FROM users WHERE role IN ('tutor','owner')").all() as { id: number }[]).map((r) => r.id);
}

// ---------- Channels ----------

export const emailConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
export const whatsappConfigured = () => Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);

let transport: Transporter | null = null;
function mailer() {
  if (!transport) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transport;
}

function absoluteUrl(url: string | null): string {
  const base = (process.env.APP_URL || `https://www.${BRAND.domain}`).replace(/\/$/, "");
  return url ? `${base}${url}` : base;
}

/** Email one person now (not a stored reminder). Only when email is set up. */
export async function sendEmail(to: string, n: { title: string; body: string; url: string | null }) {
  const link = absoluteUrl(n.url);
  await mailer().sendMail({
    from: process.env.MAIL_FROM || `${BRAND.name} <${process.env.SMTP_USER}>`,
    to,
    subject: n.title,
    text: `${n.body}\n\n${link}\n\n${MESSAGES.emailFooter}`,
  });
}

/** Mauritian numbers may be typed as 8 digits; WhatsApp needs the country code. */
export function normalisePhone(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (/^\d{7,8}$/.test(digits)) return `+230${digits}`;
  if (/^\+\d{8,15}$/.test(digits)) return digits;
  return null;
}

/**
 * WhatsApp Business (Meta Cloud API). Messages a business starts must use an approved
 * template; ours has one text variable, {{1}}, which carries the whole reminder.
 */
async function sendWhatsapp(phone: string, n: { title: string; body: string; url: string | null }) {
  const version = process.env.WHATSAPP_API_VERSION || "v21.0";
  const res = await fetch(`https://graph.facebook.com/${version}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: phone.replace(/^\+/, ""),
      type: "template",
      template: {
        name: process.env.WHATSAPP_TEMPLATE || "nulekol_reminder",
        language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "en" },
        components: [{ type: "body", parameters: [{ type: "text", text: `${n.title}. ${n.body} ${absoluteUrl(n.url)}`.slice(0, 1000) }] }],
      },
    }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`WhatsApp ${res.status}: ${(await res.text()).slice(0, 300)}`);
}

/** Send notifications not yet sent by email / WhatsApp. Old ones (over 2 days) are not sent. */
export async function deliverPending() {
  const d = getDb();
  const rows = d
    .prepare(
      `SELECT n.id, n.title, n.body, n.url, n.email_status, n.whatsapp_status, u.email, u.phone, u.notify_email, u.notify_whatsapp
       FROM notifications n JOIN users u ON u.id = n.user_id
       WHERE (n.email_status IS NULL OR n.whatsapp_status IS NULL) AND n.created_at >= datetime('now', '-2 days')
       ORDER BY n.id LIMIT 200`,
    )
    .all() as { id: number; title: string; body: string; url: string | null; email_status: string | null; whatsapp_status: string | null; email: string; phone: string | null; notify_email: number; notify_whatsapp: number }[];
  const setEmail = d.prepare("UPDATE notifications SET email_status = ? WHERE id = ?");
  const setWa = d.prepare("UPDATE notifications SET whatsapp_status = ? WHERE id = ?");
  for (const n of rows) {
    if (n.email_status === null) {
      if (!emailConfigured() || !n.notify_email) setEmail.run("off", n.id);
      else
        await sendEmail(n.email, n)
          .then(() => setEmail.run("sent", n.id))
          .catch((e) => (console.error("Email failed", n.id, e), setEmail.run("failed", n.id)));
    }
    if (n.whatsapp_status === null) {
      if (!whatsappConfigured() || !n.notify_whatsapp || !n.phone) setWa.run("off", n.id);
      else
        await sendWhatsapp(n.phone, n)
          .then(() => setWa.run("sent", n.id))
          .catch((e) => (console.error("WhatsApp failed", n.id, e), setWa.run("failed", n.id)));
    }
  }
}

// ---------- Scheduled reminders ----------

/** Classes in the next 24 hours, instalments due within 3 days, and overdue ones (weekly, up to 4 times). */
export function createScheduledReminders(now = new Date()) {
  const d = getDb();
  const soon = d
    .prepare(
      `SELECT s.id, s.starts_at, r.id AS classroom_id, r.course_id, r.name FROM class_sessions s
       JOIN classrooms r ON r.id = s.classroom_id AND r.status = 'active'
       WHERE s.cancelled = 0 AND s.starts_at > ? AND s.starts_at <= ?`,
    )
    .all(now.toISOString(), new Date(now.getTime() + 864e5).toISOString()) as { id: number; starts_at: string; classroom_id: number; course_id: number; name: string }[];
  for (const s of soon) {
    notify(learnersOf(s.course_id, s.classroom_id), {
      kind: "class", ...MESSAGES.classSoon(s.name, formatWhen(s.starts_at)), url: "/student/classes", key: `class:${s.id}`,
    });
  }

  const fees = d
    .prepare(
      `SELECT i.id, i.due_on, i.amount_cents, e.user_id, c.title, c.currency,
         CAST(julianday(date('now')) - julianday(i.due_on) AS INTEGER) AS days_late
       FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id AND e.status = 'active' JOIN courses c ON c.id = e.course_id
       WHERE i.status = 'due' AND i.due_on <= date('now', '+3 days')`,
    )
    .all() as { id: number; due_on: string; amount_cents: number; user_id: number; title: string; currency: string; days_late: number }[];
  for (const f of fees) {
    const amount = formatMoney(f.amount_cents, f.currency);
    if (f.days_late <= 0) {
      notify([f.user_id], { kind: "fee", ...MESSAGES.feeDueSoon(amount, f.due_on, f.title), url: "/student/fees", key: `fee-due:${f.id}` });
    } else {
      const week = Math.floor((f.days_late - 1) / 7);
      if (week < 4) notify([f.user_id], { kind: "fee", ...MESSAGES.feeOverdue(amount, f.due_on, f.title), url: "/student/fees", key: `fee-late:${f.id}:${week}` });
    }
  }

  // Homework due tomorrow (local time) that the learner hasn't done yet.
  for (const h of homeworkNotDoneDueOn(addDays(localToday(), 1))) {
    notify([h.user_id], { kind: "homework", ...LEARNING_MESSAGES.homeworkDue(h.title, h.due_on), url: "/student/homework", key: `homework-due:${h.id}` });
  }
  // Missed work moves forward: homework due yesterday and not done is on today's list; say so once.
  for (const h of homeworkNotDoneDueOn(addDays(localToday(), -1))) {
    notify([h.user_id], { kind: "homework", ...LEARNING_MESSAGES.homeworkCarried(h.title), url: "/student", key: `homework-carried:${h.id}` });
  }

  bookingReminders(now);
  planReminders();
  clearOldRecordings();
  createWeeklyParentSummaries();
}

/** Early in each week (Monday to Wednesday), each parent gets one summary per child of the week before. */
export function createWeeklyParentSummaries(today = localToday()) {
  const monday = mondayOf(today);
  if (addDays(monday, 3) <= today) return;
  const lastWeek = addDays(monday, -7);
  const links = getDb()
    .prepare("SELECT f.parent_id, u.id AS student_id, u.name FROM family_links f JOIN users u ON u.id = f.student_id AND u.role = 'student'")
    .all() as { parent_id: number; student_id: number; name: string }[];
  for (const l of links) {
    const first = l.name.split(" ")[0] || l.name;
    notify([l.parent_id], {
      kind: "family", ...FAMILY_MESSAGES.weeklySummary(first, learnerWeek(l.student_id, lastWeek)),
      url: `/parent?child=${l.student_id}`, key: `parent-week:${l.student_id}:${lastWeek}`,
    });
  }
}

let started = false;
/** Every 10 minutes: create due reminders, then send pending email / WhatsApp. */
export function startReminderSchedule() {
  if (started) return;
  started = true;
  const run = async () => {
    try {
      createScheduledReminders();
      await deliverPending();
    } catch (e) {
      console.error("Reminder run failed", e);
    }
  };
  setTimeout(run, 60_000);
  setInterval(run, 10 * 60_000).unref?.();
}
