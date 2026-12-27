import Link from "next/link";
import { PaperCode } from "@/components/acca/bits";
import { PaperFacts } from "@/components/acca/facts";
import { EpisodeList, PlayerProvider } from "@/components/acca/player";
import { SampleQuiz } from "@/components/acca/quiz";
import { sample } from "@/components/acca/showcase";
import { episodesOf, unitsOf } from "@/content/acca";
import type { PaperInfo } from "@/content/acca/info";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { currentUser } from "@/lib/auth";

type Words = { back: { href: string; label: string }; as: "acca" | "exams"; cta: string; open: string; samples: string; syllabus: string; podcast: string; disclaimer: string };

/** The public page of one paper or exam: its facts, five questions to try, its lessons and an episode. */
export async function PaperLanding({ info, words }: { info: PaperInfo; words: Words }) {
  const units = unitsOf(info.id);
  const episodes = episodesOf(info.id).slice(0, 1);
  const user = await currentUser();
  const start = user?.role === "student" ? { href: `/student/exams/${info.id}`, label: words.open } : ACCA_SIGNUP.open ? { href: `/signup?as=${words.as}&paper=${info.id}`, label: words.cta } : null;
  return (
    <PlayerProvider save={false}>
      <Link href={words.back.href} className="text-sm font-medium text-ink-500 hover:text-ink-900">← {words.back.label}</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)]">
        <div>
          <PaperCode code={info.code} level={info.level} className="h-14 w-18 text-xl" />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{info.name}</h1>
          <p className="mt-3 text-lg text-ink-600">{info.line}</p>
          {start ? <Link href={start.href} className="mt-6 inline-flex min-h-13 items-center rounded-lg bg-blue-700 px-6 font-semibold text-white hover:bg-blue-800">{start.label}</Link> : <p className="mt-4 text-sm text-ink-600">{ACCA_SIGNUP.paused.text}</p>}
          <div className="mt-8"><PaperFacts info={info} /></div>
          <a href={info.past.href} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-blue-700 underline">{info.past.label}</a>
        </div>
        <div className="rounded-3xl bg-ink-50 p-3 sm:p-5">
          <h2 className="mb-3 font-semibold">{words.samples}</h2>
          <SampleQuiz items={sample(units.slice(0, 5).map((u) => u.questions[0].key))} end={start ?? words.back} />
        </div>
      </div>
      <section className="mt-14">
        <h2 className="text-2xl font-bold">{words.syllabus}</h2>
        <ol className="mt-4 divide-y divide-ink-100 border-y border-ink-100">
          {units.map((u, i) => <li key={u.id} className="flex gap-4 py-4"><span className="w-6 font-bold tabular-nums text-blue-800">{i + 1}</span><span><span className="block font-semibold">{u.title}</span><span className="text-ink-600">{u.summary}</span></span></li>)}
        </ol>
      </section>
      {episodes.length > 0 && (
        <section className="mt-10 max-w-xl">
          <h2 className="text-2xl font-bold">{words.podcast}</h2>
          <div className="mt-3"><EpisodeList episodes={episodes} /></div>
        </section>
      )}
      <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-500">{words.disclaimer}</p>
    </PlayerProvider>
  );
}
