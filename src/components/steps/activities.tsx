"use client";
import { useRef, useState } from "react";
import { matchAnswer, sortAnswer } from "@/content/steps/mark";
import { PLAYER } from "@/content/steps/text";
import type { Lang } from "@/content/steps/types";

// One colour a pair, so the child sees at a glance what is joined to what.
const PAIR = [
  "bg-sky-500 text-white ring-sky-600", "bg-amber-400 text-ink-950 ring-amber-500", "bg-violet-500 text-white ring-violet-600", "bg-emerald-500 text-white ring-emerald-600",
];
const size = (s: string) => ([...s].length > 40 ? "text-base" : [...s].length > 18 ? "text-lg" : "text-xl sm:text-2xl");
const check = "block h-14 w-full rounded-2xl bg-brand-700 text-lg font-extrabold text-white disabled:bg-ink-300";

function Marked({ rows, lang }: { rows: { text: string; chosen: string; right: string }[]; lang: Lang }) {
  return (
    <ul className="mx-auto max-w-2xl space-y-2">
      {rows.map((r, i) => {
        const ok = r.chosen === r.right;
        return (
          <li key={i} className={`rounded-2xl p-3 ring-2 ${ok ? "bg-emerald-50 ring-emerald-300" : "bg-red-50 ring-red-300"}`}>
            <p lang={lang} className="font-bold"><span aria-hidden>{ok ? "✓" : "✗"}</span> {r.text}</p>
            <p className="text-sm">
              <span lang={lang} className={ok ? "font-semibold text-emerald-900" : "text-red-900 line-through"}>{r.chosen}</span>
              {!ok && <span lang={lang} className="ml-2 font-bold text-emerald-900">{r.right}</span>}
            </p>
          </li>
        );
      })}
    </ul>
  );
}

