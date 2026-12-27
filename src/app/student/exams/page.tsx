import Link from "next/link";
import { Bar, PaperCode, PaperPicker, Tile } from "@/components/acca/bits";
import { Icon } from "@/components/icons";
import { InstallApp } from "@/components/install-app";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { hasCalcs } from "@/content/acca";
import { paperInfo } from "@/content/acca/info";
import { ACCA, DAILY_GOAL } from "@/content/acca/text";
import { BRAND } from "@/content/brand";
import { answeredToday, myPapers, paperProgress } from "@/lib/acca";
import { requireUser } from "@/lib/auth";
import { studyStreak } from "@/lib/data";
import { daysUntil } from "@/lib/time";

export const metadata = { title: ACCA.homeTitle };

export default async function AccaHome() {
  const user = await requireUser("student");
  const papers = await myPapers(user.id);
  if (papers.length === 0) {
    return (
      <div>
        <PageTitle title={ACCA.chooseTitle} />
        <p className="-mt-5 mb-8 text-ink-600">{ACCA.chooseText}</p>
        <PaperPicker chosen={[]} />
      </div>
    );
  }
  const [progress, today, streak] = await Promise.all([Promise.all(papers.map((p) => paperProgress(user.id, p.paper))), answeredToday(user.id), studyStreak(user.id)]);
  const due = progress.reduce((n, p) => n + p.due, 0);
  return (
    <div className="space-y-10">
      <InstallApp appName={BRAND.name} />
      <section className="rounded-2xl bg-ink-950 p-6 text-white sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{ACCA.homeTitle}</h1>
        <p className="mt-2 max-w-xl text-ink-300">{ACCA.homeLead}</p>
        <Link href="/student/exams/practice?mode=mix" className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-sun-400 px-8 text-lg font-bold text-ink-950 hover:bg-sun-300 sm:inline-flex sm:w-auto">
          <Icon name="bolt" className="h-5 w-5" /> {ACCA.mix}
        </Link>
        <div className="mt-6">
          <div className="flex flex-wrap justify-between gap-2 text-sm"><span>{ACCA.goal(today, DAILY_GOAL)}</span>{streak.current > 0 && <span>{streak.current}-day streak</span>}</div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-sun-400" style={{ width: `${Math.min(100, (today / DAILY_GOAL) * 100)}%` }} /></div>
        </div>
      </section>

      <section>
        <SectionTitle title={ACCA.yourPapers} href="/student/exams/papers" linkLabel={ACCA.change} />
        <div className="grid gap-3 lg:grid-cols-2">
          {progress.map((p, i) => {
            const info = paperInfo(p.paper);
            const exam = papers[i].exam_on;
            const days = exam ? daysUntil(exam) : -1;
            return (
              <Card key={p.paper} className="flex items-center gap-2 p-0">
                <Link href={`/student/exams/${p.paper}`} className="flex min-w-0 flex-1 items-center gap-4 rounded-l-xl py-5 pl-4 pr-2 hover:bg-ink-50">
                  <PaperCode code={info.code} level={info.level} />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{info.name}</p>
                    <p className="mb-2 text-sm text-ink-500">{ACCA.known(p.right, p.total)}{days >= 0 ? ` · ${ACCA.examIn(days)}` : ""}</p>
                    <Bar value={p.right} total={p.total} level={info.level} />
                  </div>
                </Link>
                <Link href={`/student/exams/practice?paper=${p.paper}&mode=mix`} aria-label={ACCA.quickFor(info.name)} className="mr-3 flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl bg-blue-700 text-xs font-bold text-white hover:bg-blue-800"><Icon name="bolt" className="h-5 w-5" />{ACCA.mix}</Link>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Tile href={due ? "/student/exams/practice?mode=due" : "/student/exams/practice?mode=mix"} icon="refresh" title={ACCA.due} text={due ? ACCA.dueText(due) : ACCA.dueNone} />
        {papers.some((p) => hasCalcs(p.paper)) && <Tile href="/student/exams/practice?mode=calc" icon="chart" title={ACCA.calc} text={ACCA.calcText} />}
        <Tile href="/student/exams/listen" icon="play" title={ACCA.listen} text={ACCA.listenText} />
        <Tile href="/student/exams/mocks" icon="clock" title={ACCA.mocks} text={ACCA.mocksText} />
        <Tile href="/student/exams/past" icon="file" title={ACCA.past} text={ACCA.pastText} />
        <Tile href="/student/exams/practice?mode=weak" icon="target" title={ACCA.weak} text={ACCA.weakText} />
      </section>
    </div>
  );
}
