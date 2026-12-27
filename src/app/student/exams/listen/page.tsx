import { EpisodeList } from "@/components/acca/player";
import { PaperCode } from "@/components/acca/bits";
import { PageTitle } from "@/components/ui";
import { episodesOf } from "@/content/acca";
import { PAPERS } from "@/content/acca/info";
import { LISTEN, ACCA } from "@/content/acca/text";
import { heardEpisodes, myPapers } from "@/lib/acca";
import { requireUser } from "@/lib/auth";

export const metadata = { title: LISTEN.title };

export default async function ListenPage() {
  const user = await requireUser("student");
  const [mine, heard] = await Promise.all([myPapers(user.id), heardEpisodes(user.id)]);
  const my = new Set(mine.map((p) => p.paper));
  // The learner's own papers first, open; the others stay one tap away.
  const papers = [...PAPERS.filter((p) => my.has(p.id)), ...PAPERS.filter((p) => !my.has(p.id))];
  return (
    <div>
      <PageTitle title={LISTEN.title} back={{ href: "/student/exams", label: ACCA.homeTitle }} />
      <p className="-mt-4 mb-8 max-w-2xl text-ink-600">{LISTEN.text} {LISTEN.downloadHint} {LISTEN.voices}</p>
      <div className="space-y-3">
        {papers.map((p) => {
          const episodes = episodesOf(p.id, heard);
          if (!episodes.length) return null;
          return (
            <details key={p.id} open={my.has(p.id)} className="group rounded-xl border border-ink-100 bg-white">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 p-3">
                <PaperCode code={p.code} level={p.level} />
                <span className="min-w-0 flex-1"><span className="block font-semibold">{p.name}</span><span className="text-sm text-ink-500">{episodes.length} episodes, {LISTEN.minutes(episodes.reduce((n, e) => n + e.seconds, 0))}</span></span>
                <span className="px-2 text-xl text-ink-400 transition group-open:rotate-90" aria-hidden="true">›</span>
              </summary>
              <div className="border-t border-ink-100 px-2 sm:px-4"><EpisodeList episodes={episodes} /></div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
