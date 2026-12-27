import Link from "next/link";
import { notFound } from "next/navigation";
import { saveExamDate } from "@/app/acca-actions";
import { Bar, PaperCode, Tile } from "@/components/acca/bits";
import { PaperFacts } from "@/components/acca/facts";
import { SubmitButton } from "@/components/submit-button";
import { Card } from "@/components/ui";
import { episodesOf } from "@/content/acca";
import { isPaper, paperInfo } from "@/content/acca/info";
import { ACCA } from "@/content/acca/text";
import { WRITTEN_PAPERS } from "@/content/acca/written";
import { WRITTEN } from "@/content/acca/written-text";
import { myPapers, paperProgress } from "@/lib/acca";
import { SaveOffline } from "@/components/offline/save-button";
import { OFFLINE } from "@/content/offline";
import { requireUser } from "@/lib/auth";
import { daysUntil } from "@/lib/time";

export async function generateMetadata({ params }: PageProps<"/student/exams/[paper]">) {
  const { paper } = await params;
  return { title: isPaper(paper) ? `${paperInfo(paper).code} ${paperInfo(paper).name}` : ACCA.homeTitle };
}

export default async function PaperPage({ params }: PageProps<"/student/exams/[paper]">) {
  const user = await requireUser("student");
  const { paper } = await params;
  if (!isPaper(paper)) notFound();
  const info = paperInfo(paper);
  const [progress, mine] = await Promise.all([paperProgress(user.id, paper), myPapers(user.id)]);
  const exam = mine.find((m) => m.paper === paper)?.exam_on ?? null;
  const days = exam ? daysUntil(exam) : -1;
  // The recordings take about 4 KB a second.
  const audioMb = String(Math.round((episodesOf(paper).reduce((n, e) => n + e.seconds, 0) * 4100) / 1e6) || "");
  const go = (mode: string) => `/student/exams/practice?paper=${paper}&mode=${mode}`;
  return (
    <div className="space-y-8">
      <div>
        <Link href="/student/exams" className="text-sm font-medium text-ink-500 hover:text-ink-900">← {ACCA.homeTitle}</Link>
        <div className="mt-3 flex items-center gap-4">
          <PaperCode code={info.code} level={info.level} className="h-14 w-16 text-lg" />
          <div><h1 className="text-2xl font-bold leading-tight tracking-tight">{info.name}</h1><p className="text-ink-600">{info.line}</p></div>
        </div>
      </div>
      <Card>
        <p className="mb-2 text-sm text-ink-600">{ACCA.known(progress.right, progress.total)}{days >= 0 ? ` · ${ACCA.examIn(days)}` : ""}</p>
        <Bar value={progress.right} total={progress.total} level={info.level} />
        <Link href={go("mix")} className="mt-5 flex min-h-13 items-center justify-center rounded-xl bg-blue-700 px-8 font-bold text-white hover:bg-blue-800 sm:inline-flex">{ACCA.mix}</Link>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Tile href={go(progress.due ? "due" : "mix")} icon="refresh" title={ACCA.due} text={progress.due ? ACCA.dueText(progress.due) : ACCA.dueNone} />
        <Tile href={`/student/exams/mocks?paper=${paper}`} icon="clock" title={ACCA.mocks} text={ACCA.mocksText} />
        {WRITTEN_PAPERS.includes(paper) && <Tile href={`/student/exams/written?paper=${paper}`} icon="pencil" title={WRITTEN.tile} text={WRITTEN.tileText} />}
        <Tile href="/student/exams/listen" icon="play" title={ACCA.listen} text={ACCA.listenText} />
        <Tile href="/student/exams/past" icon="file" title={ACCA.past} text={ACCA.pastText} />
      </div>
      <section>
        <h2 className="mb-3 font-semibold">{ACCA.lessons}</h2>
        <Card className="divide-y divide-ink-100 p-0">
          {progress.units.map((u, i) => (
            <Link key={u.id} href={`/student/exams/${paper}/${u.id}`} className="flex min-h-18 items-center gap-4 px-4 py-3 hover:bg-ink-50">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${u.right === u.total ? "bg-emerald-600 text-white" : "bg-ink-100 text-ink-700"}`}>{u.right === u.total ? "✓" : i + 1}</span>
              <span className="min-w-0 flex-1"><span className="block font-medium leading-snug">{u.title}</span><span className="text-sm text-ink-500">{ACCA.known(u.right, u.total)}</span></span>
              <span className="hidden w-28 sm:block"><Bar value={u.right} total={u.total} level={info.level} /></span>
              <span className="text-ink-300" aria-hidden="true">›</span>
            </Link>
          ))}
        </Card>
        <div className="mt-4"><SaveOffline user={user.id} learner={user.name.split(" ")[0]} keys={progress.units.map((u) => `acca.${paper}.${u.id}`)} label={OFFLINE.savePaper} hint={audioMb ? OFFLINE.size(audioMb) : undefined} /></div>
      </section>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <form action={saveExamDate} className="flex flex-wrap items-end gap-3">
            <input type="hidden" name="paper" value={paper} />
            <label className="min-w-0 flex-1 font-semibold">{ACCA.examDate}<input type="date" name="exam_on" defaultValue={exam ?? ""} className="mt-2 block min-h-12 w-full rounded-lg border border-ink-200 bg-white px-3 font-normal" /></label>
            <SubmitButton pending="Saving..." className="min-h-12">{ACCA.examSave}</SubmitButton>
          </form>
          <p className="mt-2 text-sm text-ink-500">{ACCA.examHint}</p>
        </Card>
        <Card><PaperFacts info={info} /></Card>
      </div>
    </div>
  );
}
