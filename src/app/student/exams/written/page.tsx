import Link from "next/link";
import { beginWritten } from "@/app/written-actions";
import { PaperCode } from "@/components/acca/bits";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { isPaper, PAPERS, paperInfo } from "@/content/acca/info";
import { ACCA } from "@/content/acca/text";
import { WRITTEN_PAPERS, writtenMocks } from "@/content/acca/written";
import { WRITTEN } from "@/content/acca/written-text";
import { myPapers } from "@/lib/acca";
import { myWritten, totals, writtenMinutes } from "@/lib/acca-written";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/time";

export const metadata = { title: WRITTEN.title };

export default async function WrittenPage({ searchParams }: PageProps<"/student/exams/written">) {
  const user = await requireUser("student");
  const { paper } = await searchParams;
  const [mine, past] = await Promise.all([myPapers(user.id), myWritten(user.id)]);
  const all = PAPERS.filter((p) => WRITTEN_PAPERS.includes(p.id));
  const chosen = isPaper(paper) ? all.filter((p) => p.id === paper) : all.filter((p) => mine.some((m) => m.paper === p.id));
  const papers = chosen.length ? chosen : all;
  return (
    <div className="space-y-10">
      <div>
        <PageTitle title={WRITTEN.title} back={{ href: "/student/exams", label: ACCA.homeTitle }} />
        <p className="-mt-4 mb-6 max-w-2xl text-ink-600">{WRITTEN.lead} {WRITTEN.how}</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {papers.flatMap((p) => writtenMocks(p.id).map((m) => {
            const own = past.filter((a) => a.paper === p.id && a.mock === m.id), open = own.find((a) => !a.submitted_at);
            const scores = own.flatMap((a) => { const t = totals(a); return t.marked ?? t.self ?? []; });
            return (
              <Card key={`${p.id}.${m.id}`} className="flex flex-col">
                <div className="flex items-center gap-3"><PaperCode code={p.code} level={p.level} /><div><p className="font-semibold leading-snug">{m.title}</p><p className="text-sm text-ink-500">{WRITTEN.marks(m.marks)}, {WRITTEN.minutes(writtenMinutes(p.id, m.marks))}{scores.length > 0 && ` · ${WRITTEN.best(Math.max(...scores), m.marks)}`}</p></div></div>
                <ul className="mt-3 flex-1 list-disc pl-5 text-sm text-ink-600">{m.questions.map((q) => <li key={q.id}>{q.title}, {WRITTEN.marks(q.marks)}</li>)}</ul>
                {open ? <Link href={`/student/exams/written/${open.id}`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-blue-700 font-semibold text-white hover:bg-blue-800">{WRITTEN.resume}</Link> : (
                  <form action={beginWritten} className="mt-4 grid gap-2 sm:grid-cols-2">
                    <input type="hidden" name="paper" value={p.id} /><input type="hidden" name="mock" value={m.id} />
                    <button name="how" value="timed" className="min-h-12 rounded-xl bg-blue-700 px-3 font-semibold text-white hover:bg-blue-800">{WRITTEN.timed}</button>
                    <button name="how" value="free" className="min-h-12 rounded-xl border border-ink-200 px-3 font-semibold hover:bg-ink-50">{WRITTEN.untimed}</button>
                  </form>
                )}
              </Card>
            );
          }))}
        </div>
        <p className="mt-4 text-sm text-ink-500">{WRITTEN.notReviewed}</p>
        {papers.length < all.length && <nav className="mt-4 flex flex-wrap gap-2" aria-label={ACCA.homeTitle}>{all.filter((p) => !papers.includes(p)).map((p) => <Link key={p.id} href={`/student/exams/written?paper=${p.id}`} className="flex min-h-11 items-center rounded-lg border border-ink-200 px-4 text-sm font-semibold hover:bg-ink-50">{p.code}</Link>)}</nav>}
      </div>
      <section>
        <SectionTitle title={WRITTEN.past} />
        {past.length === 0 ? <p className="text-ink-600">{WRITTEN.none}</p> : (
          <Card className="divide-y divide-ink-100 p-0">
            {past.slice(0, 50).map((a) => {
              const t = totals(a), info = paperInfo(a.paper), n = t.marked ?? t.self;
              return (
                <div key={a.id} className="flex items-center gap-3 px-4 py-3">
                  <Link href={`/student/exams/written/${a.id}`} className="flex min-h-12 min-w-0 flex-1 items-center gap-4">
                    <PaperCode code={info.code} level={info.level} className="h-10 w-12 text-sm" />
                    <span className="min-w-0 flex-1 text-sm text-ink-600"><span className="block font-medium text-ink-900">{a.content.title}</span>{a.submitted_at ? formatWhen(a.submitted_at) : `${WRITTEN.open} ${formatWhen(a.started_at)}`}<br />{!a.submitted_at ? WRITTEN.resume : t.marked !== null ? WRITTEN.marked : a.marking_status === "sent" ? WRITTEN.waiting : t.self === null ? WRITTEN.selfMark : WRITTEN.selfMarked}</span>
                    {n !== null && <span className={`text-lg font-bold tabular-nums ${n / t.of >= 0.5 ? "text-emerald-700" : "text-red-700"}`}>{n}/{t.of}</span>}
                  </Link>
                </div>
              );
            })}
          </Card>
        )}
      </section>
    </div>
  );
}
