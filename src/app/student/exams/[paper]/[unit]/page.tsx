import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isSkill } from "@/content/skills/info";
import { PlayButton } from "@/components/acca/player";
import { UnitNotes } from "@/components/acca/notes";
import { Card, PageTitle } from "@/components/ui";
import { episodesOf, unitOf, unitsOf } from "@/content/acca";
import { isPaper, paperInfo, studyPath } from "@/content/acca/info";
import { ACCA, LISTEN } from "@/content/acca/text";
import { WatchLesson } from "@/components/videos/lesson-player";
import { VideoCards } from "@/components/videos/list";
import { sectionsOf } from "@/content/slides";
import { lessonVideos } from "@/lib/videos";
import { SaveOffline } from "@/components/offline/save-button";
import { requireUser } from "@/lib/auth";

export async function generateMetadata({ params }: PageProps<"/student/exams/[paper]/[unit]">) {
  const { paper, unit } = await params;
  return { title: (isPaper(paper) && unitOf(paper, unit)?.title) || ACCA.homeTitle };
}

export default async function UnitPage({ params }: PageProps<"/student/exams/[paper]/[unit]">) {
  const user = await requireUser("student");
  const { paper, unit } = await params;
  const u = isPaper(paper) ? unitOf(paper, unit) : undefined;
  if (!isPaper(paper) || !u) notFound();
  if (isSkill(paper)) redirect(studyPath(paper, unit));
  const info = paperInfo(paper);
  const units = unitsOf(paper);
  const next = units[units.indexOf(u) + 1];
  const episodes = episodesOf(paper);
  const episode = episodes.find((e) => e.unit === u.id);
  const practise = `/student/exams/practice?paper=${paper}&mode=unit&unit=${u.id}`;
  const videos = await lessonVideos(user.id, { key: `acca:${paper}:${u.id}` });
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title={u.title} back={{ href: `/student/exams/${paper}`, label: `${info.code} ${info.name}` }} />
      <p className="-mt-5 text-lg text-ink-600">{u.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={practise} className="inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-6 font-bold text-white hover:bg-blue-800">{ACCA.practiseUnit}</Link>
        {episode && <PlayButton list={episodes} id={episode.id} label={`${ACCA.listen}, ${LISTEN.minutes(episode.seconds)}`} />}
        <SaveOffline user={user.id} learner={user.name.split(" ")[0]} keys={[`acca.${paper}.${u.id}`]} />
      </div>
      <div className="mt-5 space-y-3"><WatchLesson title={u.title} summary={u.summary} sections={sectionsOf(u.notes, u.title)} />{videos.length > 0 && <VideoCards videos={videos} />}</div>
      <Card className="mt-6 sm:p-8"><UnitNotes>{u.notes}</UnitNotes></Card>
      <details className="mt-4 rounded-xl border border-ink-100 bg-white">
        <summary className="cursor-pointer px-5 py-4 font-semibold">{ACCA.transcript}</summary>
        <div className="space-y-3 px-5 pb-6 leading-relaxed">
          {u.talk.map((l, i) => <p key={i} className={l.who === "A" ? "font-medium text-blue-900" : "text-ink-700"}>{l.text}</p>)}
        </div>
      </details>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Link href={practise} className="font-semibold text-blue-700 underline">{ACCA.practiseUnit}</Link>
        {next && <Link href={`/student/exams/${paper}/${next.id}`} className="text-right font-semibold text-blue-700 underline">{ACCA.nextLesson}: {next.title}</Link>}
      </div>
    </div>
  );
}
