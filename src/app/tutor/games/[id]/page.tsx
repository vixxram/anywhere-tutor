import { notFound } from "next/navigation";
import { connection } from "next/server";
import { GameHost } from "@/components/games/host";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { GAME_TEXT as T } from "@/content/games";
import { requireUser } from "@/lib/auth";
import { gameResults, getGame, isHost, viewFor } from "@/lib/games";
import { canAccess } from "@/lib/scope";

export const metadata = { title: T.title };

export default async function TutorGame({ params, searchParams }: PageProps<"/tutor/games/[id]">) {
  const user = await requireUser("tutor");
  await connection();
  const id = Number((await params).id);
  const g = Number.isInteger(id) ? getGame(id) : undefined;
  if (!g || !canAccess(user, { courseId: g.course_id })) notFound();
  if (g.status !== "done" && !isHost(user, g)) notFound();
  if (g.status !== "done" || !(await searchParams).results) {
    const view = viewFor(user, id);
    if (view && isHost(user, g)) return <GameHost id={id} first={view} />;
  }
  const r = gameResults(id);
  return (
    <div className="space-y-8">
      <PageTitle back={{ href: "/tutor/games", label: T.title }} title={g.title} />
      <Card className="p-0">
        <table className="w-full text-sm">
          <tbody>
            {r.rows.map((p, i) => (
              <tr key={p.id} className="border-t border-ink-100 first:border-0">
                <td className="w-12 px-4 py-2.5 font-bold">{i + 1}</td><td>{p.name}<span className="block text-xs text-ink-500">{p.nickname}</span></td>
                <td className="px-2 text-right text-ink-600">{p.right}/{r.asked}</td><td className="px-4 text-right font-bold tabular-nums">{p.score.toLocaleString("en-GB")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <section>
        <SectionTitle title={T.hard} />
        <Card className="divide-y divide-ink-100 p-0">
          {r.questions.map((q, i) => (
            <div key={i} className="flex gap-4 px-5 py-3 text-sm"><span className={`w-12 shrink-0 font-bold tabular-nums ${q.pct < 50 ? "text-red-700" : "text-emerald-800"}`}>{q.pct}%</span><span>{q.prompt}<span className="block text-xs text-ink-600">✓ {q.right}</span></span></div>
          ))}
        </Card>
      </section>
    </div>
  );
}
