import Link from "next/link";
import { ActionButton, ActionForm } from "@/components/action-form";
import { Refresh } from "@/components/refresh";
import { Card, PageTitle } from "@/components/ui";
import { GAME_TEXT as T, LEAGUE_TEXT as L } from "@/content/games";
import { joinByCode } from "@/app/game-actions";
import { requireUser } from "@/lib/auth";
import { leaguesOf, openGamesFor } from "@/lib/games";

export const metadata = { title: T.title };

export default async function StudentGames() {
  const user = await requireUser("student");
  const [open, leagues] = await Promise.all([openGamesFor(user), leaguesOf(user.id)]);
  return (
    <div className="mx-auto max-w-xl space-y-6">
      <Refresh seconds={10} />
      <PageTitle title={T.title} />
      {open.length === 0 ? <p className="text-sm text-ink-600">{T.none}</p> : open.map((g) => (
        <Card key={g.id} className="flex flex-wrap items-center gap-4 border-emerald-300 bg-emerald-50">
          <div className="min-w-0 flex-1"><p className="text-xs font-semibold text-emerald-800">{T.open}</p><p className="font-bold">{g.title}</p><p className="text-sm text-ink-600">{g.host}</p></div>
          <Link href={`/student/games/${g.id}`} className="rounded-lg bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800">{T.join}</Link>
        </Card>
      ))}
      <Card>
        <ActionForm action={joinByCode} className="flex flex-wrap items-end gap-3">
          <label className="flex-1 text-sm font-medium">{T.codeLabel}
            <input name="code" required maxLength={8} autoCapitalize="characters" autoComplete="off" spellCheck={false} className="mt-1 w-full rounded-lg border border-ink-200 p-3 text-center font-mono text-2xl font-bold uppercase tracking-[0.3em]" />
          </label>
          <ActionButton pending="…" className="py-3.5">{T.join}</ActionButton>
        </ActionForm>
        <p className="mt-2 text-xs text-ink-500">{T.codeHelp}</p>
      </Card>
      {leagues.length > 0 && <Link href="/student/league" className="block text-center font-semibold text-brand-700 underline">{L.title}</Link>}
    </div>
  );
}
