import type { Metadata } from "next";
import Link from "next/link";
import { backToSubject, placeFrom, placeName, SchoolBar, SubjectHead } from "@/components/school/bits";
import { GAMES, PLAY as T } from "@/content/school/games";
import { SUBJECT_PAGE } from "@/content/school/text";

export async function generateMetadata({ params }: PageProps<"/school/[grade]/[subject]/games">): Promise<Metadata> {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject);
  return { title: `${placeName(p)} learning games`, description: `13 free games that revise ${placeName(p)}.`, alternates: { canonical: `/school/${p.grade}/${p.subject}/games` } };
}

export default async function GamesPage({ params }: PageProps<"/school/[grade]/[subject]/games">) {
  const { grade, subject } = await params;
  const p = placeFrom(grade, subject);
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={T.title} text={`${placeName(p)}. ${SUBJECT_PAGE.gamesText}.`} back={backToSubject(p)} />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {GAMES.map((g) => (
          <li key={g.id}><Link href={`/school/${p.grade}/${p.subject}/games/${g.id}`} className={`flex h-full min-h-44 flex-col justify-between rounded-2xl bg-gradient-to-br ${g.gradient} p-4 text-white transition hover:-translate-y-0.5 hover:shadow-lg sm:p-5`}>
            <span className="text-5xl" aria-hidden="true">{g.emoji}</span>
            <span className="mt-4 rounded-lg bg-black/25 px-3 py-2"><span className="block font-bold leading-tight">{g.name}</span><span className="mt-1 block text-sm leading-snug">{g.line}</span></span>
          </Link></li>
        ))}
      </ul>
    </div>
  );
}
