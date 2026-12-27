"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GameView } from "@/content/games";

export type Live = GameView & { /** When this view arrived, on this device's clock. */ at: number };

/** Keeps a live game up to date: asks, waits for news, asks again. */
export function useGame(id: number, first: GameView) {
  const [game, setGame] = useState<Live>(() => ({ ...first, at: 0 }));
  const [lost, setLost] = useState(false);
  const ref = useRef(game);
  const put = useCallback((g: GameView) => {
    const next = { ...g, at: performance.now() };
    ref.current = next;
    setGame(next);
  }, []);
  useEffect(() => {
    const ctl = new AbortController();
    let v = "";
    (async () => {
      while (!ctl.signal.aborted && ref.current.status !== "done") {
        try {
          const r = await fetch(`/api/live/game/${id}?v=${encodeURIComponent(v)}`, { signal: ctl.signal, cache: "no-store" });
          if (r.status === 404) return;
          if (!r.ok) throw new Error(String(r.status));
          const g = (await r.json()) as GameView;
          v = g.v;
          put(g);
          setLost(false);
        } catch {
          if (ctl.signal.aborted) return;
          setLost(true);
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
    })();
    return () => ctl.abort();
  }, [id, put]);
  const send = useCallback(async (body: Record<string, unknown>) => {
    try {
      const r = await fetch(`/api/live/game/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (r.ok || r.status === 409) put((await r.json()) as GameView);
      return r.ok;
    } catch {
      setLost(true);
      return false;
    }
  }, [id, put]);
  return { game, lost, send };
}

/** Milliseconds left until the answers open and until they close, counted on this device. */
export function useClock(game: Live) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (game.status !== "question") return;
    const t = setInterval(() => setNow(performance.now()), 100);
    return () => clearInterval(t);
  }, [game.status, game.index]);
  const gone = game.at && now > game.at ? now - game.at : 0;
  return { opens: Math.max(0, game.opensIn - gone), closes: Math.max(0, game.closesIn - gone) };
}

/** A short sound, made here so no sound file is needed. */
export function beep(kind: "right" | "wrong" | "go" | "win") {
  try {
    const w = window as unknown as { __beep?: AudioContext };
    const c = (w.__beep ??= new AudioContext());
    const notes = { right: [660, 880], wrong: [240, 190], go: [520], win: [523, 659, 784, 1047] }[kind];
    notes.forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * 0.12;
      o.frequency.value = f;
      o.type = kind === "wrong" ? "triangle" : "sine";
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + 0.22);
    });
  } catch { /* no sound on this device */ }
}
