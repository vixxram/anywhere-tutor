import Link from "next/link";
import { notFound } from "next/navigation";
import { Feedback } from "@/components/acca/feedback";
import { InstantMock, MockExam } from "@/components/acca/mock";
import { MockStart } from "@/components/acca/mock-start";
import { Card, PageTitle, ProgressBar } from "@/components/ui";
import { mocksOf } from "@/content/acca";
import { paperInfo, passMark } from "@/content/acca/info";
import { MOCK, QUIZ } from "@/content/acca/text";
import { mockView } from "@/lib/acca";
import { requireUser } from "@/lib/auth";

export const metadata = { title: MOCK.title };

export default async function MockPage({ params }: PageProps<"/student/exams/mocks/[id]">) {
  const user = await requireUser("student");
  const id = Number((await params).id);
  const m = Number.isInteger(id) ? await mockView(user.id, id) : null;
  if (!m) notFound();
  const info = paperInfo(m.paper);
  const name = m.number ? `${info.name}: ${MOCK.number(m.number)}` : info.name;
  if (m.state === "instant") {
    return (
      <div>
        <h1 className="mx-auto mb-3 max-w-2xl text-xl font-bold">{name}</h1>
        <InstantMock id={m.id} questions={m.questions} />
      </div>
    );
  }
  if (m.state === "open") {
    return (
      <div>
        <h1 className="mb-2 text-xl font-bold">{name}</h1>
        <MockExam id={m.id} endsAt={m.endsAt} questions={m.questions} />
      </div>
    );
  }
  const pass = passMark(m.paper);
  const pc = Math.round((m.score / m.total) * 100);
  const lessons = [...new Map(m.answers.map((a) => [a.unit, a.unitTitle]))].map(([unit, title]) => {
    const own = m.answers.filter((a) => a.unit === unit);
    return { unit, title, total: own.length, right: own.filter((a) => a.picked === a.right).length };
  }).sort((a, b) => a.right / a.total - b.right / b.total);
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageTitle title={name} back={{ href: `/student/exams/mocks?paper=${m.paper}`, label: MOCK.title }} />
      <Card className="-mt-4">
        <p className={`text-5xl font-bold tabular-nums ${pc >= pass ? "text-emerald-700" : "text-red-700"}`}>{pc}%</p>
        <p className="mt-2 text-lg font-semibold">{pc >= pass ? MOCK.pass : MOCK.fail}</p>
        <p className="text-ink-600">{QUIZ.score(m.score, m.total)}</p>
        {info.passNote && <p className="mt-1 text-sm text-ink-500">{info.passNote}</p>}
        {m.number && (
          <div className="mt-5 flex flex-wrap gap-3">
            {m.number < mocksOf(m.paper).length && <MockStart paper={m.paper} number={m.number + 1} instant={m.instant} primary className="flex-1 basis-48">{MOCK.nextMock(m.number + 1)}</MockStart>}
            <MockStart paper={m.paper} number={m.number} instant={m.instant} className="flex-1 basis-40">{MOCK.again}</MockStart>
          </div>
        )}
      </Card>
      <section>
        <h2 className="mb-3 font-semibold">{MOCK.byArea}</h2>
        <Card className="divide-y divide-ink-100 p-0">
          {lessons.map((l) => (
            <Link key={l.unit} href={`/student/exams/${m.paper}/${l.unit}`} className="block px-4 py-3 hover:bg-ink-50">
              <span className="mb-2 flex justify-between gap-3 text-sm"><span className="font-medium">{l.title}</span><span className="shrink-0 tabular-nums">{l.right} / {l.total}</span></span>
              <ProgressBar value={(l.right / l.total) * 100} />
            </Link>
          ))}
        </Card>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">{MOCK.review}</h2>
        <ol className="space-y-3">
          {m.answers.map((a, i) => {
            const ok = a.picked === a.right;
            return (
              <li key={i}>
                <details open={!ok} className={`rounded-xl border-l-4 bg-white p-4 ring-1 ring-ink-100 ${ok ? "border-emerald-500" : "border-red-400"}`}>
                  <summary className="cursor-pointer font-medium">{i + 1}. {a.q}</summary>
                  {a.picked === null && <p className="mt-3 text-red-800">{MOCK.blank}</p>}
                  <Feedback ask={a} picked={a.picked} />
                </details>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
