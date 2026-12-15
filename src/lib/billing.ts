import type { DatabaseSync } from "node:sqlite";

// The whole-course fee is split into monthly instalments, owed whether or not
// the student attends. No money moves here: the tutor records payments by hand
// until the payment portal is built (it will fill provider / provider_ref).

/** Add `months` calendar months to a YYYY-MM-DD date, keeping the day where possible (31 Jan + 1 = 28/29 Feb). */
export function addMonths(isoDate: string, months: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const target = new Date(Date.UTC(y, m - 1 + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d, lastDay));
  return target.toISOString().slice(0, 10);
}

/** Split a total into n parts that add up exactly; the remainder goes on the last instalment. */
export function splitAmount(totalCents: number, n: number): number[] {
  const base = Math.floor(totalCents / n);
  return Array.from({ length: n }, (_, i) => (i === n - 1 ? totalCents - base * (n - 1) : base));
}

/**
 * Create the instalment rows for an enrolment that has none yet, from its fee plan
 * and the course's first due date. Returns how many rows were created.
 */
export function generateSchedule(d: DatabaseSync, enrolmentId: number): number {
  const e = d
    .prepare(
      `SELECT e.id, e.fee_total_cents, e.instalment_count, c.starts_on FROM enrolments e
       JOIN courses c ON c.id = e.course_id WHERE e.id = ?`,
    )
    .get(enrolmentId) as { id: number; fee_total_cents: number | null; instalment_count: number | null; starts_on: string | null } | undefined;
  if (!e || !e.fee_total_cents || !e.instalment_count || !e.starts_on) return 0;
  const existing = d.prepare("SELECT COUNT(*) AS n FROM instalments WHERE enrolment_id = ?").get(enrolmentId) as { n: number };
  if (existing.n > 0) return 0;
  const ins = d.prepare("INSERT INTO instalments (enrolment_id, number, due_on, amount_cents) VALUES (?, ?, ?, ?)");
  splitAmount(e.fee_total_cents, e.instalment_count).forEach((amount, i) => ins.run(enrolmentId, i + 1, addMonths(e.starts_on!, i), amount));
  return e.instalment_count;
}

export function formatMoney(cents: number, currency = "MUR"): string {
  const rupees = cents / 100;
  return `${currency === "MUR" ? "Rs" : currency} ${rupees.toLocaleString("en-GB", { minimumFractionDigits: rupees % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
}
