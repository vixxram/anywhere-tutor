import { Card, PageTitle } from "@/components/ui";
import { InstalmentStatus } from "@/components/fees";
import { studentFees } from "@/lib/data";
import { formatMoney } from "@/lib/billing";
import { requireUser } from "@/lib/auth";

export default async function StudentFees() {
  const user = await requireUser("student");
  const enrolments = await studentFees(user.id);
  return (
    <div className="space-y-6">
      <PageTitle title="Your fees" />
      {enrolments.length === 0 && <p className="text-sm text-slate-600">You aren&apos;t enrolled in a course yet.</p>}
      {enrolments.map((e) => {
        const rows = e.instalments;
        const remaining = rows.filter((i) => i.status === "due").reduce((n, i) => n + i.amount_cents, 0);
        return (
          <section key={e.id} className="space-y-3">
            <h2 className="text-lg font-semibold">{e.course_title}</h2>
            {rows.length === 0 ? (
              <p className="text-sm text-slate-600">Your instalment schedule hasn&apos;t been set up yet.</p>
            ) : (
              <>
                <Card>
                  <p className="text-sm">
                    Course fee {formatMoney(e.fee_total_cents ?? 0, e.currency)}, in {rows.length} monthly instalments. Still to pay:{" "}
                    <strong>{formatMoney(remaining, e.currency)}</strong>.
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Under the terms you accepted, the full course fee is payable whether or not you attend. Online payment is coming; for now, pay your tutor as agreed and they will record it here.
                  </p>
                </Card>
                <Card className="p-0">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                      <tr><th className="px-5 py-2">#</th><th className="px-3 py-2">Due</th><th className="px-3 py-2">Amount</th><th className="px-3 py-2">Status</th></tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rows.map((i) => (
                        <tr key={i.id}>
                          <td className="px-5 py-2 text-slate-500">{i.number}</td>
                          <td className="px-3 py-2">{i.due_on}</td>
                          <td className="px-3 py-2">{formatMoney(i.amount_cents, e.currency)}</td>
                          <td className="px-3 py-2"><InstalmentStatus i={i} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
