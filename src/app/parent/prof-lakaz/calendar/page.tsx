import { Card, PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { StepsTabs } from "@/components/steps/parent";
import { addDays } from "@/content/steps/calendar";
import { levelName } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { CALENDAR_TEXT as T } from "@/content/steps/parent-text";
import { yearCalendar, type YearRow } from "@/lib/steps";
import { pickChild } from "../child";

export const metadata = { title: T.title };

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });

export default async function StepsCalendar({ searchParams }: PageProps<"/parent/prof-lakaz/calendar">) {
  const { kids, child } = await pickChild((await searchParams).child);
  const cal = child ? await yearCalendar(child.id) : null;
  const rows = cal?.rows ?? [];
  // Weeks in a row of the same term go together.
  const terms: { key: string; rows: YearRow[] }[] = [];
  for (const r of rows) {
    const key = `${r.year}-${r.term}`;
    if (terms[terms.length - 1]?.key !== key) terms.push({ key, rows: [] });
    terms[terms.length - 1].rows.push(r);
  }
  const ready = rows.some((r) => r.subjects.length > 0);
  return (
    <div>
      <PageTitle title={child ? `${T.title}: ${child.name.split(" ")[0]}` : T.title} actions={ready ? <PrintButton /> : undefined} />
      <StepsTabs kids={kids} child={child?.id ?? null} at="calendar" />
      {!ready ? <Card><p>{T.needsCheck}</p></Card> : (
        <div className="space-y-8">
          <p className="max-w-3xl text-ink-600">{T.intro(child!.name.split(" ")[0])} {T.official}{rows.some((r) => r.estimated) ? ` ${T.estimated}` : ""}</p>
          {terms.map((t, ti) => (
            <section key={t.key} className="break-inside-avoid-page">
              <h2 className="mb-3 text-lg font-bold">{T.term(t.rows[0].term, t.rows[0].year)} <span className="text-sm font-medium text-ink-500">{day(t.rows[0].monday)} to {day(t.rows[t.rows.length - 1].friday)}</span></h2>
              <Card className="p-0">
                <ol className="divide-y divide-ink-100">
                  {t.rows.map((r) => (
                    <li key={r.monday} className={`gap-4 px-4 py-3 text-sm md:flex ${r.now ? "bg-sun-50" : r.past ? "text-ink-500" : ""}`}>
                      <div className="mb-2 shrink-0 md:mb-0 md:w-36">
                        <p className="font-semibold">{T.week(r.week)}{r.now && <span className="ml-2 rounded-full bg-sun-200 px-2 py-0.5 text-xs text-sun-900">{T.now}</span>}</p>
                        <p className="text-xs text-ink-500">{day(r.monday)} to {day(r.friday)}</p>
                        {r.holidays.map((h) => <p key={h.date} className="text-xs font-semibold text-rose-700">{day(h.date)}: {h.name}</p>)}
                      </div>
                      <ul className="grid min-w-0 flex-1 gap-2 md:grid-cols-3">
                        {r.subjects.map((s) => (
                          <li key={s.subject} className={`rounded-lg px-3 py-2 ${r.past ? "bg-ink-50" : s.kind === "unit" ? STEPS_LOOK[s.subject].tint : s.kind === "check" ? "bg-ink-900 text-white" : "bg-ink-50"}`}>
                            <p className="text-xs font-bold opacity-80">{STEPS_NAMES[s.subject]}{r.past ? "" : ` · ${levelName(s.subject, s.level)}`}</p>
                            <p className="font-medium">{r.past ? T.past(s.done) : s.label}</p>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </Card>
              {terms[ti + 1] && <p className="mt-3 text-sm font-medium text-ink-500">🌴 {T.break(day(addDays(t.rows[t.rows.length - 1].friday, 1)), day(addDays(terms[ti + 1].rows[0].monday, -1)))}</p>}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
