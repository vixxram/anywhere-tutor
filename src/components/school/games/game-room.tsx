"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { newGame } from "@/app/school-actions";
import { chime } from "@/components/steps/voice";
import { gameOf, PLAY as T, type GameId } from "@/content/school/games";
import { QUIZ } from "@/content/school/text";
import type { GameSet } from "@/content/school/types";
import { bigButton, plainButton } from "../ask-card";
import { Saved } from "../saved";
import { useSave, type Place } from "../store";
import { Balloons, BeatTheClock, DodoRace, Lagoon, LeMorne, Million, Penalty, TicTacToe, Treasure, TrueFalse } from "./quiz-games";
import type { GameProps, Over } from "./shared";
import { Memory, Sandcastle, WordBuilder } from "./word-games";

const SCREENS: Record<GameId, React.ComponentType<GameProps>> = {
  memory: Memory, truefalse: TrueFalse, clock: BeatTheClock, lemorne: LeMorne, dodo: DodoRace, treasure: Treasure, tictactoe: TicTacToe,
  penalty: Penalty, balloons: Balloons, builder: WordBuilder, sandcastle: Sandcastle, lagoon: Lagoon, million: Million,
};

/** Starts a game, shows how it went, and offers another round with new questions. */
export function GameRoom({ id, place, first, signedIn }: { id: GameId; place: Place; first: GameSet; signedIn: boolean }) {
  const game = gameOf(id)!;
  const where = useMemo(() => ({ grade: place.grade, subject: place.subject }), [place.grade, place.subject]);
  const [set, setSet] = useState(first);
  const [round, setRound] = useState(0);
  const [stage, setStage] = useState<"ready" | "play" | "over">("ready");
  const [over, setOver] = useState<Over | null>(null);
  const [failed, setFailed] = useState(false);
  const saving = useSave(where, signedIn);
  const Screen = SCREENS[id];
  const games = `/school/${place.grade}/${place.subject}/games`;

  function end(o: Over) {
    setOver(o);
    setStage("over");
    if (o.won) chime.win();
    void saving.save({ kind: "game", chapter: id, title: game.name, results: o.results });
  }
  async function again() {
    setFailed(false);
    try {
      setSet(await newGame(where));
      setRound(round + 1);
      setStage("play");
    } catch {
      setFailed(true);
    }
  }
  if (stage === "play") return <div className="mx-auto max-w-3xl"><Screen key={round} set={set} end={end} /></div>;
  const missed = over?.results.filter((r) => r.picked !== r.ask.right).slice(0, 6) ?? [];
  return (
    <div className="mx-auto max-w-2xl">
      <div className={`rounded-3xl bg-gradient-to-br ${game.gradient} p-8 text-center text-white shadow-lg sm:p-12`}>
        <p className="text-7xl" aria-hidden="true">{stage === "over" ? (over?.won ? "🏆" : "💪") : game.emoji}</p>
        <h2 className="mt-4 text-3xl font-bold">{stage === "over" ? (over?.won ? T.won : T.lost) : game.name}</h2>
        <p className="mx-auto mt-3 max-w-md text-lg font-medium">{stage === "over" ? over?.line : game.how}</p>
        {stage === "over" && <Saved s={saving} />}
        <button type="button" onClick={stage === "over" ? again : () => setStage("play")} className="mt-7 block w-full touch-manipulation rounded-xl bg-white px-8 py-4 text-lg font-bold text-ink-900 shadow-lg hover:bg-ink-50 sm:mx-auto sm:w-auto sm:min-w-56">{stage === "over" ? T.again : T.start}</button>
        {failed && <p className="mt-4 font-semibold" role="alert">{QUIZ.stopped}</p>}
      </div>
      {missed.length > 0 && stage === "over" && (
        <div className="mt-6">
          <h3 className="font-semibold">{QUIZ.missed}</h3>
          <ul className="mt-3 space-y-3">{missed.map((r, i) => <li key={i} className="rounded-xl bg-white p-4 ring-1 ring-ink-100" lang={r.ask.lang}><p className="font-medium">{r.ask.q} {r.ask.show && <strong>{r.ask.show}</strong>}</p><p className="mt-1 font-semibold text-emerald-800">{r.ask.right}</p><p className="mt-1 text-sm text-ink-600">{r.ask.why}</p></li>)}</ul>
        </div>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={games} className={plainButton}>{T.others}</Link>
        {stage === "over" && <Link href={`/school/${place.grade}/${place.subject}/practice`} className={`${bigButton} !w-auto`}>{T.practise}</Link>}
      </div>
    </div>
  );
}
