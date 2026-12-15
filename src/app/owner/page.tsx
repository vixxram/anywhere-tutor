import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { aiSpendByModel, listClassrooms, listPeople, ownerCourseOverview, ownerPerformance } from "@/lib/data";
import { courseIdsFor } from "@/lib/scope";
import { requireUser } from "@/lib/auth";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";

export default async function OwnerHome() {
  const user = await requireUser("owner");
  const [courses, people, ai, perf, rooms] = await Promise.all([
    ownerCourseOverview(),
    listPeople(),
    aiSpendByModel(),
    ownerPerformance(),
    listClassrooms(courseIdsFor(user)),
  ]);
  const k = perf.kpis;
  const maxWeek = Math.max(1, ...perf.trend);
  const active = courses.filter((c) => c.status === "active");
  const sum = (k: "received_cents" | "overdue_cents" | "outstanding_cents") => active.reduce((n, c) => n + c[k], 0);
  const learners = people.filter((p) => p.role === "student").length;
  const tutors = people.filter((p) => p.role === "tutor").length;
  const aiTotal = ai.reduce((n, r) => n + r.usd, 0);
  const waiting = active.reduce((n, c) => n + c.waiting, 0);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Owner · ${user.name}`} title="Owner dashboard" />

      <div className="stat-grid grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Active courses" value={String(active.length)} />
        <Stat label="Learners" value={String(learners)} />
        <Stat label="Tutors" value={String(tutors)} />
        <Stat label="Fees received" value={formatMoney(sum("received_cents"))} />
        <Stat label="Overdue" value={formatMoney(sum("overdue_cents"))} warn={sum("overdue_cents") > 0} />
        <Stat label="Marking assistant cost (month)" value={`US$${aiTotal.toFixed(2)}`} />
      </div>
      {waiting > 0 && <p className="text-sm text-slate-600">{waiting} {waiting === 1 ? "answer is" : "answers are"} waiting for tutor review across all courses.</p>}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Learning performance</h2>
        <div className="stat-grid grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          <Stat label="Learners active (7 days)" value={String(k.active_7d)} />
          <Stat label="Answers (30 days)" value={String(k.answers_30d)} />
          <Stat label="Average mark" value={k.avg_mark != null ? `${Math.round(k.avg_mark)}/100` : "–"} />
          <Stat label="Answers at 50+ marks" value={k.pass_rate != null ? `${Math.round(k.pass_rate)}%` : "–"} />
          <Stat label="Feedback turnaround" value={k.turnaround_hours != null ? formatHours(k.turnaround_hours) : "–"} />
          <Stat label="Mock exams sat (30 days)" value={String(k.mocks_30d)} />
        </div>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card>
            <h3 className="font-semibold">Answers per week</h3>
            <p className="text-xs text-slate-500">Last 8 weeks, this week on the right</p>
            <div className="mt-4 flex h-32 items-end gap-2" role="img" aria-label={`Answers per week: ${perf.trend.join(", ")}`}>
              {perf.trend.map((n, i) => (
                <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-xs text-slate-500">{n}</span>
                  <div className={`w-full rounded-t ${i === 7 ? "bg-indigo-600" : "bg-indigo-300"}`} style={{ height: `${Math.max(2, (n / maxWeek) * 96)}px` }} />
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h3 className="font-semibold">Learners gone quiet</h3>
            <p className="text-xs text-slate-500">Enrolled, but no answer in the last 14 days</p>
            {perf.quiet.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">Everyone has been active.</p>
            ) : (
              <ul className="mt-2 divide-y divide-slate-100 text-sm">
                {perf.quiet.map((q) => (
                  <li key={`${q.id}-${q.course_title}`} className="flex justify-between gap-3 py-1.5">
                    <span>{q.name} <span className="text-xs text-slate-500">{q.course_title}</span></span>
                    <span className="text-slate-500">{q.last_answer ? `last ${q.last_answer.slice(0, 10)}` : "never answered"}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Tutors</h2>
        {perf.tutors.length === 0 ? (
          <p className="text-sm text-slate-500">No tutor is assigned to a course yet. Assign one on each course.</p>
        ) : (
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-2">Tutor</th>
                  <th className="px-3 py-2">Courses</th>
                  <th className="px-3 py-2">Learners</th>
                  <th className="px-3 py-2">Feedback sent (30 days)</th>
                  <th className="px-3 py-2">Waiting</th>
                  <th className="px-3 py-2">Turnaround</th>
                  <th className="px-3 py-2">Mins / script</th>
                  <th className="px-3 py-2">Learners&apos; average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {perf.tutors.map((t) => (
                  <tr key={t.id}>
                    <td className="px-5 py-2 font-medium">{t.name}</td>
                    <td className="px-3 py-2">{t.courses}</td>
                    <td className="px-3 py-2">{t.learners}</td>
                    <td className="px-3 py-2">{t.released_30d}</td>
                    <td className={`px-3 py-2 ${t.waiting > 10 ? "font-medium text-amber-700" : ""}`}>{t.waiting}</td>
                    <td className="px-3 py-2">{t.turnaround_hours != null ? formatHours(t.turnaround_hours) : "–"}</td>
                    <td className="px-3 py-2">{t.avg_review_seconds ? (t.avg_review_seconds / 60).toFixed(1) : "–"}</td>
                    <td className="px-3 py-2">{t.avg_mark != null ? `${Math.round(t.avg_mark)}/100` : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </section>

      {rooms.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Classrooms</h2>
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-2">Classroom</th>
                  <th className="px-3 py-2">Learners</th>
                  <th className="px-3 py-2">Answers (30 days)</th>
                  <th className="px-3 py-2">Average mark</th>
                  <th className="px-3 py-2">Waiting</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rooms.map((r) => (
                  <tr key={r.id} className={r.status === "archived" ? "text-slate-400" : ""}>
                    <td className="px-5 py-2">
                      <Link href={`/tutor/classrooms/${r.id}`} className="font-medium hover:underline">{r.name}</Link>
                      <p className="text-xs text-slate-500">{r.course_title}</p>
                    </td>
                    <td className="px-3 py-2">{r.members}</td>
                    <td className="px-3 py-2">{r.answers_30d}</td>
                    <td className="px-3 py-2">{r.avg_mark != null ? `${Math.round(r.avg_mark)}/100` : "–"}</td>
                    <td className="px-3 py-2">{r.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Courses</h2>
          <Link href="/owner/courses/new" className="rounded-lg bg-indigo-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-800">New course</Link>
        </div>
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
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
                <th className="px-3 py-2">Assistant (month)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((c) => (
                <tr key={c.id} className={c.status === "archived" ? "text-slate-400" : ""}>
                  <td className="px-5 py-2">
                    <Link href={`/owner/courses/${c.id}`} className="font-medium hover:underline">{c.title}</Link>
                    <p className="text-xs text-slate-500">{courseType(c.course_type).name}{c.status === "archived" ? " · archived" : ""}</p>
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
          <h2 className="font-semibold">Marking assistant use this month</h2>
          {ai.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500">Not used yet this month.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm">
              {ai.map((r) => (
                <li key={`${r.task}-${r.model}`} className="flex justify-between gap-3">
                  <span className="capitalize">{r.task} <span className="text-xs text-slate-500">{r.model}</span></span>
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
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
}

function formatHours(h: number): string {
  return h < 48 ? `${Math.round(h)} h` : `${(h / 24).toFixed(1)} days`;
}
