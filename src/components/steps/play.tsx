"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { isPicture, isRight } from "@/content/steps/mark";
import { STEPS_LOOK } from "@/content/steps/look";
import { PLAY_TEXT as T, PLAYER } from "@/content/steps/text";
import type { PlayCard, PlaySet } from "@/content/steps/play";
import type { Lang, StepsSubject } from "@/content/steps/types";
import { Picture } from "./picture";
import { QuestionView } from "./question";
import { chime, useVoice } from "./voice";

type Game = "memory" | "judge" | "quick";
const ICON: Record<Game, string> = { memory: "🧠", judge: "⚖️", quick: "⚡" };
const CONFETTI = ["🎉", "⭐", "🎈", "✨", "🌟", "🎊", "⭐", "✨", "🎈", "🌟", "🎉", "✨"];

function Face({ card, lang, big = false }: { card: PlayCard; lang: Lang; big?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-1 text-center">
      {card.hint && <span lang="en" className={`font-semibold text-ink-500 ${big ? "text-sm" : "text-[10px] leading-tight"}`}>{card.hint}</span>}
      {card.pic && <Picture pic={card.pic} small={!big} />}
      {card.text && <span lang={lang} className={`font-extrabold ${isPicture(card.text) ? (big ? "text-6xl" : "text-4xl") : big ? (card.text.length > 24 ? "text-2xl" : "text-4xl") : card.text.length > 18 ? "text-sm leading-tight" : card.text.length > 9 ? "text-base leading-tight" : "text-xl"}`}>{card.text}</span>}
    </span>
  );
}

function Done({ text, gradient, children }: { text: string; gradient: string; children: React.ReactNode }) {
  return (
    <section role="status" className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-8 text-center text-white shadow-lg`}>
      <div className="steps-confetti" aria-hidden>{CONFETTI.map((c, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.15}s` }}>{c}</span>)}</div>
      <p className="text-6xl" aria-hidden>🎉</p>
      <h2 className="mt-3 text-3xl font-extrabold">{text}</h2>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </section>
  );
}

