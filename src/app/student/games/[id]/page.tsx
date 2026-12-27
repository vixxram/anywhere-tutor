import { redirect } from "next/navigation";
import { GamePlay } from "@/components/games/play";
import { GAME_TEXT } from "@/content/games";
import { requireUser } from "@/lib/auth";
import { joinGame, viewFor } from "@/lib/games";

export const metadata = { title: GAME_TEXT.title };

export default async function StudentGame({ params }: PageProps<"/student/games/[id]">) {
  const user = await requireUser("student");
  const id = Number((await params).id);
  if (!Number.isInteger(id) || !(await joinGame(user, id))) redirect("/student/games");
  const view = viewFor(user, id);
  if (!view) redirect("/student/games");
  return <GamePlay id={id} first={view} />;
}
