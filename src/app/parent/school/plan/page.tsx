import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { requireUser } from "@/lib/auth";
import { stageForGrade, TERMS, YEAR_PLANS, yearPlan } from "@/content/homeschool/index";
import { HOME_SCHOOL_TEXT, SUBJECTS, TIME_TEXT } from "@/content/homeschool";
import { formatMinutes, lessonTime, sizeOf } from "@/content/homeschool/timing";

export const metadata = { title: "Year plan" };

/** A grade's full school year, subject by subject and term by term. */
export default async function YearPlanPage({ searchParams }: PageProps<"/parent/school/plan">) {
  await requireUser("parent");
  const g = Number((await searchParams).grade);
  if (!Number.isInteger(g) || !YEAR_PLANS[g]) notFound();
  const stage = stageForGrade(g);
  const subjects = stage?.subjects.map((s) => s.id).filter((id) => YEAR_PLANS[g][id]) ?? [];
  const grades = Object.keys(YEAR_PLANS).map(Number);
  return (
    <div className="space-y-6">
      <Link href="/parent/school" className="text-sm font-semibold text-ink-500 hover:text-ink-800">← {HOME_SCHOOL_TEXT.title}</Link>
      <PageTitle eyebrow={stage ? `${stage.name} · ages ${stage.ages}` : undefined} title={HOME_SCHOOL_TEXT.yearPlanTitle(g)} />
      <p className="-mt-3 max-w-3xl text-ink-600">{HOME_SCHOOL_TEXT.yearPlanIntro}</p>
      {stage && <p className="text-sm text-ink-500">Leads to: {stage.milestone}</p>}
      <p className="flex max-w-3xl gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-900"><Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0" />{TIME_TEXT.explain}</p>
      <nav aria-label="Grades" className="flex flex-wrap gap-2">
        {grades.map((x) => (
          <Link key={x} href={`/parent/school/plan?grade=${x}`} aria-current={x === g ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${x === g ? "bg-brand-700 text-white" : "bg-white text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50"}`}>
            Grade {x}
          </Link>
        ))}
      </nav>
      {subjects.map((id) => {
        const plan = yearPlan(g, id);
        const ready = plan.filter((u) => u.lesson).length;
        const times = new Map(plan.flatMap((u) => (u.lesson ? [[u.id, lessonTime(sizeOf(u.lesson, id))] as const] : [])));
        const childYear = [...times.values()].reduce((n, t) => n + t.child, 0);
        const parentYear = [...times.values()].reduce((n, t) => n + t.parent, 0);
        return (
          <Card key={id} className="scroll-mt-24">
            <h2 id={id} className="flex flex-wrap items-center gap-2 text-lg font-semibold">
              <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${SUBJECTS[id].colour}`}><Icon name={SUBJECTS[id].icon} className="h-4 w-4" /></span>
              {SUBJECTS[id].name}
              <span className="ml-auto text-sm font-normal text-ink-500">{ready} of {plan.length} units ready</span>
            </h2>
            {childYear > 0 && <p className="mt-1 text-sm text-ink-500">{TIME_TEXT.yearTotal(formatMinutes(childYear), formatMinutes(parentYear))}</p>}
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {([1, 2, 3] as const).map((term) => (
                <div key={term}>
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{TERMS[term]}</p>
                  <ol className="mt-2 space-y-1.5 text-sm">
                    {plan.filter((u) => u.term === term).map((u) => (
                      <li key={u.id} className="flex items-start gap-2">
                        <span className={`mt-0.5 shrink-0 rounded px-1.5 text-[11px] font-semibold ${u.lesson ? "bg-emerald-50 text-emerald-700" : "bg-ink-50 text-ink-400"}`}>
                          {u.lesson ? HOME_SCHOOL_TEXT.ready : HOME_SCHOOL_TEXT.comingSoon}
                        </span>
                        <span className={u.lesson ? "" : "text-ink-500"}>
                          {u.lesson?.title ?? u.title}
                          {times.get(u.id) && (
                            <span className="block text-xs text-ink-500">
                              {TIME_TEXT.child(formatMinutes(times.get(u.id)!.child))} · {TIME_TEXT.you(formatMinutes(times.get(u.id)!.parent))}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
