import Link from "next/link";
import { notFound } from "next/navigation";
import { monthName, PayLines } from "@/components/booking/payslip";
import { LogoMark } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { Card, PageTitle } from "@/components/ui";
import { BRAND } from "@/content/brand";
import { PAY_TEXT as T } from "@/content/booking";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { isMonth, payMonth, shiftMonth, thisMonth } from "@/lib/pay";

export const metadata = { title: T.payslip };

/** A tutor's own pay for a month; the owner may open any tutor's. */
export default async function Payslip({ searchParams }: PageProps<"/tutor/pay">) {
  const user = await requireUser("tutor");
  const q = await searchParams;
  const month = isMonth(q.month) ? q.month : thisMonth();
  const other = user.role === "owner" && q.tutor ? Number(q.tutor) : null;
  if (other !== null && !(Number.isInteger(other) && getDb().prepare("SELECT 1 FROM users WHERE id = ? AND role = 'tutor'").get(other))) notFound();
  const p = await payMonth(other ?? user.id, month);
  const to = (m: string) => `/tutor/pay?month=${m}${other ? `&tutor=${other}` : ""}`;
  const nav = "rounded-lg border border-ink-200 bg-white px-3 py-2 text-sm font-semibold";
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="print:hidden"><PageTitle title={other ? T.payslip : T.mine} back={other ? { href: `/owner/pay?month=${month}`, label: T.title } : { href: "/tutor/bookings", label: "Bookings" }} actions={<><Link href={to(shiftMonth(month, -1))} aria-label="Month before" className={nav}>←</Link>{month < thisMonth() && <Link href={to(shiftMonth(month, 1))} aria-label="Month after" className={nav}>→</Link>}</>} /></div>
      <Card className="space-y-5 p-6 print:border-0 print:shadow-none">
        <div className="flex items-center justify-between gap-4"><span className="flex items-center gap-2 text-xl font-bold"><LogoMark />{BRAND.name}</span><span className="text-right text-sm text-ink-500">{T.payslip}<br /><strong className="text-ink-900">{monthName(month)}</strong></span></div>
        <p className="text-lg font-semibold">{p.name}</p>
        {!p.basis && <p className="text-sm text-ink-600">{other ? T.noRate : T.noRateMine}</p>}
        <PayLines p={p} />
        <p className="text-sm">{p.paidAt ? T.paid(p.paidAt.slice(0, 10)) : "Not paid yet"}</p>
        <p className="text-xs text-ink-500">{T.rules}</p>
      </Card>
      <div className="flex justify-center print:hidden"><PrintButton /></div>
    </div>
  );
}
