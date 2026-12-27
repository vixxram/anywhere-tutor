import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { addMonths } from "./billing";
import { localToday, localToUtc } from "./time";

// What each tutor earned in a month, worked out from the classes and lessons they gave.

export type Basis = "hour" | "lesson" | "student";
export type PayLine = { at: string; what: string; minutes: number; learners: number; cents: number };
export type PayMonth = {
  tutorId: number; name: string; month: string; basis: Basis | null; rate: number; lines: PayLine[]; adjustments: { id: number; cents: number; note: string }[];
  minutes: number; total: number; paidAt: string | null;
};
export const isMonth = (m: unknown): m is string => typeof m === "string" && /^20\d{2}-(0[1-9]|1[0-2])$/.test(m);
export const thisMonth = () => localToday().slice(0, 7);
export const shiftMonth = (m: string, n: number) => addMonths(`${m}-01`, n).slice(0, 7);

export async function payMonth(tutorId: number, month: string): Promise<PayMonth> {
  await connection();
  const d = getDb();
  const name = (d.prepare("SELECT name FROM users WHERE id = ?").get(tutorId) as { name: string }).name;
  const paid = d.prepare("SELECT detail, paid_at FROM payslips WHERE tutor_id = ? AND month = ?").get(tutorId, month) as { detail: string; paid_at: string } | undefined;
  // A paid month shows its own copy.
  if (paid) return { ...(JSON.parse(paid.detail) as PayMonth), paidAt: paid.paid_at };
  const rate = d.prepare("SELECT basis, amount_cents FROM pay_rates WHERE tutor_id = ?").get(tutorId) as { basis: Basis; amount_cents: number } | undefined;
  const range = { t: tutorId, from: localToUtc(`${month}-01T00:00`)!.toISOString(), to: localToUtc(`${shiftMonth(month, 1)}-01T00:00`)!.toISOString() };
  const rows = d.prepare(
    `SELECT s.starts_at AS at, r.name || CASE WHEN s.title != '' THEN ': ' || s.title ELSE '' END AS what, s.duration_minutes AS minutes,
       (SELECT COUNT(*) FROM attendance a WHERE a.session_id = s.id AND a.status IN ('present','late')) AS learners
     FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id JOIN courses c ON c.id = r.course_id
     WHERE s.cancelled = 0 AND c.tutor_id = :t AND s.starts_at >= :from AND s.starts_at < :to
     UNION ALL
     SELECT b.starts_at, COALESCE(u.name, b.guest_name, 'Trial lesson') || CASE WHEN b.status = 'missed' THEN ' (missed)' ELSE '' END, b.minutes, 1
     FROM bookings b LEFT JOIN users u ON u.id = b.student_id
     WHERE b.tutor_id = :t AND b.status IN ('confirmed','done','missed') AND b.starts_at >= :from AND b.starts_at < :to
     ORDER BY 1`,
  ).all(range) as Omit<PayLine, "cents">[];
  const lines = rows.filter((r) => Date.parse(r.at) + r.minutes * 60_000 <= Date.now()).map((r) => ({
    ...r, cents: !rate ? 0 : rate.basis === "hour" ? Math.round((rate.amount_cents * r.minutes) / 60) : rate.basis === "lesson" ? rate.amount_cents : rate.amount_cents * r.learners,
  }));
  const adjustments = (d.prepare("SELECT id, amount_cents AS cents, note FROM pay_adjustments WHERE tutor_id = ? AND month = ? ORDER BY id").all(tutorId, month) as PayMonth["adjustments"]).map((a) => ({ ...a }));
  return {
    tutorId, name, month, basis: rate?.basis ?? null, rate: rate?.amount_cents ?? 0, lines, adjustments, paidAt: null,
    minutes: lines.reduce((n, l) => n + l.minutes, 0), total: lines.reduce((n, l) => n + l.cents, 0) + adjustments.reduce((n, a) => n + a.cents, 0),
  };
}

export async function payAll(month: string): Promise<PayMonth[]> {
  await connection();
  const tutors = getDb().prepare("SELECT id FROM users WHERE role = 'tutor' ORDER BY name").all() as { id: number }[];
  return Promise.all(tutors.map((t) => payMonth(t.id, month)));
}
