"use client";
import { useEffect, useRef, useState } from "react";
import { chime } from "@/components/steps/voice";
import { isPicture } from "@/content/steps/mark";
import { PLAY } from "@/content/school/games";
import type { Ask, GameSet } from "@/content/school/types";
import { AskBody } from "../ask-card";
import type { Result } from "../store";

export type Over = { won: boolean; line: string; results: Result[] };
export type GameProps = { set: GameSet; end: (o: Over) => void };

/** Deals the questions of a round one by one, and remembers what was picked. */
export function useDeal(asks: Ask[]) {
  const [at, setAt] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  return {
    ask: asks[at % asks.length],
    at,
    results,
    right: results.filter((r) => r.picked === r.ask.right).length,
    /** Note an answer and move on. Returns all the answers so far. */
    answer(picked: string): Result[] {
      const all = [...results, { ask: asks[at % asks.length], picked }];
      setResults(all);
      setAt(at + 1);
      return all;
    },
    skip: () => setAt(at + 1),
  };
}

/** A timer that stops when the game is left. */
export function useLater() {
  const t = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (t.current) clearTimeout(t.current); }, []);
  return (f: () => void, ms: number) => { t.current = setTimeout(f, ms); };
}

/** A question inside a game. Right answers move on by themselves; a wrong one waits, so it is read. */
export function Quiz({ ask, onDone, quick = false, hide = [] }: { ask: Ask; onDone: (picked: string) => void; /** Move on fast after a mistake too. */ quick?: boolean; hide?: string[] }) {
  const [picked, setPicked] = useState<string | null>(null);
  const later = useLater();
  function pick(o: string) {
    setPicked(o);
    const right = o === ask.right;
    if (right) chime.right(); else chime.wrong();
    if (right || quick) later(() => onDone(o), right ? 550 : 1300);
  }
  const wrong = picked !== null && picked !== ask.right;
  return (
    <div className="rounded-2xl bg-white p-4 text-ink-900 shadow-sm ring-1 ring-ink-100 sm:p-6">
      <AskBody ask={ask} small />
      <div className="mt-4 grid gap-2 sm:grid-cols-2" lang={ask.lang}>
        {ask.options.map((o) => {
          const good = picked !== null && o === ask.right, bad = picked === o && !good, gone = hide.includes(o);
          return (
            <button key={o} type="button" disabled={picked !== null || gone} onClick={() => pick(o)}
              className={`min-h-13 touch-manipulation rounded-xl border-2 px-3 py-2.5 font-semibold ${isPicture(o) ? "text-3xl" : ""} ${gone ? "invisible" : good ? "border-emerald-600 bg-emerald-100" : bad ? "game-shake border-red-500 bg-red-50" : "border-ink-200 hover:border-brand-500 hover:bg-brand-50 active:bg-brand-100"}`}>{o}</button>
          );
        })}
      </div>
      <div aria-live="polite">
        {wrong && !quick && (
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-sun-50 p-3">
            <p className="min-w-0 flex-1 basis-52 text-sm" lang={ask.lang}>{ask.why}</p>
            <button type="button" onClick={() => onDone(picked)} className="min-h-11 rounded-lg bg-ink-900 px-6 font-bold text-white hover:bg-ink-800">{PLAY.next}</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** The strip over a game: lives, score, time. */
export function Strip({ children }: { children: React.ReactNode }) {
  return <div className="mb-3 flex min-h-8 flex-wrap items-center justify-between gap-3 font-bold tabular-nums">{children}</div>;
}
export const Lives = ({ n, of = 3 }: { n: number; of?: number }) => <span role="img" aria-label={PLAY.lives(n)}>{Array.from({ length: of }, (_, i) => <span key={i} className={i < n ? "" : "opacity-25 grayscale"}>❤️</span>)}</span>;

export function mix<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
