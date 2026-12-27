import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { aiSpendByModel, listClassrooms, listPeople, ownerCourseOverview, ownerPerformance } from "@/lib/data";
import { canSeeVisFrench, courseIdsFor } from "@/lib/scope";
import { VisFrenchLink } from "@/components/vis-french";
import { requireUser } from "@/lib/auth";
import { courseType } from "@/content/course-types";
import { formatMoney } from "@/lib/billing";
import { paymentsToCheck } from "@/lib/plans";

export default async function OwnerHome() {
  const user = await requireUser("owner");
  const [courses, people, ai, perf, rooms] = await Promise.all([
    ownerCourseOverview(),
    listPeople(),
    aiSpendByModel(),
    ownerPerformance(),
    listClassrooms(courseIdsFor(user)),
  ]);
  const toCheck = paymentsToCheck();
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
      <PageTitle
        eyebrow={`Owner · ${user.name}`}
        title="Overview"
        actions={
          <>
            <Link href="/owner/people" className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">People and roles</Link>
            <Link href="/owner/courses/new" className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"><Icon name="plus" className="h-4 w-4" />New course</Link>
          </>
        }
      />

      {(waiting > 0 || sum("overdue_cents") > 0 || toCheck > 0) && (
        <section className="grid gap-3 sm:grid-cols-2">
          {toCheck > 0 && (
            <Link href="/owner/billing" className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-4 py-3 text-sm hover:border-sun-300">
              <Icon name="wallet" className="h-5 w-5 text-sun-600" />
              <span className="flex-1"><span className="font-semibold">{toCheck} {toCheck === 1 ? "plan payment" : "plan payments"}</span> to check.</span>
              <span className="text-ink-400">›</span>
            </Link>
          )}
          {waiting > 0 && (
            <Link href="/tutor" className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-4 py-3 text-sm hover:border-sun-300">
              <Icon name="inbox" className="h-5 w-5 text-sun-600" />
              <span className="flex-1"><span className="font-semibold">{waiting} {waiting === 1 ? "answer is" : "answers are"}</span> waiting for tutor review across all courses.</span>
              <span className="text-ink-400">›</span>
            </Link>
          )}
          {sum("overdue_cents") > 0 && (
            <Link href="/tutor/fees" className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm hover:border-red-300">
              <Icon name="alert" className="h-5 w-5 text-red-600" />
              <span className="flex-1"><span className="font-semibold">{formatMoney(sum("overdue_cents"))}</span> in fees is overdue.</span>
              <span className="text-ink-400">›</span>
            </Link>
          )}
        </section>
      )}

      {canSeeVisFrench(user) && <VisFrenchLink />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Stat icon="wallet" label="Fees received" value={formatMoney(sum("received_cents"))} note={`${formatMoney(sum("outstanding_cents"))} still to come`} />
        <Stat icon="users" label="Learners" value={String(learners)} note={`${k.active_7d} active in the last 7 days`} />
        <Stat icon="layers" label="Active courses" value={String(active.length)} note={`${tutors} ${tutors === 1 ? "tutor" : "tutors"}`} />
      </div>

      <section className="space-y-4">
        <h2 className="text-base font-semibold">Learning performance</h2>
        <Card className="grid grid-cols-2 gap-y-4 p-0 py-4 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x lg:divide-ink-100">
          <Metric label="Active (7 days)" value={String(k.active_7d)} />
          <Metric label="Answers (30 days)" value={String(k.answers_30d)} />
          <Metric label="Average mark" value={k.avg_mark != null ? `${Math.round(k.avg_mark)}/100` : "–"} />
          <Metric label="Answers at 50+" value={k.pass_rate != null ? `${Math.round(k.pass_rate)}%` : "–"} />
          <Metric label="Feedback turnaround" value={k.turnaround_hours != null ? formatHours(k.turnaround_hours) : "–"} />
          <Metric label="Mocks sat (30 days)" value={String(k.mocks_30d)} />
        </Card>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card>
            <h3 className="font-semibold">Answers per week</h3>
            <p className="text-xs text-slate-500">Last 8 weeks, this week on the right</p>
            <div className="mt-4 flex h-32 items-end gap-2" role="img" aria-label={`Answers per week: ${perf.trend.join(", ")}`}>
              {perf.trend.map((n, i) => (
                <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-xs text-slate-500">{n}</span>
                  <div className={`w-full rounded-t ${i === 7 ? "bg-brand-600" : "bg-brand-200"}`} style={{ height: `${Math.max(2, (n / maxWeek) * 96)}px` }} />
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
        <h2 className="text-base font-semibold">Tutors</h2>
        {perf.tutors.length === 0 ? (
          <p className="text-sm text-slate-500">No tutor is assigned to a course yet. Assign one on each course.</p>
        ) : (
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-ink-100 bg-ink-50 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
                <tr>
                  <th className="px-5 py-3">Tutor</th>
                  <th className="px-3 py-3">Courses</th>
                  <th className="px-3 py-3">Learners</th>
                  <th className="px-3 py-3">Feedback sent (30 days)</th>
                  <th className="px-3 py-3">Waiting</th>
                  <th className="px-3 py-3">Turnaround</th>
                  <th className="px-3 py-3">Mins / script</th>
                  <th className="px-3 py-3">Learners&apos; average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {perf.tutors.map((t) => (
                  <tr key={t.id}>
                    <td className="px-5 py-3 font-medium">{t.name}</td>
                    <td className="px-3 py-3">{t.courses}</td>
                    <td className="px-3 py-3">{t.learners}</td>
                    <td className="px-3 py-3">{t.released_30d}</td>
                    <td className={`px-3 py-2 ${t.waiting > 10 ? "font-medium text-amber-700" : ""}`}>{t.waiting}</td>
                    <td className="px-3 py-3">{t.turnaround_hours != null ? formatHours(t.turnaround_hours) : "–"}</td>
                    <td className="px-3 py-3">{t.avg_review_seconds ? (t.avg_review_seconds / 60).toFixed(1) : "–"}</td>
                    <td className="px-3 py-3">{t.avg_mark != null ? `${Math.round(t.avg_mark)}/100` : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </section>

      {rooms.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold">Classrooms</h2>
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-ink-100 bg-ink-50 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
                <tr>
                  <th className="px-5 py-3">Classroom</th>
                  <th className="px-3 py-3">Learners</th>
                  <th className="px-3 py-3">Answers (30 days)</th>
                  <th className="px-3 py-3">Average mark</th>
                  <th className="px-3 py-3">Waiting</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rooms.map((r) => (
                  <tr key={r.id} className={r.status === "archived" ? "text-slate-400" : ""}>
                    <td className="px-5 py-3">
                      <Link href={`/tutor/classrooms/${r.id}`} className="font-medium hover:underline">{r.name}</Link>
                      <p className="text-xs text-slate-500">{r.course_title}</p>
                    </td>
                    <td className="px-3 py-3">{r.members}</td>
                    <td className="px-3 py-3">{r.answers_30d}</td>
                    <td className="px-3 py-3">{r.avg_mark != null ? `${Math.round(r.avg_mark)}/100` : "–"}</td>
                    <td className="px-3 py-3">{r.waiting}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Courses</h2>
          <Link href="/owner/courses/new" className="text-sm font-semibold text-brand-700 hover:underline">New course →</Link>
        </div>
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="border-b border-ink-100 bg-ink-50 text-left text-xs font-semibold uppercase tracking-wide text-ink-500">
              <tr>
                <th className="px-5 py-3">Course</th>
                <th className="px-3 py-3">Tutor</th>
                <th className="px-3 py-3">Join code</th>
                <th className="px-3 py-3">Learners</th>
                <th className="px-3 py-3">Answers (30 days)</th>
                <th className="px-3 py-3">Waiting</th>
                <th className="px-3 py-3">Mins / script</th>
                <th className="px-3 py-3">Received</th>
                <th className="px-3 py-3">Overdue</th>
                <th className="px-3 py-3">Assistant (month)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courses.map((c) => (
                <tr key={c.id} className={c.status === "archived" ? "text-slate-400" : ""}>
                  <td className="px-5 py-3">
                    <Link href={`/owner/courses/${c.id}`} className="font-medium hover:underline">{c.title}</Link>
                    <p className="text-xs text-slate-500">{courseType(c.course_type).name}{c.status === "archived" ? " · archived" : ""}</p>
                  </td>
                  <td className="px-3 py-3">{c.tutor_name ?? <span className="text-amber-700">Any tutor</span>}</td>
                  <td className="px-3 py-3 font-mono text-xs">{c.signup_code ?? "–"}</td>
                  <td className="px-3 py-3">{c.learners}</td>
                  <td className="px-3 py-3">{c.answers_30d}</td>
                  <td className="px-3 py-3">{c.waiting}</td>
                  <td className="px-3 py-3">{c.avg_review_seconds ? (c.avg_review_seconds / 60).toFixed(1) : "–"}</td>
                  <td className="px-3 py-3">{formatMoney(c.received_cents, c.currency)}</td>
                  <td className={`px-3 py-2 ${c.overdue_cents ? "font-medium text-red-700" : ""}`}>{formatMoney(c.overdue_cents, c.currency)}</td>
                  <td className="px-3 py-3">US${c.ai_usd_month.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-baseline justify-between gap-3"><h2 className="font-semibold">Marking assistant use this month</h2><span className="text-lg font-bold">US${aiTotal.toFixed(2)}</span></div>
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
          <ul className="mt-2 space-y-2 text-sm text-ink-600">
            <li><Link href="/owner/people" className="font-semibold text-brand-700 hover:underline">People and roles</Link>: make someone a tutor, reset a password.</li>
            <li><Link href="/tutor" className="font-semibold text-brand-700 hover:underline">Tutor view</Link>: mark, edit content and record fees for any course.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

function Stat({ icon, label, value, note }: { icon: string; label: string; value: string; note?: string }) {
  return (
    <Card>
      <div className="flex items-center gap-2 text-sm text-ink-500">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name={icon} className="h-4 w-4" /></span>
        {label}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
      {note && <p className="mt-1 text-xs text-ink-500">{note}</p>}
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5">
      <p className="text-xs text-ink-500">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  );
}

function formatHours(h: number): string {
  return h < 48 ? `${Math.round(h)} h` : `${(h / 24).toFixed(1)} days`;
}
