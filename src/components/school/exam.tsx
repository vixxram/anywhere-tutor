"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { markPaper, type PaperResult } from "@/app/school-actions";
import { isPicture } from "@/content/steps/mark";
import { PAPER as T, QUIZ } from "@/content/school/text";
import type { Ask } from "@/content/school/types";
import { AskBody, bigButton, LETTERS, plainButton } from "./ask-card";
import { Saved } from "./saved";
import { keepLocally, type Place } from "./store";

/** A question as the exam shows it: its answer stays on the server until the paper is handed in. */
export type Sheet = Omit<Ask, "right" | "why" | "seed">;
type Kept = { picks: (string | null)[]; endsAt: number };
const clock = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor((ms % 60_000) / 1000)).padStart(2, "0")}`;

/** A full paper on the screen, with a clock. */
export function Exam({ place, number, sheets, minutes, signedIn, papers }: { place: Place; number: number; sheets: Sheet[]; minutes: number; signedIn: boolean; papers: string }) {
  const key = `nulekol-paper-${place.grade}-${place.subject}-${number}`;
  const [kept, setKept] = useState<Kept | null>(null);
  const [at, setAt] = useState(0);
  const [left, setLeft] = useState(minutes * 60_000);
  const [asking, setAsking] = useState(false);
  const [state, setState] = useState<"" | "marking" | "failed">("");
  const [result, setResult] = useState<PaperResult | null>(null);
  const busy = useRef(false);

  // The paper survives a refresh: answers and the end time wait in this tab.
  function keep(k: Kept) {
    setKept(k);
    try { sessionStorage.setItem(key, JSON.stringify(k)); } catch { /* Not kept: the paper still works. */ }
  }
  function start() {
    let k: Kept | null = null;
    try { k = JSON.parse(sessionStorage.getItem(key) ?? "null"); } catch { /* Start afresh. */ }
    keep(k && k.endsAt > Date.now() && k.picks?.length === sheets.length ? k : { picks: sheets.map(() => null), endsAt: Date.now() + minutes * 60_000 });
  }
  const handIn = useCallback(async (picks: (string | null)[]) => {
    if (busy.current) return;
    busy.current = true;
    setAsking(false);
    setState("marking");
    try {
      const r = await markPaper(place, number, picks);
      if (!r) throw new Error("No such paper");
      if (!signedIn) keepLocally(r.event, r.answers.map((a) => ({ ask: a, picked: a.picked })));
      try { sessionStorage.removeItem(key); } catch { /* Nothing was kept. */ }
      setResult(r);
      setState("");
      window.scrollTo({ top: 0 });
    } catch {
      setState("failed");
    }
    busy.current = false;
  }, [place, number, signedIn, key]);

  useEffect(() => {
    if (!kept || result) return;
    const t = setInterval(() => {
      const ms = Math.max(0, kept.endsAt - Date.now());
      setLeft(ms);
      if (!ms) {
        clearInterval(t);
        void handIn(kept.picks);
      }
    }, 500);
    return () => clearInterval(t);
  }, [kept, result, handIn]);

  if (result) return <Marked r={result} place={place} papers={papers} />;
  if (!kept) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-ink-100">
        <p className="text-5xl" aria-hidden="true">📝</p>
        <h2 className="mt-3 text-2xl font-bold">{T.paper(number)}</h2>
        <p className="mt-2 text-ink-600">{T.startText(minutes)}</p>
        <button type="button" onClick={start} className={`mt-6 ${bigButton}`}>{T.start}</button>
        <Link href={papers} className="mt-4 inline-flex min-h-11 items-center font-semibold text-brand-800 hover:underline">{T.another}</Link>
      </div>
    );
  }
  const s = sheets[at], picks = kept.picks, empty = picks.filter((p) => p === null).length;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="sticky top-16 z-10 -mx-2 mb-4 flex items-center justify-between gap-4 rounded-b-xl bg-white/95 px-4 py-3 shadow-sm ring-1 ring-ink-100 backdrop-blur">
        <span className="font-semibold tabular-nums">{QUIZ.count(at + 1, sheets.length)}</span>
        <span className={`rounded-full px-4 py-1.5 font-bold tabular-nums ${left < 300_000 ? "bg-red-100 text-red-800" : "bg-ink-100"}`} role="timer" aria-label={T.left}>{clock(left)}</span>
        <button type="button" disabled={state === "marking"} onClick={() => (empty ? setAsking(true) : void handIn(picks))} className="min-h-11 rounded-lg bg-ink-900 px-5 font-bold text-white hover:bg-ink-800 disabled:opacity-60">{state === "marking" ? T.marking : T.handIn}</button>
      </div>
      {asking && (
        <div role="alertdialog" aria-label={T.handIn} className="mb-4 rounded-xl bg-sun-100 p-5">
          <p className="font-semibold">{T.sure(empty)}</p>
          <div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={() => void handIn(picks)} className="min-h-11 rounded-lg bg-ink-900 px-5 font-bold text-white">{T.yes}</button><button type="button" onClick={() => setAsking(false)} className="min-h-11 rounded-lg bg-white px-5 font-semibold ring-1 ring-ink-200">{T.no}</button></div>
        </div>
      )}
      {state === "failed" && <p className="mb-4 rounded-xl bg-red-50 p-4 text-red-900" role="alert">{T.failed}</p>}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-7">
        <AskBody ask={{ ...s, seed: null, right: "", why: "" }} />
        <div className="mt-5 space-y-2.5" role="radiogroup" lang={s.lang}>
          {s.options.map((o, i) => (
            <button key={o} type="button" role="radio" aria-checked={picks[at] === o} onClick={() => keep({ ...kept, picks: picks.map((p, n) => (n === at ? (p === o ? null : o) : p)) })}
              className={`flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border-2 px-4 py-3 text-left ${picks[at] === o ? "border-brand-700 bg-brand-50" : "border-ink-200 hover:border-brand-500"}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${picks[at] === o ? "bg-brand-700 text-white" : "bg-ink-100"}`} aria-hidden="true">{LETTERS[i]}</span>
              <span className={`min-w-0 break-words ${isPicture(o) ? "text-4xl" : ""}`}>{o}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)} className={`${plainButton} disabled:opacity-40`}>{T.previous}</button>
          <button type="button" disabled={at === sheets.length - 1} onClick={() => setAt(at + 1)} className={`${bigButton} !w-auto min-w-36 disabled:opacity-40`}>{T.next}</button>
        </div>
      </div>
      <ol className="mt-5 grid grid-cols-8 gap-1.5 sm:grid-cols-10">
        {picks.map((p, i) => <li key={i}><button type="button" onClick={() => setAt(i)} aria-current={i === at ? "step" : undefined} className={`h-11 w-full rounded-lg text-sm font-semibold tabular-nums ${i === at ? "ring-2 ring-brand-700" : ""} ${p !== null ? "bg-brand-100 text-brand-900" : "bg-ink-100 text-ink-600"}`}>{i + 1}</button></li>)}
      </ol>
    </div>
  );
}

function Marked({ r, place, papers }: { r: PaperResult; place: Place; papers: string }) {
  const share = r.event.right / r.event.total;
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-ink-100 sm:p-8">
        <p className="text-5xl font-bold tabular-nums">{Math.round(share * 100)}%</p>
        <p className="mt-2 text-lg font-semibold">{QUIZ.score(r.event.right, r.event.total)}</p>
        <p className="mt-1 text-ink-600">{share >= 0.8 ? QUIZ.great : share >= 0.5 ? QUIZ.good : QUIZ.low}</p>
        <Saved s={{ status: "saved", xp: r.event.xp, retry: () => {} }} />
        <div className="mt-6 flex flex-wrap justify-center gap-3"><Link href={papers} className={`${bigButton} !w-auto`}>{T.another}</Link><Link href={`/school/${place.grade}/${place.subject}`} className={plainButton}>{QUIZ.back}</Link></div>
      </div>
      <ol className="mt-6 space-y-3">
        {r.answers.map((a, i) => {
          const right = a.picked === a.right;
          return (
            <li key={i} className="flex gap-4 rounded-xl bg-white p-4 ring-1 ring-ink-100" lang={a.lang}>
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold tabular-nums text-white ${right ? "bg-emerald-600" : "bg-red-600"}`} aria-label={right ? "✓" : "✕"}>{i + 1}</span>
              <div className="min-w-0">
                <p className="font-medium">{a.q} {a.show && <strong>{a.show}</strong>}</p>
                {!right && <p className="mt-1 text-red-800" lang="en">{a.picked === null ? T.empty : <>{T.yours}: <span lang={a.lang}>{a.picked}</span></>}</p>}
                <p className="mt-1 font-semibold text-emerald-800">{a.right}</p>
                <p className="mt-1 whitespace-pre-line text-sm text-ink-600">{a.why}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
