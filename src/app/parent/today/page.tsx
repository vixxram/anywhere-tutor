import Link from "next/link";
import { connection } from "next/server";
import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { learnTogether } from "@/app/homeschool-actions";
import { requireUser } from "@/lib/auth";
import { managedChildren } from "@/lib/scope";
import { hasSteps, kidOverview } from "@/lib/data";
import { mustLearnWithParent } from "@/lib/homeschool";
import { planDay } from "@/lib/day-plan";
import { formatMinutes } from "@/content/homeschool/timing";
import { SUBJECTS, TODAY_TEXT } from "@/content/homeschool";
import type { SubjectId } from "@/content/homeschool/types";

export const metadata = { title: "Plan today" };

const DEFAULT_MINUTES = 60;

/** Suggested lessons for today, from the child's progress and the time the family has. */
export default async function PlanToday({ searchParams }: PageProps<"/parent/today">) {
  const user = await requireUser("parent");
  await connection();
  const children = managedChildren(user.id);
  if (children.length === 0) {
    return (
      <div className="space-y-6">
        <PageTitle title={TODAY_TEXT.title} />
        <p className="text-sm text-ink-500">No child yet. <Link href="/parent/school" className="font-semibold text-brand-700 underline">Add a child</Link> to start.</p>
      </div>
    );
  }
  const sp = await searchParams;
  const child = children.find((c) => c.id === Number(sp.child)) ?? children[0];
  const asked = Number(sp.minutes);
  const minutes = TODAY_TEXT.minutes.includes(asked) ? asked : DEFAULT_MINUTES;
  const withParent = mustLearnWithParent(child.birth_date);
  const overview = await kidOverview(child.id);
  const items = planDay(overview.subjects, minutes, { withParent });
  const childTotal = items.reduce((n, i) => n + i.minutes, 0);
  const parentTotal = items.reduce((n, i) => n + i.parentMinutes, 0);
  const allDone = overview.subjects.length > 0 && overview.subjects.every((s) => s.lessons.every((l) => l.done));
  const href = (c: number, m: number) => `/parent/today?child=${c}&minutes=${m}`;

  return (
    <div className="space-y-6">
      <PageTitle eyebrow={TODAY_TEXT.nav} title={TODAY_TEXT.title} />
      <p className="-mt-3 max-w-3xl text-ink-600">{TODAY_TEXT.intro}</p>

      <Card className="space-y-4">
        {children.length > 1 && (
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{TODAY_TEXT.forChild}</p>
            <nav className="mt-2 flex flex-wrap gap-2" aria-label={TODAY_TEXT.forChild}>
              {children.map((c) => (
                <Link key={c.id} href={href(c.id, minutes)} aria-current={c.id === child.id ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${c.id === child.id ? "bg-brand-700 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`}>
                  {c.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{TODAY_TEXT.howLong}</p>
          <nav className="mt-2 flex flex-wrap gap-2" aria-label={TODAY_TEXT.howLong}>
            {TODAY_TEXT.minutes.map((m) => (
              <Link key={m} href={href(child.id, m)} aria-current={m === minutes ? "page" : undefined}
                className={`min-w-16 rounded-full px-4 py-2 text-center text-sm font-semibold ${m === minutes ? "bg-sun-500 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`}>
                {TODAY_TEXT.minutesLabel(m)}
              </Link>
            ))}
          </nav>
        </div>
      </Card>

      {overview.subjects.length === 0 ? (
        <p className="text-sm text-ink-500">{TODAY_TEXT.noSubjects} <Link href="/parent/school" className="font-semibold text-brand-700 underline">Home school</Link>{hasSteps(child.id) && <> · <Link href={`/parent/prof-lakaz?child=${child.id}`} className="font-semibold text-brand-700 underline">Prof Lakaz</Link></>}</p>
      ) : allDone ? (
        <p className="text-sm text-ink-500">{TODAY_TEXT.nothing}</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-ink-500">{TODAY_TEXT.tooShort}</p>
      ) : (
        <>
          <p className="flex items-center gap-2 rounded-xl bg-brand-50 px-5 py-4 font-semibold text-brand-900">
            <Icon name="clock" className="h-5 w-5 shrink-0" />
            {TODAY_TEXT.summary(child.name, formatMinutes(childTotal), formatMinutes(parentTotal))}
          </p>
          <ol className="space-y-3">
            {items.map((i, n) => {
              const subj = SUBJECTS[i.subject as SubjectId];
              const reason = i.kind === "continue" ? TODAY_TEXT.reasonContinue(i.spent ?? 0) : i.kind === "review" ? TODAY_TEXT.reasonReview(i.score ?? 0) : TODAY_TEXT.reasonNext(i.idleDays);
              return (
                <li key={i.lesson.id}>
                  <Card className="flex flex-wrap items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-100 font-bold text-ink-600">{n + 1}</span>
                    <span className={`rounded-lg p-2 ${subj?.colour ?? "bg-ink-50"}`}><Icon name={subj?.icon ?? "book"} className="h-5 w-5" /></span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{TODAY_TEXT.kind[i.kind]} · {subj?.name ?? i.subject}</p>
                      <p className="font-semibold">{i.lesson.title}</p>
                      <p className="text-sm text-ink-500">{reason}</p>
                      {i.part && <p className="mt-1 text-sm font-medium text-sun-800">{TODAY_TEXT.part}</p>}
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-bold text-ink-900">{formatMinutes(i.minutes)}</p>
                      <p className="text-ink-500">{TODAY_TEXT.youTime(formatMinutes(i.parentMinutes))}</p>
                    </div>
                    {withParent && (
                      <form action={learnTogether}>
                        <input type="hidden" name="child_id" value={child.id} />
                        <input type="hidden" name="topic_id" value={i.lesson.id} />
                        <SubmitButton pending="Opening..." variant="secondary">{TODAY_TEXT.open}</SubmitButton>
                      </form>
                    )}
                  </Card>
                </li>
              );
            })}
          </ol>
          <p className="text-sm text-ink-500">{items.length > 1 ? `${TODAY_TEXT.breakTip} ` : ""}{withParent ? "" : TODAY_TEXT.alone(child.name)}</p>
        </>
      )}
    </div>
  );
}
