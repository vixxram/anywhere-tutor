import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { Scoreboard } from "@/components/games/parts";
import { LEAGUE_TEXT as L } from "@/content/games";
import { requireUser } from "@/lib/auth";
import { leaguesOf, leagueTable } from "@/lib/games";

export const metadata = { title: L.title };

export default async function League() {
  const user = await requireUser("student");
  const rooms = await leaguesOf(user.id);
  const tables = await Promise.all(rooms.map((r) => leagueTable(r.id)));
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <PageTitle title={L.title} />
      <p className="-mt-4 text-sm text-ink-600">{rooms.length ? L.blurb : L.off}</p>
      {rooms.map((r, i) => {
        const t = tables[i];
        const me = t.find((p) => p.userId === user.id);
        const above = me && t.filter((p) => p.points > me.points).at(-1);
        // The first five and the learner's own place. Nobody is shown as last.
        const rows = t.filter((p, n) => p.points > 0 && (n < 5 || p.userId === user.id)).map((p) => ({ id: p.userId, nickname: p.nickname, score: p.points, place: p.place }));
        return (
          <Card key={r.id}>
            <h2 className="mb-3 font-semibold">{r.name}</h2>
            {rows.length === 0 ? <p className="text-sm text-ink-600">{L.empty}</p> : <Scoreboard rows={rows} me={user.id} />}
            <p className="mt-3 text-sm font-medium text-brand-800">{!me?.points ? L.start : above ? L.toNext(above.points - me.points + 1) : L.first}</p>
          </Card>
        );
      })}
      {rooms.length > 0 && (
        <Card>
          <h2 className="font-semibold">{L.how}</h2>
          <ul className="mt-2 space-y-2 text-sm">{L.rules.map((x) => <li key={x.text} className="flex gap-2"><Icon name={x.icon} className="h-5 w-5 shrink-0 text-brand-700" />{x.text}</li>)}</ul>
        </Card>
      )}
    </div>
  );
}
