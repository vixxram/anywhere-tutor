import { redirect } from "next/navigation";
import { PlayLinks, TodaySheets, todayLine, WeekDots } from "@/components/steps/today";
import { CHILD_TEXT } from "@/content/steps/text";
import { requireUser } from "@/lib/auth";
import { stepsToday } from "@/lib/steps";

export const metadata = { title: CHILD_TEXT.title };

export default async function ChildSteps() {
  const user = await requireUser("student");
  const t = await stepsToday(user.id);
  if (!t) redirect("/student");
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="space-y-4 rounded-3xl bg-gradient-to-br from-brand-600 via-sky-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{CHILD_TEXT.title}</h1>
          <p className="mt-1 text-lg">{todayLine(t)}</p>
        </div>
        <WeekDots days={t.streakDays} />
        <p className="text-sm font-bold">⭐ {t.stars} · {CHILD_TEXT.sheets(t.sheets)}</p>
      </section>
      <TodaySheets t={t} />
      <PlayLinks t={t} />
    </div>
  );
}
