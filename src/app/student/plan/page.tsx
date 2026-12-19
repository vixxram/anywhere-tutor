import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { CARRIED_TEXT } from "@/content/learning";
import { SubmitButton } from "@/components/submit-button";
import { saveStudyPlan, toggleTopicDone } from "@/app/actions";
import { listCourses, studyPlanData } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { buildPlan } from "@/lib/plan";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Study plan" };

const field = "mt-1 rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function StudyPlan() {
  const user = await requireUser("student");
  const courseIds = courseIdsFor(user);
  const [courses, data] = await Promise.all([listCourses(courseIds), studyPlanData(user.id, courseIds)]);

  return (
    <div className="space-y-10">
      <PageTitle title="Your study plan" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-500">{CARRIED_TEXT.planHelp}</p>
      {courses.length === 0 && <p className="text-sm text-slate-600">Join a course first.</p>}
      {courses.map((c) => {
        const ct = courseType(c.course_type);
        const mine = data.plans.get(c.id);
        const examOn = mine?.exam_on ?? c.exam_on;
        const revision = mine?.revision_weeks ?? 2;
        const topics = data.topics.filter((t) => t.course_id === c.id);
        const plan = examOn ? buildPlan(examOn, revision, topics) : null;
        const done = topics.filter((t) => t.done_at).length;
        return (
          <section key={c.id} className="space-y-4">
            <h2 className="text-xl font-semibold">{c.title}</h2>
            {plan && (
              <Card className="brand-gradient flex flex-wrap items-center gap-6 border-0 text-white">
                <div>
                  <p className="text-5xl font-extrabold">{Math.max(plan.daysLeft, 0)}</p>
                  <p className="text-sm opacity-90">{plan.daysLeft === 1 ? "day" : "days"} to your exam ({examOn})</p>
                </div>
                <div className="min-w-48 flex-1">
                  <p className="text-sm font-medium">{done} of {topics.length} {ct.terms.topics} covered</p>
                  <div className="mt-1 h-2 rounded-full bg-white/30"><div className="h-2 rounded-full bg-white" style={{ width: `${topics.length ? (done / topics.length) * 100 : 0}%` }} /></div>
                  {plan.daysLeft > 0 && plan.perWeek > 0 && <p className="mt-2 text-sm opacity-90">Aim for {plan.perWeek} {plan.perWeek === 1 ? ct.terms.topic : ct.terms.topics} a week, then {revision} {revision === 1 ? "week" : "weeks"} of revision.</p>}
                </div>
              </Card>
            )}

            <form action={saveStudyPlan} className="flex flex-wrap items-end gap-3 text-sm">
              <input type="hidden" name="course_id" value={c.id} />
              <label className="font-medium">My exam date<input name="exam_on" type="date" required defaultValue={examOn ?? ""} className={`${field} ml-2`} /></label>
              <label className="font-medium">Revision weeks before it<input name="revision_weeks" type="number" min={0} max={12} defaultValue={revision} className={`${field} ml-2 w-20`} /></label>
              <SubmitButton pending="Saving..." variant="secondary">{mine ? "Update plan" : "Make my plan"}</SubmitButton>
            </form>

            {plan && plan.daysLeft < 0 && <p className="text-sm text-slate-600">This exam date has passed. Set your next exam date to make a new plan.</p>}

            {plan && plan.daysLeft >= 0 && (
              <div className="grid gap-3 md:grid-cols-2">
                {plan.weeks.map((w, i) => (
                  <Card key={w.start} className={i === 0 ? "border-indigo-300 ring-2 ring-indigo-100" : ""}>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{i === 0 ? "This week" : `Week of ${w.start}`}</p>
                    {w.revision ? (
                      <p className="mt-1 text-sm">Revision: go back over your weakest {ct.terms.topics}, sit a <Link href="/student/mocks" className="text-indigo-700 underline">mock exam</Link> and redo the <Link href="/student/quizzes" className="text-indigo-700 underline">quizzes</Link>.</p>
                    ) : w.topics.length === 0 ? (
                      <p className="mt-1 text-sm text-slate-500">Catch up or get ahead.</p>
                    ) : (
                      <ul className="mt-1 space-y-1 text-sm">
                        {w.topics.map((t) => <li key={t.id}><Link href={`/student/topics/${t.id}`} className="text-indigo-700 underline">{t.title}</Link></li>)}
                      </ul>
                    )}
                  </Card>
                ))}
              </div>
            )}

            {topics.length > 0 && (
              <details className="rounded-xl border border-slate-200 bg-white">
                <summary className="cursor-pointer px-5 py-3 text-sm font-medium">Tick off {ct.terms.topics} you have covered ({done}/{topics.length})</summary>
                <ul className="divide-y divide-slate-100 border-t border-slate-100">
                  {topics.map((t) => (
                    <li key={t.id} className="flex items-center gap-3 px-5 py-2 text-sm">
                      <form action={toggleTopicDone}>
                        <input type="hidden" name="topic_id" value={t.id} />
                        <input type="hidden" name="done" value={t.done_at ? "0" : "1"} />
                        <button aria-label={t.done_at ? `Mark ${t.title} not covered` : `Mark ${t.title} covered`} className={`flex h-5 w-5 items-center justify-center rounded border text-xs ${t.done_at ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-400"}`}>{t.done_at ? "✓" : ""}</button>
                      </form>
                      <span className={`flex-1 ${t.done_at ? "text-slate-400 line-through" : ""}`}>{t.title}</span>
                      <span className="text-xs text-slate-500">{t.answered} answered{t.quizzes ? ` · ${t.quizzes} quiz tries` : ""}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        );
      })}
    </div>
  );
}
