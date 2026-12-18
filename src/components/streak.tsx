import { Card } from "./ui";
import { Icon } from "./icons";
import { SubmitButton } from "./submit-button";
import { saveWeeklyGoal } from "@/app/actions";
import { MASTERY, STREAK_TEXT, type MasteryLevel } from "@/content/learning";
import type { studyStreak } from "@/lib/data";

type Streak = Awaited<ReturnType<typeof studyStreak>>;
const DAY_LETTERS = ["M", "T", "W", "T", "F", "S", "S"];

/** Duolingo-style streak with this week's study days and the weekly goal. */
export function StreakCard({ s }: { s: Streak }) {
  const met = s.weekDone >= s.goal;
  return (
    <Card>
      <div className="flex items-center gap-3">
        <span className={`rounded-full p-2 ${s.current > 0 ? "bg-sun-100 text-sun-700" : "bg-ink-100 text-ink-400"}`}><Icon name="flame" className="h-6 w-6" /></span>
        <div>
          <p className="text-2xl font-bold leading-none">{s.current} <span className="text-sm font-medium text-ink-500">day streak</span></p>
          <p className="mt-1 text-xs text-ink-500">{s.current === 0 ? STREAK_TEXT.none : s.studiedToday ? STREAK_TEXT.done : STREAK_TEXT.keep}</p>
        </div>
      </div>
      <div className="mt-4 flex justify-between">
        {s.week.map((w, i) => (
          <div key={w.day} className="flex flex-col items-center gap-1" title={w.day}>
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${w.studied ? "bg-sun-500 text-white" : w.future ? "border border-dashed border-ink-200 text-ink-300" : "bg-ink-100 text-ink-400"}`}>
              {w.studied ? "✓" : DAY_LETTERS[i]}
            </span>
          </div>
        ))}
      </div>
      <p className={`mt-3 text-xs font-medium ${met ? "text-emerald-700" : "text-ink-600"}`}>{met ? STREAK_TEXT.goalMet : STREAK_TEXT.goal(s.weekDone, s.goal)}</p>
      <details className="mt-2 text-xs text-ink-500">
        <summary className="cursor-pointer">Change goal</summary>
        <form action={saveWeeklyGoal} className="mt-2 flex items-center gap-2">
          <select name="weekly_goal" defaultValue={s.goal} className="rounded-lg border border-ink-200 p-1.5 text-sm" aria-label="Study days a week">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} day{n > 1 ? "s" : ""} a week</option>)}
          </select>
          <SubmitButton pending="..." variant="secondary">Save</SubmitButton>
        </form>
        <p className="mt-2">{STREAK_TEXT.counts}</p>
      </details>
    </Card>
  );
}

/** The last 12 weeks of study days, one square per day, Monday at the top. */
export function ActivityGrid({ s }: { s: Streak }) {
  const weeks = Array.from({ length: 12 }, (_, w) => s.grid.slice(w * 7, w * 7 + 7));
  return (
    <div>
      <div className="flex gap-1" role="img" aria-label={`Studied on ${s.grid.filter((g) => g.studied).length} of the last 84 days`}>
        {weeks.map((week) => (
          <div key={week[0].day} className="flex flex-col gap-1">
            {week.map((d) => (
              <span key={d.day} title={d.day} className={`h-3.5 w-3.5 rounded-sm ${d.studied ? "bg-brand-600" : d.future ? "bg-transparent" : "bg-ink-100"}`} />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs text-ink-500">Best streak: {s.best} days · {s.last30} study days in the last 30</p>
    </div>
  );
}

export function MasteryBadge({ level }: { level: MasteryLevel }) {
  const m = MASTERY.find((x) => x.id === level)!;
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${m.cls}`}>{m.label}</span>;
}

export function MasteryLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-ink-600">
      {MASTERY.map((m) => (
        <span key={m.id} className="inline-flex items-center gap-1.5"><span className={`h-3 w-3 rounded-sm ${m.dot}`} />{m.label}</span>
      ))}
    </div>
  );
}
