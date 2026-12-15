import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { generateSchedules, recordInstalment, saveFeePlan } from "@/app/actions";
import { feesOverview, listCourses, type InstalmentRow } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";
import { InstalmentStatus } from "@/components/fees";
import Link from "next/link";
import { paymentsConfigured } from "@/lib/payments";

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorFees({ searchParams }: PageProps<"/tutor/fees">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const students = await feesOverview(course.id);
  const planSet = Boolean(course.fee_total_cents && course.instalment_count && course.starts_on);
  const all = students.flatMap((s) => s.instalments);
  const sum = (rows: InstalmentRow[]) => rows.reduce((n, i) => n + i.amount_cents, 0);
  const paid = sum(all.filter((i) => i.status === "paid"));
  const overdue = sum(all.filter((i) => i.overdue));
  const outstanding = sum(all.filter((i) => i.status === "due"));
  const withoutSchedule = students.filter((s) => s.status === "active" && s.instalments.length === 0).length;

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Fees" />
      <CoursePicker courses={courses} current={course} path="/tutor/fees" />
      <p className="-mt-4 max-w-3xl text-sm text-slate-600">
        The whole-course fee is paid in monthly instalments, owed whether or not the {ct.terms.learner} attends. {paymentsConfigured()
          ? `${ct.terms.learners[0].toUpperCase()}${ct.terms.learners.slice(1)} can pay online by card or mobile wallet; those payments are marked here automatically. Record other payments (bank transfer, cash) when you receive them.`
          : "There is no online payment yet: record payments here when you receive them (bank transfer, Juice, cash)."}{" "}
        Each paid instalment gets a receipt, and reminders go out 3 days before an instalment is due and weekly while it is overdue.
      </p>

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        <Stat label="Received" value={formatMoney(paid, course.currency)} />
        <Stat label="Overdue" value={formatMoney(overdue, course.currency)} warn={overdue > 0} />
        <Stat label="Still to come (incl. overdue)" value={formatMoney(outstanding, course.currency)} />
      </div>

      <Card>
        <h2 className="mb-3 font-semibold">Fee plan</h2>
        <form action={saveFeePlan} className="grid gap-3 sm:grid-cols-3">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium">Whole-course fee (Rs)<input name="fee_total" inputMode="decimal" required defaultValue={course.fee_total_cents ? course.fee_total_cents / 100 : ""} className={field} /></label>
          <label className="block text-sm font-medium">Monthly instalments<input name="instalment_count" type="number" min={1} max={24} required defaultValue={course.instalment_count ?? 10} className={field} /></label>
          <label className="block text-sm font-medium">First instalment due<input name="starts_on" type="date" required defaultValue={course.starts_on ?? ""} className={field} /></label>
          <div className="sm:col-span-3"><SubmitButton pending="Saving..." variant="secondary">Save fee plan</SubmitButton></div>
        </form>
        <p className="mt-3 text-xs text-slate-500">Changing the plan applies to students who join afterwards. Existing schedules stay as they are.</p>
        {planSet && withoutSchedule > 0 && (
          <form action={generateSchedules} className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
            <input type="hidden" name="course_id" value={course.id} />
            <SubmitButton pending="Creating...">Create schedules</SubmitButton>
            <span className="text-sm text-slate-600">{withoutSchedule} student{withoutSchedule > 1 ? "s have" : " has"} no instalment schedule yet.</span>
          </form>
        )}
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold capitalize">{ct.terms.learners}</h2>
        {students.length === 0 && <p className="text-sm text-slate-500">No {ct.terms.learners} enrolled yet.</p>}
        {students.map((s) => {
          const owed = s.instalments.filter((i) => i.overdue);
          return (
            <details key={s.enrolment_id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer items-center gap-4 px-5 py-3">
                <span className="flex-1">
                  <span className="font-medium">{s.name}</span> <span className="text-xs text-slate-500">{s.email}</span>
                </span>
                {s.instalments.length === 0 ? (
                  <span className="text-xs text-slate-500">No schedule</span>
                ) : (
                  <span className="text-xs text-slate-600">
                    {s.instalments.filter((i) => i.status === "paid").length} of {s.instalments.length} paid
                  </span>
                )}
                {owed.length > 0 && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs text-red-800">{owed.length} overdue</span>}
              </summary>
              {s.instalments.length > 0 && (
                <table className="w-full border-t border-slate-100 text-sm">
                  <tbody className="divide-y divide-slate-100">
                    {s.instalments.map((i) => (
                      <tr key={i.id}>
                        <td className="px-5 py-2 text-slate-500">#{i.number}</td>
                        <td className="px-3 py-2">{i.due_on}</td>
                        <td className="px-3 py-2">{formatMoney(i.amount_cents, course.currency)}</td>
                        <td className="px-3 py-2"><InstalmentStatus i={i} /></td>
                        <td className="px-3 py-2">
                          <form action={recordInstalment} className="flex items-center gap-2">
                            <input type="hidden" name="instalment_id" value={i.id} />
                            {i.status === "due" ? (
                              <>
                                <input name="ref" placeholder="Reference (optional)" className="w-40 rounded border border-slate-300 px-2 py-1 text-xs" />
                                <button name="action" value="paid" className="rounded bg-emerald-700 px-2 py-1 text-xs text-white">Mark paid</button>
                                <button name="action" value="waived" className="text-xs text-slate-600 underline">Waive</button>
                              </>
                            ) : (
                              <>
                                {i.provider_ref && <span className="text-xs text-slate-500">{i.provider_ref}</span>}
                                {i.status === "paid" && <Link href={`/receipts/${i.id}`} className="text-xs text-indigo-700 underline">Receipt</Link>}
                                <button name="action" value="undo" className="text-xs text-slate-600 underline">Undo</button>
                              </>
                            )}
                          </form>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </details>
          );
        })}
      </section>
    </div>
  );
}

function Stat({ label, value, warn = false }: { label: string; value: string; warn?: boolean }) {
  return (
    <Card>
      <p className={`text-2xl font-semibold ${warn ? "text-red-700" : ""}`}>{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
}
