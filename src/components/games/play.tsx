"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ANSWER_LOOKS, GAME_TEXT as T, type GameView } from "@/content/games";
import { beep, useClock, useGame } from "./use-game";
import { Podium, Scoreboard, TimeBar } from "./parts";

/** The learner's phone. */
export function GamePlay({ id, first }: { id: number; first: GameView }) {
  const { game: g, lost, send } = useGame(id, first);
  const { opens, closes } = useClock(g);
  const [sent, setSent] = useState<{ index: number; choice: number } | null>(null);
  const me = g.me!;
  const mine = me.choice ?? (sent?.index === g.index ? sent.choice : null);
  const right = g.reveal && mine === g.reveal.correct;
  useEffect(() => {
    if (g.status === "reveal") {
      beep(right ? "right" : "wrong");
      navigator.vibrate?.(right ? 60 : [40, 60, 40]);
    }
    if (g.status === "done") beep("win");
  }, [g.status, g.index, right]);
  if (me.removed) return <p className="rounded-xl bg-white p-6 text-center">{T.removed}</p>;
  const tap = async (choice: number) => {
    setSent({ index: g.index, choice });
    // If it did not arrive (weak signal), let them tap again.
    if (!(await send({ do: "answer", index: g.index, choice }))) setSent(null);
  };
  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div className="flex items-center gap-3 rounded-xl bg-brand-900 px-4 py-3 text-white">
        <span className="min-w-0 flex-1 truncate font-bold">{me.nickname}</span>
        {g.status !== "lobby" && <span className="font-bold tabular-nums">{me.score.toLocaleString("en-GB")}</span>}
      </div>
      {lost && <p role="status" className="rounded-lg bg-sun-50 px-3 py-2 text-sm text-sun-700">{T.offline}</p>}

      {g.status === "lobby" && (
        <section className="rounded-2xl bg-white p-6 text-center ring-1 ring-ink-100">
          <h1 className="text-lg font-bold">{g.title}</h1>
          <p className="mt-4 text-sm text-ink-600">{T.you}</p>
          <p className="text-3xl font-black text-brand-800">{me.nickname}</p>
          <button type="button" onClick={() => send({ do: "swap" })} className="mt-2 px-3 py-2 text-sm font-semibold text-brand-700 underline">{T.swap}</button>
          <p className="mt-5 animate-pulse text-sm font-medium text-ink-600">{T.waiting}</p>
        </section>
      )}

      {g.status === "question" && g.question && (
        <section className="space-y-4">
          <p className="text-sm font-semibold text-ink-600">{T.question(g.index + 1, g.total)}</p>
          <h1 className="text-xl font-bold leading-snug">{g.question.prompt}</h1>
          {opens > 0 ? <p className="py-10 text-center text-2xl font-bold text-brand-700">{T.getReady}</p> : (
            <>
              <TimeBar closes={closes} seconds={g.seconds} />
              <div className="grid gap-3">
                {g.question.options.map((o, i) => (
                  <button key={i} type="button" disabled={mine != null || closes === 0} aria-pressed={mine === i} onClick={() => tap(i)}
                    className={`flex min-h-16 items-center gap-3 rounded-xl px-4 py-3 text-left text-lg font-semibold text-white transition active:scale-[0.98] ${ANSWER_LOOKS[i].cls} ${mine != null && mine !== i ? "opacity-35" : ""} ${mine === i ? "ring-4 ring-ink-900/70 ring-offset-2" : ""}`}>
                    <span aria-hidden className="text-2xl">{ANSWER_LOOKS[i].shape}</span><span className="min-w-0 break-words">{o}</span>
                  </button>
                ))}
              </div>
              <p role="status" className="min-h-6 text-center font-semibold text-brand-800">{mine != null ? T.answered : closes === 0 ? T.timeUp : ""}</p>
            </>
          )}
        </section>
      )}

      {g.status === "reveal" && g.question && g.reveal && (
        <section className="space-y-4" aria-live="polite">
          <div className={`rounded-2xl p-6 text-center text-white ${right ? "bg-emerald-700" : "bg-ink-700"}`}>
            <p className="text-3xl font-black">{right ? T.right[g.index % T.right.length] : mine == null ? T.noAnswer : T.wrong}</p>
            {right && <p className="mt-1 text-lg font-semibold">{T.points(me.points)}{me.streak > 1 && ` · 🔥 ${T.streak(me.streak)}`}</p>}
            <p className="mt-2 text-sm">{T.place(me.place, g.players)}</p>
          </div>
          <div className="rounded-xl bg-white p-4 text-sm ring-1 ring-ink-100">
            <p className="text-ink-600">{g.question.prompt}</p>
            <p className="mt-1 font-bold text-emerald-800">✓ {g.question.options[g.reveal.correct]}</p>
            {g.reveal.explanation && <p className="mt-2">{g.reveal.explanation}</p>}
          </div>
          <Scoreboard rows={g.top} me={me.id} />
        </section>
      )}

      {g.status === "done" && (
        <section className="space-y-6">
          <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-ink-100">
            <h1 className="text-sm font-semibold text-ink-600">{T.over} · {T.yourScore}</h1>
            <p className="text-4xl font-black text-brand-800">{me.score.toLocaleString("en-GB")}</p>
            <p className="mt-1 text-sm">{T.place(me.place, g.players)}</p>
          </div>
          {g.top.length > 0 && <Podium top={g.top} />}
          {g.review && (g.review.length ? (
            <div><h2 className="font-semibold">{T.review}</h2>
              <ul className="mt-2 space-y-2">{g.review.map((r, i) => <li key={i} className="rounded-xl bg-white p-4 text-sm ring-1 ring-ink-100"><p>{r.prompt}</p><p className="mt-1 font-bold text-emerald-800">✓ {r.right}</p>{r.explanation && <p className="mt-1 text-ink-600">{r.explanation}</p>}</li>)}</ul>
            </div>
          ) : <p className="text-center font-semibold text-emerald-800">{T.allRight} 🌟</p>)}
          {g.quizId && <p className="text-center"><Link href={`/student/quizzes/${g.quizId}`} className="font-semibold text-brand-700 underline">{T.playAgain}</Link></p>}
        </section>
      )}
    </div>
  );
}