/** Join each thing on the left to its partner on the right, by tapping one then the other. */
export function MatchAnswer({ pairs, options, lang, leftLang, locked, reveal, onSubmit }: {
  pairs: [string, string][]; options: string[]; lang: Lang; leftLang: Lang; locked: boolean; reveal: boolean; onSubmit: (v: string) => void;
}) {
  const [link, setLink] = useState<(number | null)[]>(() => pairs.map(() => null));
  const [sel, setSel] = useState<{ side: "l" | "r"; i: number } | null>(null);
  const join = (l: number, r: number) => {
    setLink(link.map((x, i) => (i === l ? r : x === r ? null : x)));
    setSel(null);
  };
  const tapLeft = (i: number) => {
    if (sel?.side === "r") return join(i, sel.i);
    if (link[i] !== null) setLink(link.map((x, k) => (k === i ? null : x)));
    setSel(sel?.side === "l" && sel.i === i ? null : { side: "l", i });
  };
  const tapRight = (j: number) => {
    if (sel?.side === "l") return join(sel.i, j);
    if (link.includes(j)) setLink(link.map((x) => (x === j ? null : x)));
    setSel(sel?.side === "r" && sel.i === j ? null : { side: "r", i: j });
  };
  if (locked && reveal) return <Marked lang={lang} rows={pairs.map(([l, r], i) => ({ text: l, chosen: link[i] === null ? "" : options[link[i]!], right: r }))} />;
  const card = "relative min-h-16 w-full rounded-2xl px-3 py-3 text-center font-bold shadow-sm ring-2 transition active:scale-95";
  const free = "bg-white text-ink-900 ring-ink-200 hover:bg-ink-50";
  const picked = "bg-ink-900 text-white ring-ink-900 scale-[1.03]";
  const done = link.every((x) => x !== null);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <p className="text-center text-sm font-semibold text-ink-500">{PLAYER.matchHelp}</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-8">
        <ul className="space-y-3">
          {pairs.map(([l], i) => (
            <li key={i}>
              <button type="button" disabled={locked} aria-pressed={sel?.side === "l" && sel.i === i} onClick={() => tapLeft(i)} lang={leftLang}
                className={`${card} ${size(l)} ${sel?.side === "l" && sel.i === i ? picked : link[i] !== null ? PAIR[i % 4] : free}`}>
                {link[i] !== null && <span aria-hidden className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-extrabold text-ink-900 ring-2 ring-ink-300">{i + 1}</span>}
                {l}
              </button>
            </li>
          ))}
        </ul>
        <ul className="space-y-3">
          {options.map((o, j) => {
            const from = link.indexOf(j);
            return (
              <li key={j}>
                <button type="button" disabled={locked} aria-pressed={sel?.side === "r" && sel.i === j} onClick={() => tapRight(j)} lang={lang}
                  className={`${card} ${size(o)} ${sel?.side === "r" && sel.i === j ? picked : from >= 0 ? PAIR[from % 4] : free}`}>
                  {from >= 0 && <span aria-hidden className="absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-extrabold text-ink-900 ring-2 ring-ink-300">{from + 1}</span>}
                  {o}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <button type="button" disabled={locked || !done} onClick={() => onSubmit(matchAnswer(pairs.map(([l], i) => [l, options[link[i]!]])))} className={check}>{PLAYER.check}</button>
    </div>
  );
}

/** One card at a time: tap a side or slide the card to it. */
export function SortAnswer({ cards, bins, lang, locked, reveal, onSubmit }: {
  cards: { t: string; bin: 0 | 1 }[]; bins: [string, string]; lang: Lang; locked: boolean; reveal: boolean; onSubmit: (v: string) => void;
}) {
  const [picks, setPicks] = useState<(0 | 1)[]>([]);
  const [dx, setDx] = useState(0);
  const from = useRef<number | null>(null);
  const at = picks.length;
  const put = (bin: 0 | 1) => {
    if (locked || at >= cards.length) return;
    setPicks([...picks, bin]);
    setDx(0);
    from.current = null;
  };
  if (locked && reveal) return <Marked lang={lang} rows={cards.map((c, i) => ({ text: c.t, chosen: bins[picks[i] ?? 0], right: bins[c.bin] }))} />;
  const side = (bin: 0 | 1) => `min-h-16 flex-1 rounded-2xl px-3 text-lg font-extrabold text-white shadow-sm transition active:scale-95 disabled:opacity-40 sm:text-xl ${bin ? "bg-rose-600" : "bg-emerald-600"}`;
  const lean = dx > 40 ? "ring-emerald-500" : dx < -40 ? "ring-rose-500" : "ring-ink-200";
  return (
    <div className="mx-auto max-w-xl space-y-4">
      <p className="text-center text-sm font-semibold text-ink-500">{at < cards.length ? `${PLAYER.cardOf(at + 1, cards.length)} · ${PLAYER.sortHelp}` : PLAYER.cardOf(cards.length, cards.length)}</p>
      <div className="flex justify-center gap-1.5" aria-hidden>
        {cards.map((_, i) => <span key={i} className={`h-2.5 w-8 rounded-full ${i < at ? (picks[i] ? "bg-rose-500" : "bg-emerald-500") : i === at ? "bg-ink-900" : "bg-ink-200"}`} />)}
      </div>
      {at < cards.length ? (
        <div
          role="group" aria-label={PLAYER.cardOf(at + 1, cards.length)} lang={lang}
          onPointerDown={(e) => { from.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => { if (from.current !== null) setDx(e.clientX - from.current); }}
          onPointerUp={() => { if (dx > 70) put(0); else if (dx < -70) put(1); else { setDx(0); from.current = null; } }}
          onPointerCancel={() => { setDx(0); from.current = null; }}
          style={{ transform: `translateX(${dx}px) rotate(${dx / 25}deg)`, touchAction: "pan-y" }}
          className={`flex min-h-40 cursor-grab select-none items-center justify-center rounded-3xl bg-gradient-to-br from-amber-50 to-sky-50 p-6 text-center font-extrabold shadow-lg ring-4 ${lean} ${[...cards[at].t].length > 60 ? "text-lg" : "text-2xl"}`}
        >
          {cards[at].t}
        </div>
      ) : (
        <ul className="space-y-2">
          {cards.map((c, i) => <li key={i} lang={lang} className={`rounded-2xl px-3 py-2 text-sm font-semibold ring-2 ${picks[i] ? "bg-rose-50 ring-rose-200" : "bg-emerald-50 ring-emerald-200"}`}>{bins[picks[i]]} · {c.t}</li>)}
        </ul>
      )}
      {at < cards.length && (
        <div className="flex gap-3">
          <button type="button" disabled={locked} onClick={() => put(1)} className={side(1)}>← {bins[1]}</button>
          <button type="button" disabled={locked} onClick={() => put(0)} className={side(0)}>{bins[0]} →</button>
        </div>
      )}
      <div className="flex gap-3">
        <button type="button" disabled={locked || !at} onClick={() => setPicks(picks.slice(0, -1))} className="h-14 rounded-2xl bg-white px-5 font-bold ring-2 ring-ink-200 disabled:opacity-40">↩ {PLAYER.undo}</button>
        <button type="button" disabled={locked || at < cards.length} onClick={() => onSubmit(sortAnswer(cards.map((c, i) => ({ t: c.t, bin: picks[i] })), bins))} className={`${check} flex-1`}>{PLAYER.check}</button>
      </div>
    </div>
  );
}
