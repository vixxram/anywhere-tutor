import { notFound } from "next/navigation";
import { Card } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { LogoMark } from "@/components/icons";
import { getReceipt } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { formatMoney } from "@/lib/billing";
import { BRAND } from "@/content/brand";

export const metadata = { title: "Receipt" };

const METHOD: Record<string, string> = { peach: "Online payment (card or mobile wallet)", manual: "Paid to the tutor" };

export default async function Receipt({ params }: PageProps<"/receipts/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser();
  if (!Number.isInteger(id) || id <= 0) notFound();
  const r = await getReceipt(id);
  if (!r || r.status !== "paid") notFound();
  const allowed = user.role === "student" ? r.user_id === user.id : canAccess(user, { instalmentId: id });
  if (!allowed) notFound();

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <Card className="space-y-5 p-8 print:border-0 print:shadow-none">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xl font-bold"><LogoMark />{BRAND.name}</span>
          <span className="text-right text-sm text-slate-500">Receipt<br /><span className="font-mono text-slate-800">{r.receipt_no ?? `NL-${String(r.id).padStart(6, "0")}`}</span></span>
        </div>
        <dl className="grid grid-cols-3 gap-y-2 text-sm">
          <dt className="text-slate-500">Received from</dt><dd className="col-span-2 font-medium">{r.learner} <span className="font-normal text-slate-500">({r.email})</span></dd>
          <dt className="text-slate-500">Course</dt><dd className="col-span-2">{r.course_title}</dd>
          <dt className="text-slate-500">For</dt><dd className="col-span-2">Instalment {r.number}{r.instalment_count ? ` of ${r.instalment_count}` : ""}, due {r.due_on}</dd>
          <dt className="text-slate-500">Paid on</dt><dd className="col-span-2">{r.paid_at?.slice(0, 10)}</dd>
          <dt className="text-slate-500">Method</dt><dd className="col-span-2">{METHOD[r.provider ?? "manual"] ?? r.provider}{r.provider_ref ? ` · ref ${r.provider_ref}` : ""}</dd>
        </dl>
        <div className="flex items-baseline justify-between border-t border-slate-200 pt-4">
          <span className="text-sm text-slate-500">Amount received</span>
          <span className="text-2xl font-bold">{formatMoney(r.amount_cents, r.currency)}</span>
        </div>
        <p className="text-xs text-slate-500">Thank you. Keep this receipt for your records.</p>
      </Card>
      <div className="flex justify-center print:hidden"><PrintButton /></div>
    </div>
  );
}
