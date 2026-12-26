import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PlayRoom } from "@/components/steps/play";
import { isStepsSubject, levelName } from "@/content/steps/levels";
import { STEPS_NAMES } from "@/content/steps/look";
import { buildPlay, type PlaySet } from "@/content/steps/play";
import { PLAY_TEXT as T } from "@/content/steps/text";
import { requireUser } from "@/lib/auth";
import { stepsToday } from "@/lib/steps";

export const metadata = { title: T.title };

const playable = (s: PlaySet) => s.pairs.length >= 4 || s.judge.length >= 4 || s.quick.length >= 5;

/** Games from the unit the child is on. Extra practice: nothing is saved. */
export default async function PlayPage({ params, searchParams }: PageProps<"/student/prof-lakaz/play/[subject]">) {
  const user = await requireUser("student");
  const { subject } = await params;
  if (!isStepsSubject(subject)) notFound();
  const t = await stepsToday(user.id);
  const track = t?.subjects.find((s) => s.subject === subject);
  if (!track || track.status === "paused") redirect("/student/prof-lakaz");
  if (track.status === "placing") redirect(`/student/prof-lakaz/${subject}`);
  const n = Math.max(1, Math.min(9999, Math.floor(Number((await searchParams).n)) || 1));
  // A unit with nothing to play (tracing, for one) borrows the games of the unit before it.
  let set: PlaySet | null = null;
  for (let u = track.unit; u >= 0 && !set; u--) {
    const s = buildPlay(track.level, subject, u, user.id * 7919 + track.level * 131 + u * 17 + n);
    if (playable(s)) set = s;
  }
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link href="/student/prof-lakaz" className="inline-flex min-h-11 items-center font-bold text-brand-700">← {T.back}</Link>
      {set ? <PlayRoom key={n} set={set} subject={subject} level={track.level} levelName={`${STEPS_NAMES[subject]} · ${levelName(subject, track.level)}`} next={`/student/prof-lakaz/play/${subject}?n=${n + 1}`} /> : <p className="rounded-3xl bg-white p-8 text-center text-lg font-semibold">{T.none}</p>}
    </div>
  );
}
