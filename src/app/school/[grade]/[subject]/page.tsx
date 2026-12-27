import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { OtherGrades, placeFrom, placeName, SchoolBar, schoolStudent, SubjectHead } from "@/components/school/bits";
import { DoneTick } from "@/components/school/local";
import { chaptersOf, papersOf } from "@/content/school";
import { stageOf, subjectInfo } from "@/content/school/info";
import { SCHOOL, SUBJECT_PAGE as T } from "@/content/school/text";
import { finishedLessons } from "@/lib/school";

export async function generateMetadata({ params }: PageProps<"/school/[grade]/[subject]">): Promise<Metadata> {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject), stage = stageOf(p.grade);
  return { title: `${placeName(p)}: lessons, practice and papers (${stage.code})`, description: `Free ${placeName(p)} for ${stage.code} in Mauritius: ${chaptersOf(p.grade, p.subject).slice(0, 5).map((c) => c.title).join(", ")} and more, with practice, printable papers and games.`, alternates: { canonical: `/school/${p.grade}/${p.subject}` } };
}

export default async function SubjectPage({ params }: PageProps<"/school/[grade]/[subject]">) {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject);
  const base = `/school/${p.grade}/${p.subject}`;
  const chapters = chaptersOf(p.grade, p.subject);
  const student = await schoolStudent();
  const done = student && new Set(await finishedLessons(student.id, p.grade, p.subject));
  const tools = [
    { href: `${base}/practice`, icon: "bolt", t: T.practiseAll, d: T.practiseText },
    { href: `${base}/papers`, icon: "file", t: T.papers, d: T.papersText(papersOf(p.grade, p.subject)) },
    { href: `${base}/games`, icon: "star", t: T.games, d: T.gamesText },
    { href: `${base}/practice?mistakes=1`, icon: "refresh", t: T.weak, d: T.weakText },
  ];
  const groups = [{ title: T.chapters, list: chapters.filter((c) => c.group === "lesson") }, { title: T.language, list: chapters.filter((c) => c.group === "language") }].filter((g) => g.list.length);
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={placeName(p)} text={`${stageOf(p.grade).code} · ${T.count(chapters.length)}`} back={{ href: `/school/${p.grade}`, label: SCHOOL.grade(p.grade) }} />
      <ul className="mb-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tools.map((t) => (
          <li key={t.t}><Link href={t.href} className="flex h-full flex-col gap-2 rounded-xl bg-white p-4 ring-1 ring-ink-200 hover:ring-2 hover:ring-brand-500 sm:flex-row sm:gap-3">
            <Icon name={t.icon} className="h-6 w-6 shrink-0 text-brand-700" />
            <span><span className="block font-bold leading-tight">{t.t}</span><span className="mt-0.5 block text-sm text-ink-600">{t.d}</span></span>
          </Link></li>
        ))}
      </ul>
      {groups.map((g) => (
        <section key={g.title} className="mb-10">
          <h2 className="mb-3 text-xl font-bold">{g.title}</h2>
          <ol className="divide-y divide-ink-100 overflow-hidden rounded-xl bg-white ring-1 ring-ink-200">
            {g.list.map((c, i) => (
              <li key={c.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:flex-nowrap">
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${subjectInfo(p.subject).gradient} font-bold tabular-nums text-white`} aria-hidden="true">{i + 1}</span>
                <div className="min-w-0 flex-1" lang={subjectInfo(p.subject).lang}>
                  <h3 className="font-semibold leading-snug">{c.title}</h3>
                  <p className="line-clamp-2 text-sm text-ink-600">{c.summary}</p>
                  <span lang="en"><DoneTick grade={p.grade} subject={p.subject} chapter={c.id} done={done ? done.has(c.id) : null} /></span>
                </div>
                <div className="flex w-full gap-2 sm:w-auto">
                  <Link href={`${base}/${c.id}`} aria-label={`${T.lesson}: ${c.title}`} className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 text-sm font-bold text-white hover:bg-brand-800"><Icon name="play" className="h-3.5 w-3.5" /> {T.lesson}</Link>
                  <Link href={`${base}/practice?chapter=${c.id}`} aria-label={`${T.practise}: ${c.title}`} className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg px-4 text-sm font-semibold ring-1 ring-ink-200 hover:bg-ink-50">{T.practise}</Link>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <h2 className="mb-3 text-sm font-semibold text-ink-600">{T.other}</h2>
      <OtherGrades grade={p.grade} subject={p.subject} />
    </div>
  );
}