/** Turn over two cards; a card and its partner stay open. */
function Memory({ set, gradient, onDone }: { set: PlaySet; gradient: string; onDone: (tries: number) => void }) {
  const [cards] = useState(() => {
    const all = set.pairs.flatMap(([c, a], i) => [{ pair: i, face: c }, { pair: i, face: { text: a } as PlayCard }]);
    // Shuffled once, in the browser: the same cards never lie in the same places twice.
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
  });
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [tries, setTries] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const tap = (i: number) => {
    if (open.length === 2 || open.includes(i) || found.includes(cards[i].pair)) return;
    const now = [...open, i];
    setOpen(now);
    if (now.length < 2) return;
    setTries(tries + 1);
    const same = cards[now[0]].pair === cards[now[1]].pair;
    if (same) chime.right();
    timer.current = setTimeout(() => {
      setOpen([]);
      if (same) {
        const f = [...found, cards[i].pair];
        setFound(f);
        if (f.length === set.pairs.length) onDone(tries + 1);
      }
    }, same ? 500 : 1100);
  };
  return (
    <div className="space-y-3">
      <p className="text-center text-sm font-bold text-ink-500" aria-live="polite">{T.memory.tries(tries)}</p>
      <div className={`grid gap-2 sm:gap-3 ${cards.length > 8 ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-4"}`}>
        {cards.map((c, i) => {
          const up = open.includes(i) || found.includes(c.pair);
          return (
            <button key={i} type="button" onClick={() => tap(i)} aria-label={up ? undefined : T.memory.card(i + 1)} disabled={found.includes(c.pair)}
              className={`flex h-28 items-center justify-center overflow-hidden rounded-2xl p-2 shadow-sm ring-2 transition sm:h-32 ${found.includes(c.pair) ? "bg-emerald-50 opacity-70 ring-emerald-300" : up ? "bg-white ring-amber-400" : `bg-gradient-to-br ${gradient} ring-white/40`}`}>
              {up ? <Face card={c.face} lang={set.lang} /> : <span aria-hidden className="text-4xl text-white/90">?</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** A card with an answer: right or wrong? */
function Judge({ set, onDone }: { set: PlaySet; onDone: (score: number) => void }) {
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const item = set.judge[at];
  const ok = said !== null && said === item.right;
  const say = (v: boolean) => {
    if (said !== null) return;
    setSaid(v);
    if (v === item.right) {
      setScore(score + 1);
      chime.right();
    } else chime.wrong();
  };
  const next = () => {
    if (at + 1 >= set.judge.length) onDone(score);
    else {
      setSaid(null);
      setAt(at + 1);
    }
  };
  return (
    <div className="space-y-5">
      <p className="text-center text-xs font-bold text-ink-500">{PLAYER.count(at + 1, set.judge.length)}</p>
      <div className={`mx-auto flex min-h-56 max-w-md flex-col items-center justify-center gap-3 rounded-3xl p-6 ring-4 ${said === null ? "bg-white ring-ink-100" : ok ? "bg-emerald-50 ring-emerald-400" : "bg-amber-50 ring-amber-400"}`}>
        <Face card={item.card} lang={set.lang} big />
        <span aria-hidden className="text-2xl text-ink-400">➜</span>
        <span lang={set.lang} className={`text-center font-extrabold ${isPicture(item.shown) ? "text-6xl" : item.shown.length > 20 ? "text-xl" : "text-4xl"}`}>{item.shown}</span>
      </div>
      {said === null ? (
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <button type="button" onClick={() => say(true)} className="min-h-16 rounded-2xl bg-emerald-600 text-xl font-extrabold text-white">✓ {T.judge.yes}</button>
          <button type="button" onClick={() => say(false)} className="min-h-16 rounded-2xl bg-rose-600 text-xl font-extrabold text-white">✗ {T.judge.no}</button>
        </div>
      ) : (
        <div aria-live="polite" className={`mx-auto flex max-w-md flex-wrap items-center gap-3 rounded-2xl p-4 ${ok ? "bg-emerald-700 text-white" : "bg-amber-100"}`}>
          <p className="min-w-0 flex-1 basis-40 font-bold">{ok ? PLAYER.right[at % PLAYER.right.length] : PLAYER.wrong} {!item.right && <span lang={set.lang} className="block font-semibold">{T.judge.was} {item.a}</span>}</p>
          <button type="button" onClick={next} className={`min-h-11 rounded-full px-6 font-bold ${ok ? "bg-white text-emerald-800" : "bg-brand-700 text-white"}`}>{PLAYER.next} →</button>
        </div>
      )}
    </div>
  );
}

/** Ten questions in a row, answered as on a sheet. */
function Quick({ set, subject, level, onDone }: { set: PlaySet; subject: StepsSubject; level: number; onDone: (score: number) => void }) {
  const voice = useVoice();
  const [at, setAt] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const q = set.quick[at];
  const maths = subject === "maths" || subject === "abacus";
  const right = given !== null && isRight(q, given);
  return (
    <div className="space-y-4">
      <p className="text-center text-xs font-bold text-ink-500">{PLAYER.count(at + 1, set.quick.length)}</p>
      <QuestionView key={at} q={q} maths={maths} signs={subject === "abacus" ? q.a.includes(".") : undefined} level={subject === "abacus" ? 5 : level} lang={set.lang} voice={voice} given={given} reveal
        onAnswer={(v) => {
          if (given !== null) return;
          setGiven(v);
          voice.stop();
          if (isRight(q, v)) {
            setScore(score + 1);
            chime.right();
          } else chime.wrong();
        }} />
      <div aria-live="polite">
        {given !== null && (
          <div className={`flex flex-wrap items-center gap-3 rounded-2xl p-4 ${right ? "bg-emerald-700 text-white" : "bg-amber-100"}`}>
            <div className="min-w-0 flex-1 basis-40"><p className="font-bold">{right ? PLAYER.right[at % PLAYER.right.length] : `${PLAYER.wrong} ${PLAYER.rightIs}: ${q.a}`}</p>{!right && <p className="mt-1 text-sm">{q.how}</p>}</div>
            <button type="button" onClick={() => { voice.stop(); if (at + 1 >= set.quick.length) onDone(score); else { setGiven(null); setAt(at + 1); } }} className={`min-h-11 rounded-full px-6 font-bold ${right ? "bg-white text-emerald-800" : "bg-brand-700 text-white"}`}>{PLAYER.next} →</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** The games room for one subject: pick a game, play, play again. */
export function PlayRoom({ set, subject, level, levelName, next }: { set: PlaySet; subject: StepsSubject; level: number; levelName: string; /** The same room with new cards. */ next: string }) {
  const look = STEPS_LOOK[subject];
  const games: Game[] = [...(set.pairs.length >= 4 ? ["memory" as const] : []), ...(set.judge.length >= 4 ? ["judge" as const] : []), ...(set.quick.length >= 5 ? ["quick" as const] : [])];
  const [game, setGame] = useState<Game | null>(null);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState<string | null>(null);
  const start = (g: Game | null) => {
    setDone(null);
    setRound(round + 1);
    setGame(g);
  };
  return (
    <div className="space-y-5">
      <section className={`rounded-3xl bg-gradient-to-br ${look.gradient} p-6 text-white shadow-lg`}>
        <p className="text-sm font-bold">{look.emoji} {levelName}</p>
        <h1 className="text-3xl font-extrabold tracking-tight">{game ? `${ICON[game]} ${T[game].t}` : T.title}</h1>
        <p className="mt-1 text-lg">{game ? T[game].d : set.title}</p>
      </section>
      {!game && (
        <>
          <p className="text-center font-semibold text-ink-600">{T.intro}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {games.map((g) => (
              <button key={g} type="button" onClick={() => start(g)} className={`rounded-3xl p-6 text-center ring-2 transition hover:shadow-md ${look.tint} ${look.ring}`}>
                <span className="block text-5xl" aria-hidden>{ICON[g]}</span>
                <span className="mt-2 block text-xl font-extrabold">{T[g].t}</span>
                <span className="mt-1 block text-sm font-semibold text-ink-600">{T[g].d}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {game && done === null && (
        <section className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-ink-100 sm:p-8">
          {game === "memory" && <Memory key={round} set={set} gradient={look.gradient} onDone={(n) => setDone(T.memory.done(n))} />}
          {game === "judge" && <Judge key={round} set={set} onDone={(s) => setDone(T.judge.done(s, set.judge.length))} />}
          {game === "quick" && <Quick key={round} set={set} subject={subject} level={level} onDone={(s) => setDone(T.quick.done(s, set.quick.length))} />}
        </section>
      )}
      {game && done !== null && (
        <Done text={done} gradient={look.gradient}>
          <Link href={next} className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-extrabold text-ink-900">{T.fresh} →</Link>
          <button type="button" onClick={() => start(game)} className="min-h-12 rounded-full bg-white/20 px-6 font-extrabold text-white ring-2 ring-white/60">{T.again}</button>
        </Done>
      )}
      {game && <button type="button" onClick={() => start(null)} className="mx-auto block min-h-11 rounded-full bg-ink-100 px-6 font-bold text-ink-700">{T.other}</button>}
    </div>
  );
}
