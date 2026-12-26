import Link from "next/link";
import { CHILD_TEXT, KIND_TEXT, PLAY_TEXT } from "@/content/steps/text";
import { levelName, sheetMinutes } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { addDays, mondayOf } from "@/content/steps/calendar";
import type { StepsToday } from "@/lib/steps";
import { localToday } from "@/lib/time";

/** The child's sheets for today, one big card a subject. */
export function TodaySheets({ t }: { t: StepsToday }) {
  return (
    <div className="grid gap-4">
      {t.subjects.filter((s) => s.status !== "paused").map((s) => {
        const look = STEPS_LOOK[s.subject];
        const placing = s.status === "placing";
        const done = !placing && s.todo === 0;
        return (
          <Link key={s.subject} href={`/student/prof-lakaz/${s.subject}`} className={`flex items-center gap-4 rounded-3xl p-5 ring-2 transition hover:shadow-md sm:p-6 ${done ? "bg-white ring-ink-100" : `${look.tint} ${look.ring}`}`}>
            <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${look.gradient} text-3xl shadow`} aria-hidden>{done && s.doneToday ? "✅" : look.emoji}</span>
            <span className="min-w-0 flex-1">
              <span className={`block text-sm font-bold ${look.text}`}>{STEPS_NAMES[s.subject]} · {placing ? KIND_TEXT.placement.name : levelName(s.subject, s.level)}</span>
              <span className="block text-xl font-extrabold leading-tight">{placing ? KIND_TEXT.placement.child : s.title}</span>
              <span className="mt-0.5 block text-sm font-semibold text-ink-600">
                {placing ? CHILD_TEXT.minutes(10) : done ? (s.doneToday ? CHILD_TEXT.doneToday(s.doneToday) : CHILD_TEXT.week(s.weekDone, s.weekTarget)) : `${KIND_TEXT[s.kind].child} · ${CHILD_TEXT.minutes(sheetMinutes(s.level, s.subject))}`}
              </span>
            </span>
            <span className={`shrink-0 rounded-full px-5 py-3 text-sm font-extrabold sm:text-base ${done ? "bg-ink-100 text-ink-700" : `${look.solid} text-white`}`}>{placing ? CHILD_TEXT.start : done ? CHILD_TEXT.more : CHILD_TEXT.start}</span>
          </Link>
        );
      })}
    </div>
  );
}

/** The games room: one button for each subject whose level check is done. */
export function PlayLinks({ t }: { t: StepsToday }) {
  const live = t.subjects.filter((s) => s.status === "active");
  if (!live.length) return null;
  return (
    <section className="rounded-3xl bg-white p-5 ring-2 ring-ink-100 sm:p-6">
      <h2 className="text-xl font-extrabold">🎮 {PLAY_TEXT.title}</h2>
      <p className="mt-1 text-sm font-semibold text-ink-600">{PLAY_TEXT.intro}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {live.map((s) => (
          <Link key={s.subject} href={`/student/prof-lakaz/play/${s.subject}`} className={`inline-flex min-h-14 items-center gap-2 rounded-2xl px-5 text-lg font-extrabold text-white ${STEPS_LOOK[s.subject].solid}`}>
            <span aria-hidden>{STEPS_LOOK[s.subject].emoji}</span> {STEPS_NAMES[s.subject]}
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Seven dots: the days of this week with a finished sheet. */
export function WeekDots({ days }: { days: string[] }) {
  const today = localToday();
  const monday = mondayOf(today);
  return (
    <ol className="flex gap-2">
      {CHILD_TEXT.days.map((d, i) => {
        const day = addDays(monday, i);
        const on = days.includes(day);
        return (
          <li key={i} aria-label={`${CHILD_TEXT.dayNames[i]}${on ? ", done" : ""}`} className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold ${on ? "bg-white text-emerald-700" : "bg-white/20 text-white"} ${day === today ? "ring-2 ring-white" : ""}`}>
            {on ? "★" : d}
          </li>
        );
      })}
    </ol>
  );
}

export function todayLine(t: StepsToday): string {
  const left = t.subjects.reduce((n, s) => n + s.todo, 0);
  if (left) return CHILD_TEXT.todo(left);
  if (t.subjects.some((s) => s.doneToday)) return CHILD_TEXT.allDone;
  return t.school ? CHILD_TEXT.rest : CHILD_TEXT.holiday;
}
