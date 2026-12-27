"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ANSWER_LOOKS, GAME_TEXT as T, type GameView } from "@/content/games";
import { Button } from "@/components/ui";
import { beep, useClock, useGame } from "./use-game";
import { Podium, Scoreboard, TimeBar } from "./parts";

/** The tutor's screen, made to be read from the back of the room or in a shared screen. */
export function GameHost({ id, first }: { id: number; first: GameView }) {
  const { game: g, lost, send } = useGame(id, first);
  const { opens, closes } = useClock(g);
  const [names, setNames] = useState(false);
  const [sound, setSound] = useState(true);
  const last = g.index >= g.total - 1;
  useEffect(() => {
    if (!sound) return;
    if (g.status === "question") beep("go");
    if (g.status === "done") beep("win");
  }, [g.status, g.index, sound]);
  const next = () => send({ do: "next", index: g.index });
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="min-w-0 flex-1 text-xl font-bold">{g.title}</h1>
        <span className="text-sm text-ink-600">{T.players(g.players)}</span>
        <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={sound} onChange={(e) => setSound(e.target.checked)} />{T.sound}</label>
        <button type="button" onClick={() => setNames(!names)} className="text-sm font-medium text-brand-700 underline">{names ? T.hideNames : T.showNames}</button>
        {g.status !== "done" && <button type="button" onClick={() => window.confirm(T.endAsk) && send({ do: "end" })} className="text-sm font-medium text-red-700 underline">{T.end}</button>}
      </div>
      {lost && <p role="status" className="rounded-lg bg-sun-50 px-3 py-2 text-sm text-sun-700">{T.offline}</p>}

      {g.status === "lobby" && (
        <>
          <section className="rounded-2xl bg-brand-900 p-6 text-center text-white sm:p-10">
            <p className="text-lg">{T.joinAt}</p>
            <p className="my-3 font-mono text-5xl font-black tracking-[0.2em] sm:text-7xl">{g.code}</p>
            <p className="text-sm text-brand-100">{T.tapJoin}</p>
          </section>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={next} disabled={!g.players} className="px-6 py-3 text-base">{T.begin}</Button>
            <p className="text-sm text-ink-600">{g.players ? T.players(g.players) : T.lobby}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {g.host?.players.map((p) => (
              <li key={p.id} className="flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-2 text-sm font-semibold ring-1 ring-ink-100">
                {p.nickname}{names && <span className="font-normal text-ink-600">{p.real}</span>}
                <button type="button" onClick={() => send({ do: "remove", player: p.id })} aria-label={`${T.remove} ${p.nickname}`} className="h-7 w-7 rounded-full text-ink-500 hover:bg-red-50 hover:text-red-700">×</button>
              </li>
            ))}
          </ul>
        </>
      )}

      {(g.status === "question" || g.status === "reveal") && g.question && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-ink-600">
            <span className="flex-1">{T.question(g.index + 1, g.total)}</span>
            {g.status === "question" && <span aria-live="polite">{T.answers(g.host?.answered ?? 0, g.players)}</span>}
            {g.status === "question"
              ? <Button variant="secondary" onClick={() => send({ do: "close" })}>{T.closeNow}</Button>
              : <Button onClick={next} className="px-6 py-3 text-base">{last ? T.finish : T.next}</Button>}
          </div>
          <p className="rounded-2xl bg-white p-6 text-center text-2xl font-bold leading-snug ring-1 ring-ink-100 sm:text-3xl">{g.question.prompt}</p>
          {g.status === "question" && (opens > 0 ? <p className="text-center text-xl font-semibold text-brand-700">{T.getReady}</p> : <TimeBar closes={closes} seconds={g.seconds} />)}
          <ul className="grid gap-3 sm:grid-cols-2">
            {g.question.options.map((o, i) => {
              const look = ANSWER_LOOKS[i];
              const n = g.reveal?.counts[i] ?? 0;
              const right = g.reveal?.correct === i;
              return (
                <li key={i} className={`flex items-center gap-3 rounded-xl p-4 text-lg font-semibold text-white ${look.cls} ${g.reveal && !right ? "opacity-45" : ""} ${right ? "ring-4 ring-emerald-400 ring-offset-2" : ""}`}>
                  <span aria-hidden className="text-2xl">{look.shape}</span><span className="min-w-0 flex-1 break-words">{o}</span>
                  {g.reveal && <span className="tabular-nums">{right ? "✓ " : ""}{n}</span>}
                </li>
              );
            })}
          </ul>
          {g.reveal && (
            <div className="grid gap-5 lg:grid-cols-2">
              {g.reveal.explanation && <div className="rounded-xl bg-emerald-50 p-4 text-emerald-950"><p className="text-xs font-semibold">{T.rightAnswer}: {g.question.options[g.reveal.correct]}</p><p className="mt-1">{g.reveal.explanation}</p></div>}
              <Scoreboard rows={names && g.host ? g.host.players.slice(0, 5).map((p) => ({ ...p, gained: g.top.find((t) => t.id === p.id)?.gained })) : g.top} names={names} big />
            </div>
          )}
        </section>
      )}

      {g.status === "done" && (
        <section className="space-y-6">
          {g.top.length > 0 && <Podium top={g.top} />}
          <div className="mx-auto max-w-xl"><Scoreboard rows={g.host?.players ?? g.top} names={names} /></div>
          <p className="flex justify-center gap-5 text-sm font-semibold"><Link href={`/tutor/games/${id}?results=1`} className="text-brand-700 underline">{T.results}</Link><Link href="/tutor/games" className="text-brand-700 underline">{T.start}</Link></p>
        </section>
      )}
    </div>
  );
}
