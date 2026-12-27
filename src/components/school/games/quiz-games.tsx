"use client";
import { useEffect, useState } from "react";
import { chime } from "@/components/steps/voice";
import { isPicture } from "@/content/steps/mark";
import { PLAY as T } from "@/content/school/games";
import type { Ask } from "@/content/school/types";
import { AskBody } from "../ask-card";
import { Lives, mix, Quiz, Strip, useDeal, useLater, type GameProps } from "./shared";

const score = (right: number, total: number) => T.score(right, total);
const count = (r: { ask: Ask; picked: string | null }[]) => r.filter((x) => x.picked === x.ask.right).length;

/** Right or wrong: an answer is on the card, true or not. */
export function TrueFalse({ set, end }: GameProps) {
  const [cards] = useState(() => set.asks.slice(0, 12).map((ask) => ({ ask, offered: Math.random() < 0.5 ? ask.right : mix(ask.options.filter((o) => o !== ask.right))[0] })));
  const d = useDeal(cards.map((c) => c.ask));
  const [said, setSaid] = useState<boolean | null>(null);
  const later = useLater();
  const { ask, offered } = cards[Math.min(d.at, cards.length - 1)];
  const truth = offered === ask.right;
  function next(answer: boolean) {
    // Kept as an answer to the question: judging well counts as knowing it.
    const all = d.answer(answer === truth ? ask.right : offered === ask.right ? ask.options.find((o) => o !== ask.right)! : offered);
    setSaid(null);
    if (all.length === cards.length) end({ won: count(all) >= 9, line: score(count(all), all.length), results: all });
  }
  function say(answer: boolean) {
    setSaid(answer);
    if (answer === truth) {
      chime.right();
      later(() => next(answer), 600);
    } else chime.wrong();
  }
  return (
    <div>
      <Strip><span>{d.at + 1} / {cards.length}</span><span>⭐ {d.right}</span></Strip>
      <div className={`rounded-2xl p-5 shadow-sm ring-2 transition-colors sm:p-7 ${said === null ? "bg-white ring-ink-100" : said === truth ? "bg-emerald-50 ring-emerald-500" : "game-shake bg-red-50 ring-red-400"}`}>
        <AskBody ask={ask} small />
        <p className="mt-5 text-sm text-ink-600">{T.shown}</p>
        <p className={`mt-1 rounded-xl bg-ink-900 px-5 py-4 text-center font-bold text-white ${isPicture(offered) ? "text-5xl" : "text-xl sm:text-2xl"}`} lang={ask.lang}>{offered}</p>
        {said !== null && said !== truth ? (
          <div className="mt-5 flex flex-wrap items-center gap-3"><p className="min-w-0 flex-1 basis-52 text-sm"><strong>{T.answerWas} <span lang={ask.lang}>{ask.right}</span>.</strong> <span lang={ask.lang}>{ask.why}</span></p><button type="button" onClick={() => next(said)} className="min-h-12 rounded-lg bg-ink-900 px-6 font-bold text-white">{T.next}</button></div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <button type="button" disabled={said !== null} onClick={() => say(true)} className="min-h-16 touch-manipulation rounded-xl bg-emerald-700 text-lg font-bold text-white hover:bg-emerald-800">✓ {T.right}</button>
            <button type="button" disabled={said !== null} onClick={() => say(false)} className="min-h-16 touch-manipulation rounded-xl bg-red-700 text-lg font-bold text-white hover:bg-red-800">✕ {T.wrong}</button>
          </div>
        )}
      </div>
    </div>
  );
}

