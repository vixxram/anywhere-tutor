import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { isMonth, payAll } from "@/lib/pay";
import { formatWhen } from "@/lib/time";

/** One month of tutor pay as a CSV file, for the owner's spreadsheet. */
export async function GET(req: NextRequest) {
  const user = await currentUser();
  const month = req.nextUrl.searchParams.get("month");
  if (user?.role !== "owner" || !isMonth(month)) return new NextResponse("Not found", { status: 404 });
  // A cell that starts like a formula is kept as text.
  const cell = (v: string | number) => { const s = typeof v === "string" && /^[=+\-@\t]/.test(v) ? `'${v}` : String(v); return `"${s.replace(/"/g, '""')}"`; };
  const rows: (string | number)[][] = [["Tutor", "When", "Lesson", "Minutes", "Present", "Amount (Rs)", "Paid on"]];
  for (const p of await payAll(month)) {
    const paid = p.paidAt?.slice(0, 10) ?? "";
    for (const l of p.lines) rows.push([p.name, formatWhen(l.at), l.what, l.minutes, l.learners, l.cents / 100, paid]);
    for (const a of p.adjustments) rows.push([p.name, "", a.note, "", "", a.cents / 100, paid]);
    rows.push([p.name, "", "Total", p.minutes, "", p.total / 100, paid]);
  }
  return new NextResponse("\ufeff" + rows.map((r) => r.map(cell).join(",")).join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="tutor-pay-${month}.csv"`, "Cache-Control": "private, no-store" } });
}
