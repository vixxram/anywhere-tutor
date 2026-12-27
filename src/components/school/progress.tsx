import Link from "next/link";
import { ProgressBar } from "@/components/ui";
import { subjectInfo } from "@/content/school/info";
import type { Summary } from "@/content/school/progress";
import { PROGRESS as T, QUIZ, SCHOOL } from "@/content/school/text";
import type { SchoolEvent } from "@/content/school/types";

const day = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...o });
const box = "rounded-xl bg-white p-5 ring-1 ring-ink-100";

/** XP, streak, subjects, weak chapters and latest work. Shown to the learner and to a parent. */
export function ProgressView({ s, practise = true }: { s: Summary; /** Links to practise. Off for a parent, whose clicks would not count for the child. */ practise?: boolean }) {
  if (!s.recent.length) return <div className={`${box} p-8 text-center`}><p className="text-ink-600">{T.none}</p>{practise && <Link href="/school" className="mt-4 inline-flex min-h-12 items-center rounded-xl bg-brand-700 px-6 font-bold text-white hover:bg-brand-800">{T.begin}</Link>}</div>;
  const most = Math.max(10, ...s.week.map((d) => d.answered));
  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className={box}>
          <p className="text-sm text-ink-600">{T.level(s.level.level)}</p>
          <p className="mt-1 text-3xl font-bold tabular-nums">{s.xp.toLocaleString("en-GB")} <span className="text-base font-semibold text-ink-600">{T.xp}</span></p>
          <ProgressBar value={((s.xp - s.level.from) / (s.level.to - s.level.from)) * 100} className="mt-3" />
          <p className="mt-2 text-sm text-ink-600">{T.toNext(s.level.to - s.xp)}</p>
        </div>
        <div className={box}><p className="text-sm text-ink-600">{T.streak}</p><p className="mt-1 text-3xl font-bold tabular-nums">🔥 {s.streak}</p><p className="mt-2 text-sm text-ink-600">{T.best(s.best)}</p></div>
        <div className={box}><p className="text-sm text-ink-600">{T.answered}</p><p className="mt-1 text-3xl font-bold tabular-nums">{s.total.toLocaleString("en-GB")}</p></div>
        <div className={box}><p className="text-sm text-ink-600">{T.correct}</p><p className="mt-1 text-3xl font-bold tabular-nums">{s.total ? `${Math.round((s.right / s.total) * 100)}%` : "–"}</p></div>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={box}>
          <h2 className="font-semibold">{T.week}</h2>
          <ol className="mt-4 flex h-36 items-end gap-2">
            {s.week.map((d) => (
              <li key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5 text-xs" title={T.perDay(d.answered)}>
                <span className="font-semibold tabular-nums">{d.answered || ""}</span>
                <span className={`w-full max-w-10 rounded-t ${d.answered ? "bg-brand-600" : "bg-ink-100"}`} style={{ height: `${Math.max(3, (d.answered / most) * 78)}%` }} />
                <span className="text-ink-600">{day(d.day, { weekday: "short" })}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className={box}>
          <h2 className="font-semibold">{T.subjects}</h2>
          <ul className="mt-4 space-y-4">
            {s.subjects.map((x) => {
              const p = Math.round((x.right / x.total) * 100);
              return <li key={x.subject}><div className="mb-1.5 flex justify-between gap-3 text-sm"><span className="font-medium">{subjectInfo(x.subject).name}</span><span className="tabular-nums text-ink-600">{p}% · {T.perDay(x.total)}</span></div><ProgressBar value={p} /></li>;
            })}
          </ul>
        </section>
        <section className={box}>
          <h2 className="font-semibold">{T.weak}</h2>
          <p className="text-sm text-ink-600">{s.weak.length ? T.weakText : T.strong}</p>
          <ul className="mt-3 divide-y divide-ink-100">
            {s.weak.map((w) => (
              <li key={`${w.grade}${w.subject}${w.chapter}`} className="flex items-center gap-3 py-2.5">
                <span className="w-12 shrink-0 font-bold tabular-nums text-red-700">{w.percent}%</span>
                <span className="min-w-0 flex-1"><span className="block font-medium leading-snug">{w.title}</span><span className="text-sm text-ink-600">{subjectInfo(w.subject).name}, {SCHOOL.grade(w.grade)}</span></span>
                {practise && <Link href={`/school/${w.grade}/${w.subject}/practice?chapter=${w.chapter}`} className="inline-flex min-h-11 items-center font-semibold text-brand-800 hover:underline">{T.practise}</Link>}
              </li>
            ))}
          </ul>
        </section>
        <section className={box}>
          <h2 className="font-semibold">{T.recent}</h2>
          <ul className="mt-3 divide-y divide-ink-100">{s.recent.map((e, i) => <Latest key={i} e={e} />)}</ul>
        </section>
      </div>
    </div>
  );
}

function Latest({ e }: { e: SchoolEvent }) {
  return (
    <li className="flex items-center gap-3 py-2.5">
      <span className="text-xl" aria-hidden="true">{subjectInfo(e.subject).emoji}</span>
      <span className="min-w-0 flex-1"><span className="block font-medium leading-snug">{T.kinds[e.kind]}: {e.title}</span><span className="text-sm text-ink-600">{subjectInfo(e.subject).name}, {SCHOOL.grade(e.grade)} · {day(e.day, { day: "numeric", month: "short" })}</span></span>
      <span className="shrink-0 text-right text-sm tabular-nums">{e.total > 0 && <strong className="block">{QUIZ.score(e.right, e.total)}</strong>}<span className="text-ink-600">{QUIZ.xp(e.xp)}</span></span>
    </li>
  );
}
