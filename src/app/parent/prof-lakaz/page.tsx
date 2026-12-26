import Link from "next/link";
import { Card, PageTitle, ProgressBar, SectionTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { AddStepsChildForm, PlanForm, UnitPicker } from "@/components/steps/forms";
import { StepsTabs } from "@/components/steps/parent";
import { learnTogether } from "@/app/homeschool-actions";
import { moveSteps, recheckSteps, addStepsSubject } from "@/app/steps-actions";
import { ageFrom, mustLearnWithParent } from "@/lib/homeschool";
import { recentSheets, stepsReport, stepsToday, stepsTracks } from "@/lib/steps";
import { unitInfo } from "@/content/steps/index";
import { gradeMatch, hours, levelName, LEVELS, levelForAge, levelsOf, weekMinutes } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { KIND_TEXT } from "@/content/steps/text";
import { MATCH_TEXT as M, PARENT_STEPS as T } from "@/content/steps/parent-text";
import { pickChild } from "./child";

export const metadata = { title: T.title };

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });

export default async function ParentSteps({ searchParams }: PageProps<"/parent/prof-lakaz">) {
  const params = await searchParams;
  const { kids, child } = await pickChild(params.child);
  if (!child) {
    return (
      <div className="mx-auto max-w-3xl">
        <PageTitle title={T.title} />
        <p className="-mt-4 mb-6 text-ink-600">{T.intro} <Link href="/parent/prof-lakaz/guide" className="font-semibold text-brand-700 underline">{T.tabs.guide}</Link></p>
        <Card>
          <h2 className="text-lg font-bold">{T.addTitle}</h2>
          <p className="mb-5 text-sm text-ink-600">{T.addIntro}</p>
          <AddStepsChildForm />
        </Card>
      </div>
    );
  }
  const first = child.name.split(" ")[0];
  const t = await stepsToday(child.id);
  const [report, recent] = await Promise.all([stepsReport(child.id), recentSheets(child.id)]);
  const age = ageFrom(child.birth_date);
  const addChild = (
    <details className="rounded-xl border border-ink-100 bg-white print:hidden">
      <summary className="cursor-pointer px-5 py-4 font-semibold text-brand-700">{T.newChild}</summary>
      <div className="border-t border-ink-100 p-5"><AddStepsChildForm /></div>
    </details>
  );
  if (!t) {
    return (
      <div>
        <PageTitle title={T.title} />
        <StepsTabs kids={kids} child={child.id} at="today" />
        <div className="max-w-3xl space-y-6">
          <Card>
            <h2 className="mb-1 text-lg font-bold">{T.planFor(first)}</h2>
            <p className="mb-5 text-sm text-ink-600">{T.intro}</p>
            <PlanForm childId={child.id} grade={levelForAge(age ?? 6)} label="Create the plan" />
          </Card>
          {addChild}
        </div>
      </div>
    );
  }

  const live = t.subjects.filter((s) => s.status !== "paused");
  const tracks = stepsTracks(child.id);
  const placing = live.filter((s) => s.status === "placing");
  const target = weekMinutes(t.plan.pace, live);
  const maxWeek = Math.max(1, ...report.weeks.map((w) => w.sheets));
  return (
    <div>
      <PageTitle title={T.title} />
      <StepsTabs kids={kids} child={child.id} at="today" />
      <div className="space-y-8">
        {(params.new || placing.length === live.length) && placing.length > 0 && <p className="rounded-xl border border-sun-200 bg-sun-50 p-4 font-medium text-sun-900">{T.welcome(first)}</p>}

        <Card className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="mr-auto">
              <h2 className="text-xl font-bold">{first}</h2>
              <p className="text-sm text-ink-500">{LEVELS[t.plan.grade].name}{mustLearnWithParent(child.birth_date) ? "" : ` · ${T.signInAs(child.email)}`}</p>
            </div>
            <form action={learnTogether}>
              <input type="hidden" name="child_id" value={child.id} />
              <input type="hidden" name="steps" value="all" />
              <SubmitButton pending="Opening..." className="min-h-12 px-6 text-base">{T.begin(first)} →</SubmitButton>
            </form>
          </div>
          <ul className="divide-y divide-ink-100">
            {live.map((s) => (
              <li key={s.subject} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${STEPS_LOOK[s.subject].gradient} text-xl`} aria-hidden>{STEPS_LOOK[s.subject].emoji}</span>
                <div className="min-w-0 flex-1 basis-52">
                  <p className="font-semibold">{STEPS_NAMES[s.subject]}{s.status === "active" && <span className="font-normal text-ink-500"> · {levelName(s.subject, s.level)}, unit {s.unit + 1}</span>}</p>
                  <p className="text-sm text-ink-600">{s.status === "placing" ? KIND_TEXT.placement.parent : `${KIND_TEXT[s.kind].name}: ${s.title}`}</p>
                </div>
                <div className="w-36">
                  <p className="mb-1 text-xs text-ink-500">{T.week}: {T.ofSheets(s.weekDone, s.weekTarget)}</p>
                  <ProgressBar value={(s.weekDone / s.weekTarget) * 100} />
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${s.todo ? "bg-sun-100 text-sun-800" : "bg-emerald-100 text-emerald-800"}`}>{s.status === "placing" ? T.needsCheck : T.toDo(s.todo)}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-ink-600">{T.week}: {T.time(hours(t.minutesWeek), hours(target))}.</p>
        </Card>

        {!tracks.some((x) => x.subject === "abacus" && x.status !== "paused") && (
          <div className="flex flex-wrap items-center gap-4 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white">
            <span className="text-4xl" aria-hidden>{STEPS_LOOK.abacus.emoji}</span>
            <div className="min-w-0 flex-1 basis-64">
              <p className="text-xs font-bold uppercase tracking-wide text-emerald-100">{T.abacus.badge}</p>
              <h2 className="text-lg font-bold">{T.abacus.title}</h2>
              <p className="mt-1 text-sm text-emerald-50">{T.abacus.text(first)}</p>
            </div>
            <form action={addStepsSubject}>
              <input type="hidden" name="child_id" value={child.id} />
              <input type="hidden" name="subject" value="abacus" />
              <SubmitButton pending="Adding..." className="min-h-12 bg-white px-6 text-base !text-emerald-900 hover:bg-emerald-50">{T.abacus.button}</SubmitButton>
            </form>
          </div>
        )}

        {live.filter((s) => s.stuck).map((s) => {
          const last = recent.find((r) => r.subject === s.subject);
          return <p key={s.subject} className="rounded-xl border border-sun-300 bg-sun-50 p-4 text-sun-900">{T.stuck(STEPS_NAMES[s.subject])} {last && <Link href={`/parent/prof-lakaz/sheet/${last.id}`} className="font-semibold underline">{T.stuckLink}</Link>}</p>;
        })}

        {live.some((s) => s.status === "active") && (
          <section>
            <SectionTitle title={T.helpTitle} />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {live.filter((s) => s.status === "active").map((s) => {
                const u = unitInfo(s.level, s.subject, s.unit);
                return (
                  <Card key={s.subject}>
                    <p className={`text-sm font-bold ${STEPS_LOOK[s.subject].text}`}>{STEPS_NAMES[s.subject]}</p>
                    <p className="font-semibold">{u.title}</p>
                    <p className="mt-1 text-sm text-ink-600">{u.tip}</p>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        <section>
          <SectionTitle title={T.report} />
          {report.subjects.length === 0 ? <p className="text-sm text-ink-500">{T.noSheets}</p> : (
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <p className="mb-3 text-sm font-semibold">{T.sheets}</p>
                <ol className="flex h-32 items-end gap-2">
                  {report.weeks.map((w) => (
                    <li key={w.monday} className="flex flex-1 flex-col items-center gap-1 text-xs text-ink-500" title={`${w.sheets} sheets, ${w.minutes} minutes`}>
                      <span className="font-semibold text-ink-800">{w.sheets || ""}</span>
                      <span className="w-full rounded-t bg-brand-500" style={{ height: `${(w.sheets / maxWeek) * 80}px` }} />
                      <span className="whitespace-nowrap text-[11px]">{day(w.monday)}</span>
                    </li>
                  ))}
                </ol>
              </Card>
              <Card className="space-y-4">
                <p className="text-sm font-semibold">{T.accuracy}</p>
                {report.subjects.map((s) => (
                  <div key={s.subject}>
                    <p className="mb-1 flex justify-between text-sm"><span>{STEPS_NAMES[s.subject]}</span><span className="font-semibold tabular-nums">{s.accuracy}%</span></p>
                    <ProgressBar value={s.accuracy ?? 0} />
                  </div>
                ))}
              </Card>
            </div>
          )}
        </section>

        {recent.length > 0 && (
          <section>
            <SectionTitle title={T.recent} />
            <Card className="p-0">
              <ul className="divide-y divide-ink-100">
                {recent.map((r) => (
                  <li key={r.id}>
                    <Link href={`/parent/prof-lakaz/sheet/${r.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3 text-sm hover:bg-ink-50">
                      <span className="w-14 text-ink-500">{day(r.day)}</span>
                      <span className="min-w-0 flex-1 basis-48"><span className="font-semibold">{STEPS_NAMES[r.subject]}</span> · {levelName(r.subject, r.level)} · {r.title}{r.kind === "placement" ? "" : `, ${KIND_TEXT[r.kind].name}`}</span>
                      <span className="tabular-nums">{r.score} of {r.total}{r.paper ? ` (${T.paper})` : ""}</span>
                      <span className={`w-48 text-right text-xs font-semibold ${r.passed === false ? "text-sun-800" : "text-emerald-800"}`}>{T.reason[r.reason]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        )}

        {live.some((s) => s.subject !== "abacus") && (
          <section>
            <SectionTitle title={M.title(first, LEVELS[t.plan.grade].name)} />
            <Card className="space-y-3">
              <p className="text-sm text-ink-500">{M.help}</p>
              <ul className="divide-y divide-ink-100">
                {live.filter((s) => s.subject !== "abacus").map((s) => {
                  const m = s.status === "active" ? gradeMatch(t.plan.grade, s.level, s.unit) : null;
                  const grade = LEVELS[t.plan.grade].name;
                  return (
                    <li key={s.subject} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3">
                      <div className="min-w-0 flex-1 basis-64">
                        <p className="font-semibold">{STEPS_NAMES[s.subject]}{m && <span className="font-normal text-ink-500"> · {M.now(levelName(s.subject, s.level), s.unit + 1)}</span>}</p>
                        <p className="text-sm text-ink-600">{!m ? M.pending : m.k === "ahead" ? M.line.ahead(grade, m.levels) : m.k === "at" ? M.line.at(grade) : m.k === "near" ? M.line.near(grade, m.left) : m.k === "below" ? M.line.below(grade, m.left) : M.line.far(grade, m.levels)}</p>
                      </div>
                      {m && <span className={`rounded-full px-3 py-1 text-xs font-bold ${m.k === "ahead" ? "bg-sky-100 text-sky-900" : m.k === "at" || m.k === "near" ? "bg-emerald-100 text-emerald-900" : "bg-sun-100 text-sun-900"}`}>{M.badge[m.k]}</span>}
                    </li>
                  );
                })}
              </ul>
            </Card>
          </section>
        )}

        {tracks.some((x) => x.blocks.length > 0) && (
          <section>
            <SectionTitle title={T.placed} />
            <Card className="space-y-4">
              <p className="text-sm text-ink-500">{T.placedHelp}</p>
              <div className="grid gap-6 md:grid-cols-3">
                {tracks.filter((x) => x.blocks.length > 0).map((x) => (
                  <div key={x.subject} className="space-y-2">
                    <p className="text-sm font-semibold">{STEPS_NAMES[x.subject]}</p>
                    {[...x.blocks].sort((a, b) => a.level - b.level).map((b) => (
                      <p key={b.level} className="flex items-center gap-1.5 text-xs">
                        <span className="w-24">{levelName(x.subject, b.level)}</span>
                        {b.units.map((ok, i) => <span key={i} title={`${unitInfo(b.level, x.subject, i * 2 + 1).title}: ${ok ? "known" : "not yet"}`} className={`h-5 w-5 rounded ${ok ? "bg-emerald-600" : "bg-white ring-1 ring-inset ring-ink-300"}`} />)}
                        <span className="sr-only">{b.units.filter(Boolean).length} of {b.units.length} known</span>
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </Card>
          </section>
        )}

        <section className="space-y-3">
          <details className="rounded-xl border border-ink-100 bg-white">
            <summary className="cursor-pointer px-5 py-4 font-semibold text-brand-700">{T.change}</summary>
            <div className="space-y-6 border-t border-ink-100 p-5">
              <PlanForm childId={child.id} grade={t.plan.grade} pace={t.plan.pace} subjects={live.map((s) => s.subject)} label={T.save} />
              <div className="space-y-4 border-t border-ink-100 pt-5">
                <p className="font-semibold">{T.move}</p>
                <p className="text-sm text-ink-500">{T.moveHelp}</p>
                {live.map((s) => (
                  <div key={s.subject} className="space-y-2 rounded-lg bg-ink-50 p-3">
                    <p className="text-sm font-semibold">{STEPS_NAMES[s.subject]}</p>
                    <form action={moveSteps} className="flex flex-wrap gap-2">
                      <input type="hidden" name="child_id" value={child.id} />
                      <input type="hidden" name="subject" value={s.subject} />
                      <UnitPicker level={s.level} unit={s.unit} levels={levelsOf(s.subject).map((l) => l.name)} titles={levelsOf(s.subject).map((l) => Array.from({ length: 12 }, (_, u) => unitInfo(l.i, s.subject, u).title))} />
                      <SubmitButton pending="Moving..." variant="secondary">{T.moveButton}</SubmitButton>
                    </form>
                    {s.status === "active" && (
                      <form action={recheckSteps}>
                        <input type="hidden" name="child_id" value={child.id} />
                        <input type="hidden" name="subject" value={s.subject} />
                        <button className="min-h-10 text-sm font-semibold text-brand-700 underline">{T.recheck}</button>
                      </form>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </details>
          {addChild}
        </section>
      </div>
    </div>
  );
}
