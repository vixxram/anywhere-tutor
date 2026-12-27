import { notFound } from "next/navigation";
import { LogoMark } from "@/components/icons";
import { PrintButton } from "@/components/print-button";
import { Card } from "@/components/ui";
import { BRAND } from "@/content/brand";
import { PLAN_TEXT as T } from "@/content/plans";
import { requireUser } from "@/lib/auth";
import { formatMoney } from "@/lib/billing";
import { planDay, planPayment } from "@/lib/plans";

export const metadata = { title: T.receipt };

export default async function PlanReceipt({ params }: PageProps<"/receipts/plan/[id]">) {
  const user = await requireUser();
  const p = await planPayment(user, Number((await params).id));
  if (!p || p.status !== "paid" || !p.receipt_no) notFound();
  const rows: [string, string][] = [
    ["Received from", `${p.name} (${p.email})`],
    ["For", `${T.name[p.plan]}, ${T.units[p.plan](p.units)}, ${T.months(p.months)}`],
    ["Covers", `${planDay(p.covers_from!)} to ${planDay(p.covers_until!)}`],
    ["Paid on", planDay(p.paid_at!.slice(0, 10))],
    ["Method", `${T.method[p.method]}, reference ${p.ref}`],
  ];
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Card className="space-y-5 p-8 print:border-0 print:shadow-none">
        <div className="flex items-center justify-between"><span className="flex items-center gap-2 text-xl font-bold"><LogoMark />{BRAND.name}</span><span className="text-right text-sm text-ink-500">{T.receipt}<br /><span className="font-mono text-ink-800">{p.receipt_no}</span></span></div>
        <dl className="grid grid-cols-3 gap-y-2 text-sm">{rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink-500">{k}</dt><dd className="col-span-2 break-words">{v}</dd></div>)}</dl>
        <div className="flex items-baseline justify-between border-t border-ink-200 pt-4"><span className="text-sm text-ink-500">Amount received</span><span className="text-2xl font-bold">{formatMoney(p.amount_cents)}</span></div>
        <p className="text-xs text-ink-500">Thank you. Keep this receipt for your records.</p>
      </Card>
      <div className="flex justify-center print:hidden"><PrintButton /></div>
    </div>
  );
}
