"use client";
import { useState } from "react";
import { chime } from "@/components/steps/voice";
import { isPicture } from "@/content/steps/mark";
import { PLAY as T } from "@/content/school/games";
import { mix, Strip, useLater, type GameProps } from "./shared";

const PAIRS = 6;
export function Memory({ set, end }: GameProps) {
  const [cards] = useState(() => {
    // Short clues fit on a card.
    const words = [...set.words].sort((a, b) => a.m.length - b.m.length).slice(0, PAIRS);
    return mix(words.flatMap((w, pair) => [{ pair, text: w.w }, { pair, text: w.m }]));
  });
  const [up, setUp] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const later = useLater();
  function turn(i: number) {
    if (up.length === 2 || up.includes(i)) return;
    const now = [...up, i];
    setUp(now);
    if (now.length < 2) return;
    setTries(tries + 1);
    const match = cards[now[0]].pair === cards[now[1]].pair;
    if (match) chime.right();
    later(() => {
      setUp([]);
      if (!match) return;
      const all = [...found, cards[i].pair];
      setFound(all);
      if (all.length === PAIRS) end({ won: true, line: T.moves(tries + 1), results: [] });
    }, match ? 500 : 1300);
  }
  return (
    <div>
      <Strip><span>{T.moves(tries)}</span><span>🃏 {found.length} / {PAIRS}</span></Strip>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
        {cards.map((c, i) => {
          const gone = found.includes(c.pair), open = gone || up.includes(i);
          return (
            <button key={i} type="button" disabled={gone} onClick={() => turn(i)} aria-label={open ? c.text : T.square(i + 1)}
              className={`flex aspect-[4/5] touch-manipulation items-center justify-center overflow-hidden rounded-xl p-1.5 text-center font-bold leading-tight transition sm:aspect-square ${gone ? "bg-emerald-100 text-emerald-900 ring-2 ring-emerald-400" : open ? "bg-white ring-2 ring-violet-500" : "bg-gradient-to-br from-violet-600 to-purple-800 text-3xl text-white/80 hover:brightness-110"} ${open ? (isPicture(c.text) ? "text-5xl" : c.text.length > 60 ? "text-[10px] sm:text-xs" : c.text.length > 24 ? "text-xs sm:text-sm" : "text-sm sm:text-lg") : ""}`}>
              <span className="min-w-0 hyphens-auto break-words" aria-hidden={!open}>{open ? c.text : "?"}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const Clue = ({ text }: { text: string }) => <p className={`text-balance text-center font-semibold ${isPicture(text) ? "text-6xl" : "text-lg sm:text-xl"}`}>{text}</p>;

const WORDS = 6;
export function WordBuilder({ set, end }: GameProps) {
  const [round] = useState(() => set.words.slice(0, WORDS).map((x) => {
    const letters = [...x.w];
    let tiles = mix(letters);
    for (let i = 0; i < 9 && tiles.join("") === x.w; i++) tiles = mix(letters);
    return { ...x, tiles };
  }));
  const [at, setAt] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [good, setGood] = useState(0);
  const [state, setState] = useState<"" | "right" | "wrong" | "skipped">("");
  const later = useLater();
  const { w, m, tiles } = round[at];
  function next(points: number) {
    setUsed([]);
    setState("");
    if (at + 1 === round.length) end({ won: points >= Math.ceil(round.length * 0.6), line: T.score(points, round.length), results: [] });
    else setAt(at + 1);
  }
  function tap(i: number) {
    const now = [...used, i];
    setUsed(now);
    if (now.length < tiles.length) return;
    if (now.map((k) => tiles[k]).join("") === w) {
      chime.right();
      setState("right");
      setGood(good + 1);
      later(() => next(good + 1), 900);
    } else {
      chime.wrong();
      setState("wrong");
      later(() => { setUsed([]); setState(""); }, 700);
    }
  }
  return (
    <div>
      <Strip><span>{T.word(at + 1, round.length)}</span><span>⭐ {good}</span></Strip>
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-8">
        <Clue text={m} />
        <div className={`mt-6 flex justify-center gap-1 sm:gap-1.5 ${state === "wrong" ? "game-shake" : ""}`} aria-live="polite">
          {tiles.map((_, i) => <span key={i} className={`flex h-12 min-w-0 max-w-12 flex-1 items-center justify-center rounded-lg border-2 text-2xl font-bold sm:h-14 ${state === "right" ? "border-emerald-500 bg-emerald-100" : state === "wrong" ? "border-red-400 bg-red-50" : "border-dashed border-ink-300"}`}>{state === "skipped" ? [...w][i] : used[i] !== undefined ? tiles[used[i]] : ""}</span>)}
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {tiles.map((l, i) => <button key={i} type="button" disabled={used.includes(i) || state !== ""} onClick={() => tap(i)} className="h-14 w-12 touch-manipulation rounded-xl bg-indigo-800 text-2xl font-bold text-white shadow-[0_4px_0_rgba(0,0,0,0.3)] disabled:opacity-20 sm:w-14">{l}</button>)}
        </div>
        <div className="mt-7 flex justify-center gap-3 font-semibold">
          <button type="button" disabled={!used.length || state !== ""} onClick={() => setUsed(used.slice(0, -1))} className="min-h-11 rounded-lg px-5 ring-1 ring-ink-200 disabled:opacity-40">{T.undo}</button>
          <button type="button" disabled={state !== ""} onClick={() => { setState("skipped"); later(() => next(good), 1600); }} className="min-h-11 rounded-lg px-5 ring-1 ring-ink-200 disabled:opacity-40">{T.skip}</button>
        </div>
      </div>
    </div>
  );
}

const TIDE = 7, CASTLES = 4;
const plain = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase().replace(/Œ/g, "OE");
export function Sandcastle({ set, end }: GameProps) {
  const words = set.words.filter((x) => plain(x.w).length === x.w.length).slice(0, CASTLES);
  const [at, setAt] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [good, setGood] = useState(0);
  const [over, setOver] = useState(false);
  const later = useLater();
  const { w, m } = words[at];
  const letters = [...plain(w)], miss = tried.filter((l) => !letters.includes(l)).length;
  function guess(l: string) {
    const now = [...tried, l];
    setTried(now);
    if (letters.includes(l)) chime.right(); else chime.wrong();
    const lost = now.filter((x) => !letters.includes(x)).length >= TIDE, won = letters.every((x) => now.includes(x));
    if (!lost && !won) return;
    const points = good + (won ? 1 : 0);
    setGood(points);
    setOver(true);
    later(() => {
      setOver(false);
      setTried([]);
      if (at + 1 === words.length) end({ won: points >= Math.ceil(words.length * 0.6), line: T.score(points, words.length), results: [] });
      else setAt(at + 1);
    }, won ? 1300 : 2300);
  }
  const washed = miss >= TIDE;
  return (
    <div>
      <Strip><span>{T.word(at + 1, words.length)}</span><span>🏰 {good}</span></Strip>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-100">
        <div className="relative h-32 overflow-hidden bg-amber-200" role="img" aria-label={T.lives(TIDE - miss)}>
          <span className={`absolute bottom-3 right-6 text-6xl transition duration-700 ${washed ? "translate-y-10 opacity-20" : ""}`}>🏰</span>
          <span className="absolute inset-y-0 left-0 rounded-r-[40%_50%] bg-gradient-to-r from-sky-600 to-cyan-400 transition-[width] duration-700" style={{ width: `${8 + (miss / TIDE) * 84}%` }} />
        </div>
        <div className="p-5 sm:p-7">
          <Clue text={m} />
          <p className="mt-5 flex justify-center gap-1 text-2xl sm:gap-1.5 sm:text-3xl font-bold" aria-live="polite">
            {[...w].map((l, i) => <span key={i} className="flex h-12 min-w-0 max-w-11 flex-1 items-end justify-center border-b-4 border-ink-300 uppercase">{tried.includes(letters[i]) ? l : washed ? <span className="text-red-600">{l}</span> : <span className="sr-only">_</span>}</span>)}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((l) => {
              const hit = tried.includes(l) && letters.includes(l);
              return <button key={l} type="button" disabled={tried.includes(l) || over} onClick={() => guess(l)} className={`h-11 w-11 touch-manipulation rounded-lg text-lg font-bold ${hit ? "bg-emerald-600 text-white" : tried.includes(l) ? "bg-ink-100 text-ink-400 line-through" : "bg-cyan-800 text-white hover:bg-cyan-900"}`}>{l}</button>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
