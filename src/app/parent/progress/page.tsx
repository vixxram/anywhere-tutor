import Link from "next/link";
import { Card, Markdown, PageTitle, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { childProgress } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor, managedChildren } from "@/lib/scope";
import { connection } from "next/server";
import { ACTIVITY_LABEL, PROGRESS_TEXT, SUBJECTS, TIME_TEXT } from "@/content/homeschool";
import { formatMinutes } from "@/content/homeschool/timing";
import { mustLearnWithParent } from "@/lib/homeschool";
import type { SubjectId } from "@/content/homeschool/types";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "Progress" };

const when = (sqlTime: string) => formatWhen(`${sqlTime.replace(" ", "T")}Z`);
function minutes(seconds: number): string {
  if (seconds < 60) return seconds > 0 ? "<1 min" : "0 min";
  const m = Math.round(seconds / 60);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
}

/**
 * The detailed progress view for a parent who home schools: lesson by lesson, minute by
 * minute, with everything the child asked the Ask helper.
 */
export default async function ParentProgress({ searchParams }: PageProps<"/parent/progress">) {
  const user = await requireUser("parent");
  // Only children whose accounts the parent runs (home schooling). A child who linked a
  // parent with their family code agreed to the lighter family view, not this one.
  await connection();
  const children = managedChildren(user.id);
  if (children.length === 0) {
    return (
      <div className="space-y-6">
        <PageTitle title={PROGRESS_TEXT.title} />
        <p className="text-sm text-ink-500">No child yet. <Link href="/parent/school" className="font-semibold text-brand-700 underline">Add a child</Link> to start.</p>
      </div>
    );
  }
  const asked = Number((await searchParams).child);
  const child = children.find((c) => c.id === asked) ?? children[0];
  const withParent = mustLearnWithParent(child.birth_date);
  const p = await childProgress(child.id, courseIdsFor({ id: child.id, role: "student" }));
  const allLessons = p.subjects.flatMap((s) => s.lessons);
  const done = allLessons.filter((l) => l.done).length;
  const tried = allLessons.filter((l) => l.quiz_best != null && l.quiz_total);
  const quizAvg = tried.length ? Math.round((tried.reduce((n, l) => n + (l.quiz_best as number) / (l.quiz_total as number), 0) / tried.length) * 100) : null;
  const maxDay = Math.max(60, ...p.days.map((d) => d.seconds));
  const last = p.timeline[0];

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={PROGRESS_TEXT.title} title={child.name} />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">{PROGRESS_TEXT.intro}</p>

      {children.length > 1 && (
        <nav className="-mt-4 flex flex-wrap gap-2" aria-label="Children">
          {children.map((c) => (
            <Link key={c.id} href={`/parent/progress?child=${c.id}`} aria-current={c.id === child.id ? "page" : undefined}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${c.id === child.id ? "bg-brand-700 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`}>
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      <Card className={p.now ? "border-emerald-200 bg-emerald-50" : ""}>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-400">
          {p.now && <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />}
          {p.now ? PROGRESS_TEXT.nowWorking : PROGRESS_TEXT.lastSeen}
        </p>
        {p.now ? (
          <p className="mt-1 text-lg font-semibold">{SUBJECTS[p.now.subject as SubjectId]?.name ?? ""}: {p.now.title}</p>
        ) : last ? (
          <p className="mt-1 text-lg font-semibold">{ACTIVITY_LABEL[last.kind] ?? last.kind}: {last.topic_title ?? last.detail} <span className="text-sm font-normal text-ink-500">· {when(last.created_at)}</span></p>
        ) : (
          <p className="mt-1 text-sm text-ink-500">Nothing yet.</p>
        )}
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon="clock" label={PROGRESS_TEXT.timeToday} value={minutes(p.todaySeconds)} />
        <Stat icon="calendar" label={PROGRESS_TEXT.timeWeek} value={minutes(p.weekSeconds)} />
        <Stat icon="check" label={PROGRESS_TEXT.lessonsDone} value={`${done} of ${allLessons.length}`} />
        <Stat icon="bolt" label={PROGRESS_TEXT.quizAverage} value={quizAvg == null ? "–" : `${quizAvg}%`} />
      </div>

      <section>
        <SectionTitle title="Minutes per day, last two weeks" />
        <Card>
          <div className="flex h-36 items-end gap-1.5" role="img" aria-label="Minutes of study per day for the last 14 days">
            {p.days.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[10px] text-ink-500">{d.seconds >= 60 ? Math.round(d.seconds / 60) : ""}</span>
                <div className="w-full rounded-t bg-brand-500" style={{ height: `${Math.max(2, (d.seconds / maxDay) * 100)}px` }} title={`${d.day}: ${minutes(d.seconds)}`} />
                <span className="text-[10px] text-ink-400">{d.day.slice(8)}</span>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <SectionTitle title="Lesson by lesson" />
        {p.subjects.length === 0 && <p className="text-sm text-ink-500">No subjects yet.</p>}
        {p.subjects.map((s) => {
          const sDone = s.lessons.filter((l) => l.done).length;
          const pct = s.lessons.length ? Math.round((sDone / s.lessons.length) * 100) : 0;
          const subj = SUBJECTS[s.subject as SubjectId];
          return (
            <Card key={s.course_id} className="p-0">
              <div className="flex flex-wrap items-center gap-3 px-5 py-4">
                <span className={`rounded-lg p-2 ${subj?.colour ?? "bg-ink-50"}`}><Icon name={subj?.icon ?? "book"} className="h-5 w-5" /></span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{subj ? `${subj.name}${s.grade ? ` · Grade ${s.grade}` : ""}` : s.title}</p>
                  <div className="mt-1 h-2 w-full max-w-xs rounded-full bg-ink-100"><div className="h-2 rounded-full bg-brand-500" style={{ width: `${pct}%` }} /></div>
                </div>
                <span className="text-sm text-ink-500">{sDone} of {s.lessons.length} finished · {minutes(s.lessons.reduce((n, l) => n + l.seconds, 0))}</span>
              </div>
              <div className="overflow-x-auto border-t border-ink-100">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="bg-ink-50 text-xs uppercase tracking-wide text-ink-400">
                    <tr><th className="px-5 py-2 font-semibold">Lesson</th><th className="px-3 py-2 font-semibold">{TIME_TEXT.column}</th><th className="px-3 py-2 font-semibold">Time</th><th className="px-3 py-2 font-semibold">Quiz</th><th className="px-3 py-2 font-semibold">Written</th><th className="px-3 py-2 font-semibold">Last opened</th></tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {s.lessons.map((l) => (
                      <tr key={l.topic_id}>
                        <td className="px-5 py-2"><span className={l.done ? "font-medium" : ""}>{l.done ? "✓ " : ""}{l.title}</span></td>
                        <td className="px-3 py-2 text-ink-500">{TIME_TEXT.columnValue(formatMinutes(l.time.child), formatMinutes(withParent ? l.time.child : l.time.parent))}</td>
                        <td className="px-3 py-2 text-ink-600">{minutes(l.seconds)}</td>
                        <td className="px-3 py-2 text-ink-600">{l.quiz_best != null ? `${l.quiz_best}/${l.quiz_total} (${l.quiz_tries} ${l.quiz_tries === 1 ? "try" : "tries"})` : "–"}</td>
                        <td className="px-3 py-2 text-ink-600">{l.answer_status === "released" ? (l.answer_mark != null ? `${l.answer_mark}/100` : "Checked") : l.answer_status ? <Link href="/parent/school/review" className="font-semibold text-sun-700 underline">To check</Link> : "–"}</td>
                        <td className="px-3 py-2 text-ink-500">{l.last_opened ? when(l.last_opened) : PROGRESS_TEXT.never}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          );
        })}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <SectionTitle title={PROGRESS_TEXT.timeline} />
          {p.timeline.length === 0 ? (
            <p className="text-sm text-ink-500">Nothing yet.</p>
          ) : (
            <Card className="max-h-[32rem] divide-y divide-ink-100 overflow-y-auto p-0">
              {p.timeline.map((e) => (
                <div key={e.id} className="flex gap-3 px-5 py-2.5 text-sm">
                  <span className="w-28 shrink-0 text-xs text-ink-400">{when(e.created_at)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{ACTIVITY_LABEL[e.kind] ?? e.kind}</span>
                    <span className="text-ink-600">: {e.kind === "ask" ? e.detail : e.topic_title ?? e.detail}</span>
                    {e.total != null && <span className="ml-1 font-semibold">{e.score}/{e.total}</span>}
                    {e.subject && <span className="block text-xs text-ink-400">{SUBJECTS[e.subject as SubjectId]?.name}</span>}
                  </span>
                </div>
              ))}
            </Card>
          )}
        </section>
        <section>
          <SectionTitle title={PROGRESS_TEXT.asks} />
          {p.asks.length === 0 ? (
            <p className="text-sm text-ink-500">{PROGRESS_TEXT.asksEmpty}</p>
          ) : (
            <div className="max-h-[32rem] space-y-3 overflow-y-auto">
              {p.asks.map((a) => (
                <Card key={a.id} className={a.blocked ? "border-sun-200 bg-sun-50" : ""}>
                  <p className="text-xs text-ink-400">{when(a.created_at)}{a.via === "photo" ? " · 📷 from a photo" : a.via === "voice" ? " · 🎤 by voice" : ""}{a.blocked ? ` · ${PROGRESS_TEXT.blocked} (${a.reason?.replace("_", " ")})` : ""}</p>
                  <p className="mt-1 text-sm font-semibold">{a.question}</p>
                  <details className="mt-1 text-sm">
                    <summary className="cursor-pointer text-xs font-semibold text-brand-700">Answer shown</summary>
                    <div className="mt-1 text-ink-700"><Markdown>{a.answer}</Markdown></div>
                  </details>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <Card>
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-ink-400"><Icon name={icon} className="h-4 w-4" />{label}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </Card>
  );
}
