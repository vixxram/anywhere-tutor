import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { aiSpendByModel, listPeople, ownerCourseOverview } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";

export default async function OwnerHome() {
  const user = await requireUser("owner");
  const [courses, people, ai] = await Promise.all([ownerCourseOverview(), listPeople(), aiSpendByModel()]);
  const active = courses.filter((c) => c.status === "active");
  const sum = (k: "received_cents" | "overdue_cents" | "outstanding_cents") => active.reduce((n, c) => n + c[k], 0);
  const learners = people.filter((p) => p.role === "student").length;
  const tutors = people.filter((p) => p.role === "tutor").length;
  const aiTotal = ai.reduce((n, r) => n + r.usd, 0);
  const waiting = active.reduce((n, c) => n + c.waiting, 0);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Owner · ${user.name}`} title="Business overview" />

      <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Active courses" value={String(active.length)} />
        <Stat label="Learners" value={String(learners)} />
        <Stat label="Tutors" value={String(tutors)} />
        <Stat label="Fees received" value={formatMoney(sum("received_cents"))} />
        <Stat label="Overdue" value={formatMoney(sum("overdue_cents"))} warn={sum("overdue_cents") > 0} />
        <Stat label="AI cost this month" value={`US$${aiTotal.toFixed(2)}`} />
      </div>
      {waiting > 0 && <p className="text-sm text-stone-600">{waiting} {waiting === 1 ? "answer is" : "answers are"} waiting for tutor review across all courses.</p>}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Courses</h2>
          <Link href="/owner/courses/new" className="rounded-lg bg-indigo-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-800">New course</Link>
        </div>
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-stone-500">
              <tr>
                <th className="px-5 py-2">Course</th>
                <th className="px-3 py-2">Tutor</th>
                <th className="px-3 py-2">Join code</th>
                <th className="px-3 py-2">Learners</th>
                <th className="px-3 py-2">Answers (30 days)</th>
                <th className="px-3 py-2">Waiting</th>
                <th className="px-3 py-2">Mins / script</th>
                <th className="px-3 py-2">Received</th>
                <th className="px-3 py-2">Overdue</th>
                <th className="px-3 py-2">AI (month)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {courses.map((c) => (
                <tr key={c.id} className={c.status === "archived" ? "text-stone-400" : ""}>
                  <td className="px-5 py-2">
                    <Link href={`/owner/courses/${c.id}`} className="font-medium hover:underline">{c.title}</Link>
                    <p className="text-xs text-stone-500">{courseType(c.course_type).name}{c.status === "archived" ? " · archived" : ""}</p>
                  </td>
                  <td className="px-3 py-2">{c.tutor_name ?? <span className="text-amber-700">Any tutor</span>}</td>
                  <td className="px-3 py-2 font-mono text-xs">{c.signup_code ?? "–"}</td>
                  <td className="px-3 py-2">{c.learners}</td>
                  <td className="px-3 py-2">{c.answers_30d}</td>
                  <td className="px-3 py-2">{c.waiting}</td>
                  <td className="px-3 py-2">{c.avg_review_seconds ? (c.avg_review_seconds / 60).toFixed(1) : "–"}</td>
                  <td className="px-3 py-2">{formatMoney(c.received_cents, c.currency)}</td>
                  <td className={`px-3 py-2 ${c.overdue_cents ? "font-medium text-red-700" : ""}`}>{formatMoney(c.overdue_cents, c.currency)}</td>
                  <td className="px-3 py-2">US${c.ai_usd_month.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">AI use this month</h2>
          {ai.length === 0 ? (
            <p className="mt-2 text-sm text-stone-500">No AI calls yet this month.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {ai.map((r) => (
                <li key={`${r.task}-${r.model}`} className="flex justify-between gap-3">
                  <span className="capitalize">{r.task} <span className="text-xs text-stone-500">{r.model}</span></span>
                  <span>{r.calls} calls · US${r.usd.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <h2 className="font-semibold">Quick links</h2>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/owner/people" className="text-indigo-700 underline">People and roles</Link>: make someone a tutor, reset a password.</li>
            <li><Link href="/tutor" className="text-indigo-700 underline">Tutor view</Link>: mark, edit content and record fees for any course.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Stat({ label, value, warn = false }: { label: string; value: string; warn?: boolean }) {
  return (
    <Card>
      <p className={`text-xl font-semibold ${warn ? "text-red-700" : ""}`}>{value}</p>
      <p className="text-sm text-stone-500">{label}</p>
    </Card>
  );
}