const SECONDS = 90;
export function BeatTheClock({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [left, setLeft] = useState(SECONDS);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const over = left === 0;
  useEffect(() => {
    if (over) end({ won: d.right >= 10, line: score(d.right, d.results.length), results: d.results });
    // The round ends once, when the clock does.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);
  return (
    <div>
      <Strip><span className={left <= 10 ? "text-red-700" : ""} role="timer">⏱️ {T.time(left)}</span><span>⭐ {d.right}</span></Strip>
      <div className="mb-4 h-3 overflow-hidden rounded-full bg-ink-100"><div className={`h-full rounded-full transition-[width] duration-1000 ease-linear ${left <= 10 ? "bg-red-500" : "bg-emerald-500"}`} style={{ width: `${(left / SECONDS) * 100}%` }} /></div>
      <Quiz key={d.at} ask={d.ask} quick onDone={(o) => d.answer(o)} />
    </div>
  );
}

const TOP = 10;
/** Where the path goes up Le Morne, step by step. */
const PATH = [[40, 176], [82, 166], [122, 160], [160, 146], [190, 126], [172, 106], [204, 92], [238, 82], [262, 64], [288, 46], [316, 30]];
export function LeMorne({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [step, setStep] = useState(0);
  function done(o: string) {
    const right = o === d.ask.right;
    const to = right ? step + 1 : Math.max(0, step - 1);
    const all = d.answer(o);
    setStep(to);
    if (to === TOP || all.length >= 24) end({ won: to === TOP, line: score(count(all), all.length), results: all });
  }
  const [x, y] = PATH[step];
  return (
    <div>
      <Strip><span>{T.step(step, TOP)}</span></Strip>
      <svg viewBox="0 0 480 200" className="mb-4 w-full rounded-2xl" role="img" aria-label={T.step(step, TOP)}>
        <rect width="480" height="200" fill="#bfe6f5" />
        <circle cx="420" cy="42" r="20" fill="#fcd34d" />
        <path d="M120 182 L176 118 L196 78 C230 52 262 36 300 28 L352 32 L372 70 L398 112 L440 182 Z" fill="#6b7f5b" />
        <path d="M196 78 C230 52 262 36 300 28 L352 32 L372 70 L352 84 L326 62 L300 92 L268 78 L236 104 Z" fill="#8a7a63" />
        <rect y="176" width="480" height="24" fill="#2aa6b8" /><path d="M0 178 Q120 168 240 178 T480 178 V188 H0 Z" fill="#f4e2b8" />
        <polyline points={PATH.map((p) => p.join(",")).join(" ")} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
        {PATH.slice(1).map(([a, b], i) => <circle key={i} cx={a} cy={b} r="4.5" fill={i < step ? "#fca521" : "#fff"} />)}
        <path d="M326 30 V6 L346 13 L326 20" fill="#e11d48" stroke="#7f1d1d" strokeWidth="2" />
        <g style={{ transform: `translate(${x}px, ${y}px)`, transition: "transform 0.6s ease" }}><text textAnchor="middle" y="-2" fontSize="30">🧗</text></g>
      </svg>
      <Quiz key={d.at} ask={d.ask} onDone={done} />
    </div>
  );
}

const TRACK = 10, WALK = 14;
export function DodoRace({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [dodo, setDodo] = useState(0);
  function done(o: string) {
    const to = dodo + (o === d.ask.right ? 1 : 0);
    const all = d.answer(o);
    setDodo(to);
    if (to === TRACK || all.length === WALK) end({ won: to === TRACK, line: score(count(all), all.length), results: all });
  }
  const lane = (who: string, emoji: string, part: number, tint: string) => (
    <div className={`relative h-16 overflow-hidden rounded-xl ${tint}`} role="img" aria-label={`${who} ${Math.round(part * 100)}%`}>
      <span className="absolute inset-y-0 right-10 w-3 bg-[repeating-conic-gradient(#0f1d2b_0_25%,#fff_0_50%)] bg-[length:12px_12px]" aria-hidden="true" />
      <span className="absolute top-1/2 text-4xl transition-[left] duration-700 [transform:translateY(-50%)_scaleX(-1)]" style={{ left: `calc(${part} * (100% - 4.5rem) + 0.5rem)` }} aria-hidden="true">{emoji}</span>
    </div>
  );
  return (
    <div>
      <div className="mb-4 space-y-2">
        {lane(T.dodo, "🦤", dodo / TRACK, "bg-lime-200")}
        {lane(T.tortoise, "🐢", d.at / WALK, "bg-amber-200")}
      </div>
      <Quiz key={d.at} ask={d.ask} onDone={done} />
    </div>
  );
}

const SIDE = 4, DIGS = 10;
export function Treasure({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [chests] = useState(() => mix(Array.from({ length: SIDE * SIDE }, (_, i) => i)).slice(0, 3));
  const [open, setOpen] = useState<number[]>([]);
  const [at, setAt] = useState<number | null>(null);
  const near = (i: number) => chests.some((c) => !open.includes(c) && Math.abs((c % SIDE) - (i % SIDE)) <= 1 && Math.abs(Math.floor(c / SIDE) - Math.floor(i / SIDE)) <= 1);
  const found = chests.filter((c) => open.includes(c)).length;
  function done(o: string) {
    const right = o === d.ask.right;
    const all = d.answer(o);
    const now = right && at !== null ? [...open, at] : open;
    const got = chests.filter((c) => now.includes(c)).length;
    if (got > found) chime.win();
    setOpen(now);
    setAt(null);
    if (got === 3 || all.length === DIGS) end({ won: got === 3, line: T.chests(got), results: all });
  }
  return (
    <div>
      <Strip><span>⛏️ {T.dig(DIGS - d.at)}</span><span>{T.chests(found)}</span></Strip>
      <div className="grid gap-4 md:grid-cols-[17rem_1fr] md:items-start">
        <div className="mx-auto grid w-full max-w-[17rem] grid-cols-4 gap-1.5 rounded-2xl bg-cyan-300 p-3">
          {Array.from({ length: SIDE * SIDE }, (_, i) => {
            const dug = open.includes(i);
            return (
              <button key={i} type="button" disabled={dug || at !== null} onClick={() => setAt(i)} aria-label={T.square(i + 1)}
                className={`flex aspect-square touch-manipulation items-center justify-center rounded-lg text-2xl ${at === i ? "bg-sun-400 ring-4 ring-white" : dug ? "bg-amber-300" : "bg-amber-100 shadow-[0_3px_0_#d9b36c] hover:bg-amber-200"}`}>
                <span aria-hidden="true">{at === i ? "⛏️" : dug ? (chests.includes(i) ? "💎" : near(i) ? "🔥" : "🐚") : ""}</span>
              </button>
            );
          })}
        </div>
        {at === null ? <p className="rounded-2xl bg-white p-8 text-center text-lg font-semibold ring-1 ring-ink-100">{T.pickSquare}<span className="mt-2 block text-base font-normal text-ink-600">🔥 {T.near}</span></p> : <Quiz key={d.at} ask={d.ask} onDone={done} />}
      </div>
    </div>
  );
}

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const wins = (b: string[], who: string) => LINES.some((l) => l.every((i) => b[i] === who));
/** The square that completes a line for `who`, if there is one. */
const closing = (b: string[], who: string) => LINES.map((l) => (l.filter((i) => b[i] === who).length === 2 ? l.find((i) => !b[i]) : undefined)).find((i) => i !== undefined);
export function TicTacToe({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [b, setB] = useState<string[]>(() => Array(9).fill(""));
  const [at, setAt] = useState<number | null>(null);
  function done(o: string) {
    const all = d.answer(o);
    const n = [...b];
    if (o === d.ask.right && at !== null) n[at] = "O";
    const free = () => n.flatMap((v, i) => (v ? [] : [i]));
    if (!wins(n, "O") && free().length) {
      // The computer wins when it can, blocks most of the time, and otherwise plays anywhere.
      const move = closing(n, "X") ?? (Math.random() < 0.7 ? closing(n, "O") : undefined) ?? mix(free())[0];
      n[move] = "X";
    }
    setB(n);
    setAt(null);
    if (wins(n, "O") || wins(n, "X") || !free().length) end({ won: wins(n, "O"), line: !wins(n, "O") && !wins(n, "X") ? T.draw : score(count(all), all.length), results: all });
  }
  return (
    <div>
      <Strip><span>{T.yourSign}</span></Strip>
      <div className="grid gap-4 md:grid-cols-[17rem_1fr] md:items-start">
        <div className="mx-auto grid w-full max-w-[17rem] grid-cols-3 gap-2">
          {b.map((v, i) => (
            <button key={i} type="button" disabled={Boolean(v) || at !== null} onClick={() => setAt(i)} aria-label={`${T.square(i + 1)} ${v}`}
              className={`flex aspect-square touch-manipulation items-center justify-center rounded-xl text-4xl font-bold ${at === i ? "bg-sun-300" : v ? "bg-white ring-1 ring-ink-200" : "bg-sky-100 hover:bg-sky-200"}`}>{v === "O" ? "⭕" : v === "X" ? "❌" : ""}</button>
          ))}
        </div>
        {at === null ? <p className="rounded-2xl bg-white p-8 text-center text-lg font-semibold ring-1 ring-ink-100">{T.pickSquare}</p> : <Quiz key={d.at} ask={d.ask} onDone={done} />}
      </div>
    </div>
  );
}

const SHOTS = 8;
const CORNERS = [[92, 48], [308, 48], [92, 108], [308, 108], [200, 44]];
export function Penalty({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [shot, setShot] = useState<{ to: number; goal: boolean } | null>(null);
  const later = useLater();
  function done(o: string) {
    if (shot) return;
    const goal = o === d.ask.right;
    setShot({ to: d.at % CORNERS.length, goal });
    later(() => {
      const all = d.answer(o);
      setShot(null);
      if (all.length === SHOTS) end({ won: count(all) >= 5, line: T.goals(count(all)), results: all });
    }, 1000);
  }
  const [x, y] = shot ? CORNERS[shot.to] : [200, 172];
  // A beaten keeper dives the other way.
  const dive = !shot ? 200 : shot.goal ? (x < 200 ? 262 : 138) : x;
  return (
    <div>
      <Strip><span>{T.shots(Math.min(d.at + 1, SHOTS))}</span><span>⚽ {T.goals(d.right)}</span></Strip>
      <svg viewBox="0 0 400 200" className="mb-4 w-full rounded-2xl" role="img" aria-label={T.goals(d.right)}>
        <rect width="400" height="200" fill="#93c5fd" /><rect y="128" width="400" height="72" fill="#3f9d4f" />
        <path d="M60 130 V22 H340 V130" fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth="7" />
        {Array.from({ length: 13 }, (_, i) => <line key={i} x1={80 + i * 20} y1="24" x2={80 + i * 20} y2="128" stroke="#fff" strokeOpacity="0.5" />)}
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1="62" y1={42 + i * 18} x2="338" y2={42 + i * 18} stroke="#fff" strokeOpacity="0.5" />)}
        <g style={{ transform: `translate(${dive}px, ${shot && !shot.goal ? y + 18 : 118}px)`, transition: "transform 0.45s ease-out" }}><text textAnchor="middle" fontSize="54">🧤</text></g>
        <g style={{ transform: `translate(${x}px, ${y}px)`, transition: shot ? "transform 0.45s ease-out" : "none" }}><text textAnchor="middle" y="12" fontSize="32">⚽</text></g>
      </svg>
      {/* The question stays while the ball flies. */}
      <Quiz key={d.at} ask={d.ask} onDone={done} />
    </div>
  );
}

const POPS = 10;
const COLOURS = ["bg-rose-600", "bg-sky-700", "bg-emerald-700", "bg-violet-600", "bg-orange-700"];
export function Balloons({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [lives, setLives] = useState(3);
  const [picked, setPicked] = useState<string | null>(null);
  const later = useLater();
  function pop(o: string) {
    const right = o === d.ask.right;
    setPicked(o);
    if (right) chime.right(); else chime.wrong();
    later(() => {
      const all = d.answer(o), left = lives - (right ? 0 : 1);
      setLives(left);
      setPicked(null);
      if (!left || all.length === POPS) end({ won: left > 0, line: score(count(all), all.length), results: all });
    }, right ? 600 : 2200);
  }
  return (
    <div>
      <Strip><Lives n={lives} /><span>🎈 {d.right} / {POPS}</span></Strip>
      <div className="rounded-2xl bg-gradient-to-b from-sky-200 to-sky-50 p-4 sm:p-6">
        <div className="rounded-xl bg-white/90 p-4"><AskBody ask={d.ask} small /></div>
        <div className="mt-6 flex flex-wrap items-start justify-center gap-4 sm:gap-6" lang={d.ask.lang}>
          {d.ask.options.map((o, i) => {
            const good = picked !== null && o === d.ask.right;
            return (
              <button key={o} type="button" disabled={picked !== null} onClick={() => pop(o)} style={{ animationDelay: `${i * -0.6}s` }}
                className={`relative flex min-h-32 w-32 touch-manipulation items-center justify-center rounded-[50%] p-4 text-center font-bold leading-tight text-white shadow-lg sm:min-h-36 sm:w-36 ${isPicture(o) ? "text-4xl" : o.length > 24 ? "text-xs sm:text-sm" : o.length > 11 ? "text-sm sm:text-base" : "text-xl"} ${COLOURS[i % COLOURS.length]} ${good && picked === o ? "game-pop" : good ? "ring-8 ring-white" : picked === o ? "game-shake opacity-60" : "game-float"} after:absolute after:left-1/2 after:top-full after:h-8 after:w-0.5 after:bg-ink-400`}>
                <span className="break-words">{o}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-10 min-h-6 text-center text-sm font-semibold" aria-live="polite">{picked !== null && picked !== d.ask.right && <>{T.answerWas} {d.ask.right}</>}</p>
      </div>
    </div>
  );
}

const ROWS = 8;
export function Lagoon({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [row, setRow] = useState(0);
  const [lives, setLives] = useState(3);
  const [picked, setPicked] = useState<string | null>(null);
  const later = useLater();
  function step(o: string) {
    const right = o === d.ask.right;
    setPicked(o);
    if (right) chime.right(); else chime.wrong();
    later(() => {
      const all = d.answer(o), to = right ? row + 1 : row, left = lives - (right ? 0 : 1);
      setRow(to);
      setLives(left);
      setPicked(null);
      if (to === ROWS || !left) end({ won: to === ROWS, line: score(count(all), all.length), results: all });
    }, right ? 600 : 2200);
  }
  return (
    <div>
      <Strip><Lives n={lives} /><span>{T.step(row, ROWS)}</span></Strip>
      <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-cyan-400 to-teal-600">
        <div className="flex h-14 items-center gap-1 bg-amber-200 px-3 text-2xl" aria-hidden="true">
          {Array.from({ length: ROWS + 1 }, (_, i) => <span key={i} className={`flex-1 text-center ${i === row ? "" : "text-base opacity-60"}`}>{i === row ? "🚶" : i === ROWS ? "🏝️" : i < row ? "👣" : "🪨"}</span>)}
        </div>
        <div className="p-4 sm:p-6">
          <div className="rounded-xl bg-white p-4"><AskBody ask={d.ask} small /></div>
          <div className="mt-5 grid grid-cols-2 gap-4" lang={d.ask.lang}>
            {d.ask.options.map((o, i) => {
              const good = picked !== null && o === d.ask.right, bad = picked === o && !good;
              return (
                <button key={o} type="button" disabled={picked !== null} onClick={() => step(o)}
                  className={`min-h-20 touch-manipulation px-5 py-3 font-bold leading-tight shadow-[0_6px_0_rgba(15,29,43,0.35)] transition ${i % 2 ? "rounded-[48%_52%_55%_45%/60%_50%_50%_40%]" : "rounded-[55%_45%_48%_52%/50%_60%_40%_50%]"} ${isPicture(o) ? "text-4xl" : ""} ${good ? "bg-emerald-300" : bad ? "translate-y-3 bg-stone-400 opacity-50" : "bg-stone-200 text-ink-900 hover:bg-white"}`}>{bad ? "💦" : o}</button>
              );
            })}
          </div>
          <p className="mt-4 min-h-6 text-center font-semibold text-white" aria-live="polite">{picked !== null && picked !== d.ask.right && <>{T.answerWas} {d.ask.right}</>}</p>
        </div>
      </div>
    </div>
  );
}

const LADDER = [1_000, 2_000, 5_000, 10_000, 20_000, 50_000, 100_000, 250_000, 500_000, 1_000_000];
const SAFE = 5;
export function Million({ set, end }: GameProps) {
  const d = useDeal(set.asks);
  const [rung, setRung] = useState(0);
  const [half, setHalf] = useState<{ at: number; hide: string[] } | null>(null);
  const [changed, setChanged] = useState(false);
  function done(o: string) {
    const right = o === d.ask.right, all = d.answer(o);
    const to = right ? rung + 1 : rung;
    setRung(to);
    if (!right) return end({ won: false, line: T.rupees(rung >= SAFE ? LADDER[SAFE - 1] : 0), results: all });
    if (to === LADDER.length) end({ won: true, line: T.rupees(LADDER[to - 1]), results: all });
  }
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_13rem] md:items-start">
      <div>
        <Strip>
          <span className="flex flex-wrap gap-2 text-sm">
            <button type="button" disabled={half !== null || d.ask.options.length < 4} onClick={() => setHalf({ at: d.at, hide: mix(d.ask.options.filter((o) => o !== d.ask.right)).slice(0, 2) })} className="min-h-11 rounded-full bg-indigo-900 px-4 text-white disabled:opacity-35">½ {T.half}</button>
            <button type="button" disabled={changed} onClick={() => { setChanged(true); d.skip(); }} className="min-h-11 rounded-full bg-indigo-900 px-4 text-white disabled:opacity-35">🔄 {T.change}</button>
          </span>
          <span className="md:hidden">{T.rupees(LADDER[Math.min(rung, 9)])}</span>
        </Strip>
        <Quiz key={d.at} ask={d.ask} onDone={done} hide={half?.at === d.at ? half.hide : []} />
      </div>
      <ol className="hidden flex-col-reverse rounded-2xl bg-ink-900 p-2 text-sm font-semibold tabular-nums text-ink-200 md:flex">
        {LADDER.map((r, i) => <li key={r} aria-current={i === rung ? "step" : undefined} className={`flex justify-between rounded-lg px-3 py-1.5 ${i === rung ? "bg-sun-400 text-ink-950" : i < rung ? "text-emerald-300" : ""}`}><span>{i + 1}</span><span>{i === SAFE - 1 ? "🔒 " : ""}{T.rupees(r)}</span></li>)}
      </ol>
    </div>
  );
}
