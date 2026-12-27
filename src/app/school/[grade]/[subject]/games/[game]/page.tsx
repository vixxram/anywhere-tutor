import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { placeFrom, placeName, SchoolBar, schoolStudent, SubjectHead } from "@/components/school/bits";
import { GameRoom } from "@/components/school/games/game-room";
import { gameSet } from "@/content/school";
import { gameOf, PLAY } from "@/content/school/games";

export async function generateMetadata({ params }: PageProps<"/school/[grade]/[subject]/games/[game]">): Promise<Metadata> {
  return { title: gameOf((await params).game)?.name, robots: { index: false } };
}

export default async function GamePage({ params }: PageProps<"/school/[grade]/[subject]/games/[game]">) {
  const { grade, subject, game } = await params;
  const p = placeFrom(grade, subject), g = gameOf(game);
  if (!g) notFound();
  return (
    <div>
      <SchoolBar />
      <SubjectHead place={p} title={g.name} text={placeName(p)} back={{ href: `/school/${p.grade}/${p.subject}/games`, label: PLAY.title }} />
      <GameRoom id={g.id} place={p} first={gameSet(p.grade, p.subject)} signedIn={Boolean(await schoolStudent())} />
    </div>
  );
}
