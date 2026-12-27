import Link from "next/link";
import { beginMock } from "@/app/acca-actions";
import { PaperCode, Tile } from "@/components/acca/bits";
import { MockStart } from "@/components/acca/mock-start";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { hasCalcs } from "@/content/acca";
import { isPaper, PAPERS, paperInfo, passMark } from "@/content/acca/info";
import { hasNumberedMocks, MOCK_SIZE, MOCKS } from "@/content/acca/mocks";
import { ACCA, MOCK } from "@/content/acca/text";
import { isExam } from "@/content/exams/info";
import { WRITTEN_PAPERS } from "@/content/acca/written";
import { WRITTEN } from "@/content/acca/written-text";
import { mockMinutes, myMocks, myPapers } from "@/lib/acca";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/time";

export const metadata = { title: MOCK.title };

export default async function MocksPage({ searchParams }: PageProps<"/student/exams/mocks">) {
  const user = await requireUser("student");
  const s = await searchParams;
  const [mine, mocks] = await Promise.all([myPapers(user.id), myMocks(user.id)]);
  const papers = isPaper(s.paper) ? [paperInfo(s.paper)] : PAPERS.filter((p) => mine.some((m) => m.paper === p.id));
  const done = mocks.filter((m) => m.finished_at).slice(0, 50);
  const numbered = papers.filter((p) => hasNumberedMocks(p.id)), others = papers.filter((p) => !hasNumberedMocks(p.id));
  const instant = s.how !== "timed";
  const link = (how: string) => `/student/exams/mocks?${new URLSearchParams({ ...(isPaper(s.paper) && { paper: s.paper }), how })}`;
  return (
    <div className="space-y-10">
      <div>
        <PageTitle title={MOCK.title} back={{ href: "/student/exams", label: ACCA.homeTitle }} />
        <p className="-mt-4 mb-6 max-w-2xl text-ink-600">{MOCK.text}</p>
        {(papers.length === 0 || papers.some((p) => WRITTEN_PAPERS.includes(p.id))) && <div className="mb-8 max-w-2xl"><Tile href={`/student/exams/written${isPaper(s.paper) ? `?paper=${s.paper}` : ""}`} icon="pencil" title={WRITTEN.tile} text={WRITTEN.tileText} /></div>}
        {numbered.length > 0 && (
          <>
            <p className="mb-2 font-semibold">{MOCK.how}</p>
            <nav aria-label={MOCK.how} className="mb-6 grid max-w-2xl grid-cols-2 gap-2">
              {([[true, "instant", MOCK.instant, MOCK.instantText], [false, "timed", MOCK.timed, numbered.length === 1 ? MOCK.timedText(mockMinutes(numbered[0].id)) : MOCK.timedMixed]] as const).map(([on, how, label, text]) => (
                <Link key={how} href={link(how)} scroll={false} aria-current={instant === on ? "true" : undefined} className={`rounded-xl border-2 p-4 ${instant === on ? "border-blue-700 bg-blue-50" : "border-ink-200 bg-white hover:border-blue-400"}`}>
                  <span className="block font-bold">{label}</span>
                  <span className="mt-1 block text-sm text-ink-600">{text}</span>
                </Link>
              ))}
            </nav>
          </>
        )}
        <div className="space-y-4">
          {numbered.map((p) => (
            <Card key={p.id}>
              <div className="flex items-center gap-3"><PaperCode code={p.code} level={p.level} /><p className="font-semibold">{p.name}</p></div>
              <p className="mt-3 text-sm text-ink-600">{MOCK.ten(MOCKS, MOCK_SIZE, hasCalcs(p.id) && !isExam(p.id))}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
                {Array.from({ length: MOCKS }, (_, i) => i + 1).map((n) => {
                  const own = mocks.filter((m) => m.paper === p.id && m.number === n);
                  const open = own.some((m) => !m.finished_at && Boolean(m.instant) === instant);
                  const scores = own.filter((m) => m.finished_at).map((m) => Math.round(((m.score ?? 0) / m.total) * 100));
                  return (
                    <MockStart key={n} paper={p.id} number={n} instant={instant}>
                      <span><span className="block">{MOCK.number(n)}</span>{(open || scores.length > 0) && <span className="block text-sm font-normal">{open ? MOCK.resume : MOCK.best(Math.max(...scores))}</span>}</span>
                    </MockStart>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-ink-500">{p.passNote ? `${MOCK.passNote} ${p.passNote}${p.written ? ` ${MOCK.writtenExam}` : ""}` : MOCK.mixed}</p>
            </Card>
          ))}
        </div>
        <div className={`grid gap-4 lg:grid-cols-2 ${numbered.length ? "mt-4" : ""}`}>
          {others.map((p) => {
            const open = mocks.find((m) => m.paper === p.id && !m.finished_at);
            const short = Math.round(p.mock.questions / 3);
            return (
              <Card key={p.id}>
                <div className="flex items-center gap-3"><PaperCode code={p.code} level={p.level} /><p className="font-semibold">{p.name}</p></div>
                <p className="mt-3 text-sm text-ink-600">{p.level === "professional" ? MOCK.written : MOCK.mixed}</p>
                {open ? (
                  <Link href={`/student/exams/mocks/${open.id}`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-blue-700 font-semibold text-white hover:bg-blue-800">{MOCK.resume}</Link>
                ) : (
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {([["short", MOCK.half, short, Math.round((p.mock.minutes * short) / p.mock.questions)], ["full", MOCK.full, p.mock.questions, p.mock.minutes]] as const).map(([size, label, q, m]) => (
                      <form key={size} action={beginMock}>
                        <input type="hidden" name="paper" value={p.id} /><input type="hidden" name="size" value={size} />
                        <SubmitButton pending="Starting..." className="min-h-12 w-full">{label}</SubmitButton>
                        <p className="mt-1 text-center text-sm text-ink-500">{MOCK.size(q, m)}</p>
                      </form>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
      <section>
        <SectionTitle title={MOCK.done} />
        {done.length === 0 ? <p className="text-ink-600">{MOCK.none}</p> : (
          <Card className="divide-y divide-ink-100 p-0">
            {done.map((m) => {
              const pc = Math.round(((m.score ?? 0) / m.total) * 100);
              return (
                <Link key={m.id} href={`/student/exams/mocks/${m.id}`} className="flex min-h-16 items-center gap-4 px-4 py-3 hover:bg-ink-50">
                  <PaperCode code={paperInfo(m.paper).code} level={paperInfo(m.paper).level} className="h-10 w-12 text-sm" />
                  <span className="flex-1 text-sm text-ink-600">{m.number ? `${MOCK.number(m.number)}, ${(m.instant ? MOCK.instant : MOCK.timed).toLowerCase()}` : MOCK.random}<br />{formatWhen(m.finished_at!)}<br />{m.score} of {m.total}</span>
                  <span className={`text-lg font-bold tabular-nums ${pc >= passMark(m.paper) ? "text-emerald-700" : "text-red-700"}`}>{pc}%</span>
                </Link>
              );
            })}
          </Card>
        )}
      </section>
    </div>
  );
}
