import { Card, PageTitle } from "@/components/ui";
import { InstalmentStatus } from "@/components/fees";
import { getCourse, studentFees } from "@/lib/data";
import { formatMoney } from "@/lib/billing";
import { requireUser } from "@/lib/auth";

export default async function StudentFees() {
  const user = await requireUser("student");
  const [fees, course] = await Promise.all([studentFees(user.id), getCourse()]);
  const rows = fees?.instalments ?? [];
  const remaining = rows.filter((i) => i.status === "due").reduce((n, i) => n + i.amount_cents, 0);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={course.title} title="Your fees" />
      {rows.length === 0 ? (
        <p className="text-sm text-stone-600">Your tutor hasn&apos;t set up your instalment schedule yet.</p>
      ) : (
        <>
          <Card>
            <p className="text-sm">
              Course fee {formatMoney(fees!.fee_total_cents ?? 0, course.currency)}, in {rows.length} monthly instalments. Still to pay:{" "}
              <strong>{formatMoney(remaining, course.currency)}</strong>.
            </p>
            <p className="mt-2 text-xs text-stone-500">
              Under the terms you accepted, the full course fee is payable whether or not you attend. Online payment is coming; for now, pay your tutor as agreed and they will record it here.
            </p>
          </Card>
          <Card className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
                <tr><th className="px-5 py-2">#</th><th className="px-3 py-2">Due</th><th className="px-3 py-2">Amount</th><th className="px-3 py-2">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {rows.map((i) => (
                  <tr key={i.id}>
                    <td className="px-5 py-2 text-stone-500">{i.number}</td>
                    <td className="px-3 py-2">{i.due_on}</td>
                    <td className="px-3 py-2">{formatMoney(i.amount_cents, course.currency)}</td>
                    <td className="px-3 py-2"><InstalmentStatus i={i} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </>
      )}
    </div>
  );
}
