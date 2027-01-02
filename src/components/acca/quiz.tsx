"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { moreQuestions, submitAnswers } from "@/app/acca-actions";
import { QUIZ } from "@/content/acca/text";
import { Feedback } from "./feedback";
import type { Answer, Ask, PracticeMode } from "@/content/acca/types";

/** Room under the button when it scrolls into view, so the podcast player never hides it. */
const playerOpen = "scroll-mb-40";
const LETTERS = ["A", "B", "C", "D"];

/** One question with big tap targets. Shows the answer and the reason as soon as one is picked. */
export function QuestionCard({ ask, picked, onPick, count, footer, praise = 0, lesson = true }: { ask: Ask; picked: string | null; onPick: (o: string) => void; count: string; footer: React.ReactNode; praise?: number; /** Link to the lesson. Off for visitors, who have no account. */ lesson?: boolean }) {
  const right = picked === ask.right;
  // Bring the reason and the next button into view on small screens.
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (picked !== null) end.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [picked]);
  return (
    <div className="rounded-2xl bg-white p-5 text-ink-900 shadow-sm ring-1 ring-ink-100 sm:p-7">
      <div className="flex items-start justify-between gap-4 text-sm">
        <span className="font-semibold text-blue-800">{ask.unitTitle}</span>
        <span className="shrink-0 tabular-nums text-ink-500">{count}</span>
      </div>
      <p className="mt-4 text-lg font-semibold leading-snug sm:text-xl">{ask.q}</p>
      <div className="mt-5 space-y-2.5">
        {ask.options.map((o, i) => {
          const good = picked !== null && o === ask.right, bad = picked === o && !right;
          const look = good ? "border-emerald-600 bg-emerald-50" : bad ? "border-red-500 bg-red-50" : picked !== null ? "border-ink-100 text-ink-500" : "border-ink-200 hover:border-blue-500 hover:bg-blue-50 active:bg-blue-100";
          return (
            <button key={o} type="button" disabled={picked !== null} onClick={() => onPick(o)} className={`flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-colors ${look}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${good ? "bg-emerald-600 text-white" : bad ? "bg-red-600 text-white" : "bg-ink-100 text-ink-700"}`} aria-hidden="true">{good ? "✓" : bad ? "✕" : LETTERS[i]}</span>
              <span className="min-w-0 break-words">{o}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className={`mt-5 rounded-xl p-4 ${right ? "bg-emerald-50 text-emerald-950" : "bg-sun-50 text-ink-900"}`}>
            <p className="font-bold">{right ? QUIZ.right[praise % QUIZ.right.length] : QUIZ.wrong}</p>
            {right ? <p className="mt-1 leading-relaxed">{ask.why}</p> : <Feedback ask={ask} picked={picked} lesson={lesson} />}
          </div>
        )}
      </div>
      {picked !== null && <div ref={end} className={`mt-5 ${playerOpen}`}>{footer}</div>}
    </div>
  );
}

const nextButton = "min-h-13 w-full touch-manipulation rounded-xl bg-blue-700 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-900/10 hover:bg-blue-800";

// Answers wait here until the server has them, so nothing is lost in a tunnel or on a plane.
const queueKey = (userId: number) => `acca-answers-${userId}`;
function readQueue(userId: number): Answer[] {
  try {
    return JSON.parse(localStorage.getItem(queueKey(userId)) ?? "[]");
  } catch {
    return [];
  }
}
function writeQueue(userId: number, q: Answer[]) {
  try {
    if (q.length) localStorage.setItem(queueKey(userId), JSON.stringify(q.slice(-200)));
    else localStorage.removeItem(queueKey(userId));
  } catch {
    // Storage is full or blocked: the answer still goes straight to the server.
  }
}

const online = {
  subscribe: (f: () => void) => {
    window.addEventListener("online", f);
    window.addEventListener("offline", f);
    return () => {
      window.removeEventListener("online", f);
      window.removeEventListener("offline", f);
    };
  },
  now: () => navigator.onLine,
};

function useAnswerQueue(userId: number) {
  const busy = useRef<Promise<void>>(Promise.resolve());
  const flush = useCallback(() => {
    busy.current = busy.current.then(async () => {
      const waiting = readQueue(userId);
      if (!waiting.length) return;
      try {
        await submitAnswers(waiting);
        writeQueue(userId, readQueue(userId).slice(waiting.length));
      } catch {
        // Still offline: tried again after the next answer, or when the connection returns.
      }
    });
    return busy.current;
  }, [userId]);
  useEffect(() => {
    void flush();
    const f = () => void flush();
    window.addEventListener("online", f);
    return () => window.removeEventListener("online", f);
  }, [flush]);
  const add = useCallback((a: Answer) => {
    writeQueue(userId, [...readQueue(userId), a]);
    return flush();
  }, [userId, flush]);
  return { add, flush };
}

type Props = { userId: number; first: Ask[]; paper: string | null; mode: PracticeMode; unit?: string; back: string; /** The words on the way back, when it is not an exam. */ backLabel?: string };

/** Endless practice in sets of ten, with instant feedback. */
export function Practice({ userId, first, paper, mode, unit, back, backLabel = QUIZ.back }: Props) {
  const [set, setSet] = useState(first);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [empty, setEmpty] = useState(false);
  const { add, flush } = useAnswerQueue(userId);
  const isOnline = useSyncExternalStore(online.subscribe, online.now, () => true);
  const ask = set[at];
  const picked = picks[at] ?? null;

  const pick = useCallback((o: string) => {
    if (!ask || picked !== null) return;
    setPicks((p) => [...p, o]);
    void add({ key: ask.key, seed: ask.seed, picked: o });
  }, [ask, picked, add]);
  const next = useCallback(() => {
    setAt((n) => n + 1);
    window.scrollTo({ top: 0 });
  }, []);

  // On a computer: A to D or 1 to 4 to answer, Enter to go on.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!ask || e.metaKey || e.ctrlKey || e.altKey) return;
      const i = "abcd".indexOf(e.key.toLowerCase()) >= 0 && e.key.length === 1 ? "abcd".indexOf(e.key.toLowerCase()) : "1234".indexOf(e.key);
      if (picked === null && e.key.length === 1 && i >= 0 && ask.options[i]) pick(ask.options[i]);
      else if (picked !== null && e.key === "Enter" && !(e.target instanceof HTMLElement && e.target.closest("button, a"))) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ask, picked, pick, next]);

  async function more() {
    setLoading(true);
    setFailed(false);
    try {
      await flush();
      const s = await moreQuestions({ paper, mode, unit, skip: set.map((q) => q.key) });
      if (s.length) {
        setSet(s);
        setAt(0);
        setPicks([]);
        window.scrollTo({ top: 0 });
      } else setEmpty(true);
    } catch {
      setFailed(true);
    }
    setLoading(false);
  }

  const offline = !isOnline && <p className="mb-3 rounded-xl bg-sun-100 px-4 py-3 text-sm text-ink-900" role="status">{QUIZ.offline}</p>;
  if (!ask) {
    const score = set.filter((q, i) => picks[i] === q.right).length;
    const share = score / set.length;
    const missed = set.filter((q, i) => picks[i] !== q.right);
    return (
      <div className="mx-auto max-w-2xl">
        {offline}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink-100 sm:p-8">
          <p className="text-4xl font-bold tabular-nums">{QUIZ.score(score, set.length)}</p>
          <p className="mt-2 text-lg text-ink-600">{share >= 0.8 ? QUIZ.great : share >= 0.5 ? QUIZ.good : QUIZ.low}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {!empty && <button type="button" onClick={more} disabled={loading} className="min-h-12 flex-1 basis-48 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800 disabled:opacity-60">{QUIZ.more}</button>}
            <Link href={back} className="flex min-h-12 flex-1 basis-40 items-center justify-center rounded-xl px-6 py-3 font-semibold ring-1 ring-ink-200 hover:bg-ink-50">{backLabel}</Link>
          </div>
          {failed && <p className="mt-4 text-sm text-red-700" role="alert">{QUIZ.stopped}</p>}
        </div>
        {missed.length > 0 && (
          <div className="mt-6">
            <h2 className="font-semibold">{QUIZ.missed}</h2>
            <ul className="mt-3 space-y-3">
              {missed.map((q, i) => (
                <li key={`${q.key}-${i}`} className="rounded-xl bg-white p-4 ring-1 ring-ink-100">
                  <p className="font-medium">{q.q}</p>
                  <Feedback ask={q} picked={picks[set.indexOf(q)] ?? null} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl">
      {offline}
      <div className="mb-3 flex gap-1" aria-hidden="true">
        {set.map((q, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${picks[i] === undefined ? (i === at ? "bg-blue-300" : "bg-ink-200") : picks[i] === q.right ? "bg-emerald-500" : "bg-red-400"}`} />)}
      </div>
      <QuestionCard key={at} ask={ask} picked={picked} onPick={pick} praise={at} count={QUIZ.count(at + 1, set.length)}
        footer={<button type="button" onClick={next} className={nextButton}>{at + 1 < set.length ? QUIZ.next : QUIZ.finish}</button>} />
    </div>
  );
}

/** A few real questions for visitors. Nothing is saved. */
export function SampleQuiz({ items, end }: { items: Ask[]; end: { label: string; href: string } }) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const ask = items[at];
  if (!ask) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center text-ink-900 shadow-sm ring-1 ring-ink-100">
        <p className="text-4xl font-bold">{QUIZ.score(score, items.length)}</p>
        <Link href={end.href} className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">{end.label}</Link>
      </div>
    );
  }
  return (
    <QuestionCard key={at} ask={ask} picked={picked} praise={at} lesson={false} count={QUIZ.count(at + 1, items.length)}
      onPick={(o) => { setPicked(o); if (o === ask.right) setScore((s) => s + 1); }}
      footer={<button type="button" onClick={() => { setPicked(null); setAt(at + 1); }} className={nextButton}>{at + 1 < items.length ? QUIZ.next : QUIZ.finish}</button>} />
  );
}
