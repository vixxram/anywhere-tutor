"use client";
import { useEffect, useRef, useState } from "react";
import { ABACUS_TEXT as T, PLAYER } from "@/content/steps/text";
import { AbacusFrame } from "./abacus-frame";

/** The beads of an abacus the child can move, and the number they show. */
function useBeads(rods: number, locked = false) {
  const [digits, setDigits] = useState<number[]>(() => Array(rods).fill(0));
  const move = (rod: number, bead: number) => {
    if (locked) return;
    setDigits((ds) => ds.map((d, i) => {
      if (i !== rod) return d;
      const five = d >= 5, ones = d % 5;
      if (bead === 0) return five ? ones : ones + 5;
      return (five ? 5 : 0) + (bead <= ones ? bead - 1 : bead);
    }));
  };
  const clear = () => !locked && setDigits(Array(rods).fill(0));
  return { digits, move, clear, value: Number(digits.join("")) };
}

/** Answer by moving the beads: the number on the abacus is the answer. */
export function BeadsAnswer({ rods, locked, onSubmit }: { rods: number; locked: boolean; onSubmit: (v: string) => void }) {
  const b = useBeads(rods, locked);
  return (
    <div className="mx-auto w-fit max-w-full space-y-4">
      <div className="max-w-full overflow-x-auto"><AbacusFrame digits={b.digits} onBead={b.move} label={T.yours} /></div>
      <div className="flex justify-center gap-3">
        <button type="button" onClick={b.clear} disabled={locked} className="min-h-14 rounded-2xl bg-ink-100 px-5 text-lg font-bold text-ink-700 disabled:opacity-50">↺ {PLAYER.clear}</button>
        <button type="button" onClick={() => onSubmit(String(b.value))} disabled={locked} className="min-h-14 rounded-2xl bg-brand-700 px-8 text-lg font-extrabold text-white disabled:bg-ink-300">{PLAYER.check}</button>
      </div>
    </div>
  );
}

/** An abacus to work on while the answer is typed below. */
export function AbacusTool({ rods }: { rods: number }) {
  const b = useBeads(rods);
  return (
    <details open className="mx-auto w-fit max-w-full rounded-2xl bg-emerald-50 p-3 ring-1 ring-emerald-200">
      <summary className="min-h-8 cursor-pointer text-center text-sm font-bold text-emerald-900">🧮 {T.tool}</summary>
      <div className="mt-2 max-w-full overflow-x-auto"><AbacusFrame digits={b.digits} onBead={b.move} label={T.yours} /></div>
      <button type="button" onClick={b.clear} className="mx-auto mt-2 block min-h-11 rounded-full bg-white px-5 text-sm font-bold text-ink-700 ring-1 ring-ink-200">↺ {PLAYER.clear}</button>
    </details>
  );
}

const flashText = (n: number, i: number) => (i === 0 ? String(n) : n < 0 ? `− ${-n}` : `+ ${n}`);

/** Numbers shown one at a time, to be added in the head. */
export function FlashNumbers({ col, ms }: { col: number[]; ms: number }) {
  // at: -1 before the start, col.length when over. `gap` is the short blank between two numbers.
  const [at, setAt] = useState(-1);
  const [gap, setGap] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (at < 0 || at >= col.length) return;
    timer.current = setTimeout(() => {
      if (gap) {
        setGap(false);
        setAt((a) => a + 1);
      } else setGap(true);
    }, gap ? 250 : ms);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [at, gap, col.length, ms]);
  const running = at >= 0 && at < col.length;
  return (
    <div className="mx-auto max-w-sm space-y-3">
      <div aria-live="off" className="flex h-36 items-center justify-center rounded-3xl bg-ink-900 text-7xl font-extrabold tabular-nums text-white">
        {running ? (gap ? "" : <span className={col[at] < 0 ? "text-rose-300" : ""}>{flashText(col[at], at)}</span>) : <span className="text-2xl text-ink-300">{at < 0 ? T.ready(col.length) : T.over}</span>}
      </div>
      {!running && (
        <button type="button" onClick={() => { setGap(false); setAt(0); }} className={`mx-auto block min-h-14 rounded-full px-8 text-lg font-extrabold ${at < 0 ? "bg-emerald-600 text-white" : "bg-white text-ink-700 ring-1 ring-ink-200"}`}>
          {at < 0 ? `▶ ${T.start}` : `↻ ${T.again}`}
        </button>
      )}
    </div>
  );
}
