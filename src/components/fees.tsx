import type { InstalmentRow } from "@/lib/data";

export function InstalmentStatus({ i }: { i: InstalmentRow }) {
  if (i.status === "paid") return <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800">Paid {i.paid_at?.slice(0, 10)}</span>;
  if (i.status === "waived") return <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">Waived</span>;
  if (i.overdue) return <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-800">Overdue</span>;
  return <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-800">Due</span>;
}
