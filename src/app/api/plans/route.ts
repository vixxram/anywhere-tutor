import { NextResponse } from "next/server";
import { PLAN_TEXT } from "@/content/plans";
import { currentUser } from "@/lib/auth";
import { allPlanPayments } from "@/lib/plans";

/** Every plan payment received as a CSV file, for the owner's accounts. */
export async function GET() {
  if ((await currentUser())?.role !== "owner") return new NextResponse("Not found", { status: 404 });
  // A cell that starts like a formula is kept as text.
  const cell = (v: string | number) => { const s = typeof v === "string" && /^[=+\-@\t]/.test(v) ? `'${v}` : String(v); return `"${s.replace(/"/g, '""')}"`; };
  const rows: (string | number)[][] = [["Receipt", "Paid on", "Name", "Plan", "Months", "Amount (Rs)", "Method", "Reference", "Their note", "From", "Until"]];
  for (const p of await allPlanPayments()) rows.push([p.receipt_no ?? "", p.paid_at?.slice(0, 10) ?? "", p.name, PLAN_TEXT.name[p.plan], p.months, p.amount_cents / 100, PLAN_TEXT.method[p.method], p.ref, p.payer_note, p.covers_from ?? "", p.covers_until ?? ""]);
  return new NextResponse("\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="nulekol-plans.csv"', "Cache-Control": "private, no-store" } });
}
