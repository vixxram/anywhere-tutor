import Link from "next/link";
import { beginMock } from "@/app/acca-actions";
import { PaperCode } from "@/components/acca/bits";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { isPaper, PAPERS, paperInfo } from "@/content/acca/info";
import { ACCA, MOCK } from "@/content/acca/text";
import { myMocks, myPapers } from "@/lib/acca";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/time";

export const metadata = { title: MOCK.title };

export default async function MocksPage({ searchParams }: PageProps<"/student/acca/mocks">) {
  const user = await requireUser("student");
  const s = await searchParams;
  const [mine, mocks] = await Promise.all([myPapers(user.id), myMocks(user.id)]);
  const papers = isPaper(s.paper) ? [paperInfo(s.paper)] : PAPERS.filter((p) => mine.some((m) => m.paper === p.id));
  const done = mocks.filter((m) => m.finished_at);
  return (
    <div className="space-y-10">
      <div>
        <PageTitle title={MOCK.title} back={{ href: "/student/acca", label: ACCA.homeTitle }} />
        <p className="-mt-4 mb-6 max-w-2xl text-ink-600">{MOCK.text}</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {papers.map((p) => {
            const open = mocks.find((m) => m.paper === p.id && !m.finished_at);
            const short = Math.round(p.mock.questions / 3);
            return (
              <Card key={p.id}>
                <div className="flex items-center gap-3"><PaperCode code={p.code} level={p.level} /><p className="font-semibold">{p.name}</p></div>
                <p className="mt-3 text-sm text-ink-600">{p.level === "professional" ? MOCK.written : MOCK.mixed}</p>
                {open ? (
                  <Link href={`/student/acca/mocks/${open.id}`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-blue-700 font-semibold text-white hover:bg-blue-800">{MOCK.resume}</Link>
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
                <Link key={m.id} href={`/student/acca/mocks/${m.id}`} className="flex min-h-16 items-center gap-4 px-4 py-3 hover:bg-ink-50">
                  <PaperCode code={paperInfo(m.paper).code} level={paperInfo(m.paper).level} className="h-10 w-12 text-sm" />
                  <span className="flex-1 text-sm text-ink-600">{formatWhen(m.finished_at!)}<br />{m.score} of {m.total}</span>
                  <span className={`text-lg font-bold tabular-nums ${pc >= 50 ? "text-emerald-700" : "text-red-700"}`}>{pc}%</span>
                </Link>
              );
            })}
          </Card>
        )}
      </section>
    </div>
  );
}
