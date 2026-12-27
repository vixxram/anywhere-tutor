import "@fontsource/andika/400.css";
import "@fontsource/andika/700.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/noto-emoji/400.css";
import "@/components/steps/hour/hour.css";
import Link from "next/link";
import { PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { AnswerSheet, DaySheets, UnitOpener } from "@/components/steps/hour/sheet";
import { StepsTabs } from "@/components/steps/parent";
import { schoolWeeks, YEAR_PLAN } from "@/content/steps/calendar";
import { buildDay, themeOf, unitDays } from "@/content/steps/hour/build";
import { HOUR_DAYS, HOUR_LEVELS, isHourLevel } from "@/content/steps/hour/types";
import { levelForAge, LEVELS } from "@/content/steps/levels";
import { HOUR_PAGE as T } from "@/content/steps/parent-text";
import { stepsPlan } from "@/lib/steps";
import { ageFrom } from "@/lib/homeschool";
import { localToday } from "@/lib/time";
import { pickChild } from "../child";

export const metadata = { title: T.title };

const on = "bg-brand-700 text-white", off = "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50";
const UNITS = 12;
/** A whole number from the address, or null. */
const whole = (v: string | string[] | undefined) => (typeof v === "string" && /^\d{1,3}$/.test(v) ? Number(v) : null);

/** The unit of the current school week, or the last one before a review week. */
function unitNow(): number {
  const week = schoolWeeks(localToday(), 1)[0].week;
  for (let i = Math.min(week, YEAR_PLAN.length) - 1; i >= 0; i--) { const w = YEAR_PLAN[i]; if (w.kind === "unit") return w.unit; }
  return 0;
}

/** Choose a grade and a two-week theme, then print one day or all ten. */
export default async function ActivityHour({ searchParams }: PageProps<"/parent/prof-lakaz/activity-hour">) {
  const p = await searchParams;
  const { kids, child } = await pickChild(p.child);
  const grade = child ? ((await stepsPlan(child.id))?.grade ?? levelForAge(ageFrom(child.birth_date) ?? 6)) : 2;
  const asked = whole(p.level), askedUnit = whole(p.unit), askedDay = whole(p.day);
  const level = asked !== null && isHourLevel(asked) ? asked : Math.min(HOUR_LEVELS - 1, grade);
  const now = unitNow();
  const unit = askedUnit !== null && askedUnit >= 1 && askedUnit <= UNITS ? askedUnit - 1 : now;
  const all = p.day === "all";
  const day = askedDay !== null && askedDay >= 1 && askedDay <= HOUR_DAYS ? askedDay : null;
  const theme = themeOf(level, unit);
  const to = (l: number, u: number, d?: number | "all") => `?level=${l}&unit=${u + 1}${d ? `&day=${d}` : ""}${child ? `&child=${child.id}` : ""}`;
  const name = child?.name.split(" ")[0] ?? "";

  if (all || day) {
    const days = (all ? Array.from({ length: HOUR_DAYS }, (_, i) => i + 1) : [day!]).map((d) => buildDay(level, unit, d));
    // One page for the plan of each day, its other pages, the page that opens the theme, and the answers.
    const pages = days.reduce((n, d) => n + 1 + d.pages.length, 0) + (all ? 1 : 0) + Math.ceil(days.length / 4);
    return (
      <div>
        <div className="print:hidden">
          <PageTitle title={`${LEVELS[level].name} · ${all ? theme.t : T.dayTitle(days[0].n, days[0].title)}`} actions={<PrintButton />} />
          <p className="mb-2 max-w-3xl text-ink-600">{T.pages(pages)} {T.oneSide}</p>
          <p className="mb-6"><Link href={to(level, unit)} className="font-semibold text-brand-700 hover:underline">← {T.back}</Link></p>
        </div>
        <div className="hour-screen">
          <div className="hour">
            {all && <UnitOpener level={level} unit={unit} theme={theme.t} icon={theme.i} days={unitDays(level, unit)} />}
            {days.map((d) => <DaySheets key={d.day} d={d} name={name} />)}
            <AnswerSheet days={days} level={level} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageTitle title={T.title} />
      <StepsTabs kids={kids} child={child?.id ?? null} at="hour" />
      <p className="mb-3 max-w-3xl text-ink-600">{T.intro}</p>
      <p className="mb-6 max-w-3xl text-sm text-ink-600">{T.need}</p>
      {child && asked === null && grade >= HOUR_LEVELS && <p className="mb-6 max-w-3xl text-sm font-semibold text-ink-700">{T.tooOld}</p>}
      <h2 className="mb-2 font-semibold">{T.grade}</h2>
      <nav aria-label={T.grade} className="mb-6 flex flex-wrap gap-2 text-sm font-semibold">
        {LEVELS.slice(0, HOUR_LEVELS).map((l) => <Link key={l.i} href={to(l.i, unit)} scroll={false} aria-current={l.i === level ? "true" : undefined} className={`inline-flex min-h-10 items-center rounded-full px-4 ${l.i === level ? on : off}`}>{l.name}</Link>)}
      </nav>
      <h2 className="mb-2 font-semibold">{T.weeks}</h2>
      <nav aria-label={T.weeks} className="mb-8 grid gap-2 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: UNITS }, (_, u) => (
          <Link key={u} href={to(level, u)} scroll={false} aria-current={u === unit ? "true" : undefined} className={`flex min-h-12 items-center gap-3 rounded-xl px-4 py-2 ${u === unit ? on : off}`}>
            <span aria-hidden className="text-xl">{themeOf(level, u).i}</span>
            <span>{u + 1}. {themeOf(level, u).t}{u === now && <span className={`block text-xs font-normal ${u === unit ? "text-white" : "text-ink-600"}`}>{T.now}</span>}</span>
          </Link>
        ))}
      </nav>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{T.days}: {theme.t}</h2>
        <Link href={to(level, unit, "all")} prefetch={false} className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${off}`}>{T.all}</Link>
      </div>
      <ol className="space-y-3">
        {unitDays(level, unit).map((d) => (
          <li key={d.n} className="rounded-xl border border-ink-100 bg-white p-4 sm:flex sm:items-center sm:gap-5">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{T.dayTitle(d.n, d.discover)}</p>
              <p className="text-sm text-ink-600">{T.maths}: {d.maths} · {d.language}</p>
              {d.needs.length > 0 && <p className="mt-1 text-sm text-ink-600"><span className="font-semibold">{T.collect}:</span> {d.needs.join(", ")}</p>}
            </div>
            <Link href={to(level, unit, d.day)} prefetch={false} aria-label={`${T.print}: ${T.dayTitle(d.n, d.discover)}`} className="mt-3 inline-flex min-h-10 shrink-0 items-center rounded-full bg-brand-700 px-4 text-sm font-semibold text-white hover:bg-brand-800 sm:mt-0">{T.print}</Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
