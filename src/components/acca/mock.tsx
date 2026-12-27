"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { handInMock } from "@/app/acca-actions";
import { MOCK, QUIZ } from "@/content/acca/text";
import type { Ask, MockAsk } from "@/content/acca/types";
import { QuestionCard } from "./quiz";

type Saved = { picked: (string | null)[]; flags: number[] };
const clock = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  return `${h ? `${h}:` : ""}${String(Math.floor((s % 3600) / 60)).padStart(h ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/** A timed paper. Answers are kept on the device as you go, and marked by the server at the end. */
export function MockExam({ id, endsAt, questions }: { id: number; endsAt: number; questions: MockAsk[] }) {
  const router = useRouter();
  const [picked, setPicked] = useState<(string | null)[]>(() => questions.map(() => null));
  const [flags, setFlags] = useState<number[]>([]);
  const [at, setAt] = useState(0);
  const [now, setNow] = useState<number | null>(null);
  const [asking, setAsking] = useState(false);
  const [state, setState] = useState<"open" | "sending" | "failed">("open");
  const sent = useRef(false);
  const box = `acca-mock-${id}`;

  useEffect(() => {
    // After the first paint: pick up where this device left off, and start the clock.
    const start = setTimeout(() => {
      try {
        const s = JSON.parse(localStorage.getItem(box) ?? "null") as Saved | null;
        if (s?.picked.length === questions.length) {
          setPicked(s.picked);
          setFlags(s.flags);
        }
      } catch {
        // Nothing saved.
      }
      setNow(Date.now());
    }, 0);
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearTimeout(start);
      clearInterval(t);
    };
  }, [box, questions.length]);

  const save = (s: Saved) => {
    setPicked(s.picked);
    setFlags(s.flags);
    try {
      localStorage.setItem(box, JSON.stringify(s));
    } catch {
      // Storage blocked: the answers stay on this page.
    }
  };

  const send = useCallback(async (answers: (string | null)[]) => {
    if (sent.current) return;
    sent.current = true;
    setState("sending");
    try {
      if (!(await handInMock(id, answers)).ok) throw new Error("not saved");
      localStorage.removeItem(box);
      window.scrollTo({ top: 0 });
      router.refresh();
    } catch {
      sent.current = false;
      setState("failed");
    }
  }, [id, box, router]);

  const over = now !== null && now >= endsAt;
  useEffect(() => {
    if (over && state === "open") void Promise.resolve().then(() => send(picked));
  }, [over, state, picked, send]);

  const q = questions[at];
  const left = picked.filter((p) => p === null).length;
  const low = now !== null && endsAt - now < 5 * 60_000;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="sticky top-16 z-10 -mx-4 mb-4 flex items-center justify-between gap-3 border-b border-ink-100 bg-ink-50/95 px-4 py-3 backdrop-blur">
        <span className="text-sm text-ink-600">{QUIZ.count(at + 1, questions.length)}</span>
        <span role="timer" aria-label={MOCK.left} className={`text-lg font-bold tabular-nums ${low ? "text-red-700" : ""}`}>{now === null ? "" : clock(endsAt - now)}</span>
        <button type="button" onClick={() => setAsking(true)} disabled={state === "sending"} className="min-h-11 rounded-lg bg-ink-900 px-4 font-semibold text-white disabled:opacity-60">{MOCK.submit}</button>
      </div>
      {state === "failed" && (
        <div className="mb-4 rounded-xl bg-red-50 p-4 text-sm text-red-900" role="alert">
          <p>{MOCK.failed}</p>
          <button type="button" onClick={() => send(picked)} className="mt-2 font-bold underline">{MOCK.submit}</button>
        </div>
      )}
      {asking && (
        <div className="mb-4 rounded-xl bg-white p-5 ring-2 ring-ink-900" role="alertdialog" aria-label={MOCK.confirm(left)}>
          <p className="font-semibold">{MOCK.confirm(left)}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setAsking(false); void send(picked); }} className="min-h-11 rounded-lg bg-blue-700 px-5 font-semibold text-white">{MOCK.yes}</button>
            <button type="button" onClick={() => setAsking(false)} className="min-h-11 rounded-lg px-5 font-semibold ring-1 ring-ink-200">{MOCK.no}</button>
          </div>
        </div>
      )}
      <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-7">
        <p className="text-lg font-semibold leading-snug">{q.q}</p>
        <div className="mt-5 space-y-2.5" role="radiogroup" aria-label={QUIZ.count(at + 1, questions.length)}>
          {q.options.map((o, i) => (
            <button key={o} type="button" role="radio" aria-checked={picked[at] === o} disabled={over} onClick={() => save({ flags, picked: picked.map((p, n) => (n === at ? o : p)) })}
              className={`flex min-h-14 w-full touch-manipulation items-center gap-3 rounded-xl border-2 px-4 py-3 text-left ${picked[at] === o ? "border-blue-700 bg-blue-50" : "border-ink-200 hover:border-blue-400"}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${picked[at] === o ? "bg-blue-700 text-white" : "bg-ink-100 text-ink-700"}`} aria-hidden="true">{"ABCD"[i]}</span>
              <span className="min-w-0 break-words">{o}</span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-2">
          <button type="button" disabled={at === 0} onClick={() => setAt(at - 1)} className="min-h-12 rounded-xl px-4 font-semibold ring-1 ring-ink-200 disabled:opacity-40">{MOCK.previous}</button>
          <button type="button" aria-pressed={flags.includes(at)} onClick={() => save({ picked, flags: flags.includes(at) ? flags.filter((f) => f !== at) : [...flags, at] })} className={`min-h-12 rounded-xl px-4 text-sm font-semibold ${flags.includes(at) ? "bg-sun-200 text-ink-950" : "text-ink-600 ring-1 ring-ink-200"}`}>{flags.includes(at) ? MOCK.flagged : MOCK.flag}</button>
          <button type="button" disabled={at + 1 >= questions.length} onClick={() => setAt(at + 1)} className="ml-auto min-h-12 rounded-xl bg-blue-700 px-6 font-bold text-white disabled:opacity-40">{MOCK.next}</button>
        </div>
      </div>
      <nav aria-label="Questions" className="mt-5 grid grid-cols-8 gap-2 sm:grid-cols-10">
        {questions.map((x, i) => (
          <button key={x.key + i} type="button" onClick={() => setAt(i)} aria-current={i === at ? "true" : undefined}
            className={`relative h-10 rounded-lg text-sm font-semibold tabular-nums ${i === at ? "ring-2 ring-ink-900" : "ring-1 ring-ink-200"} ${picked[i] ? "bg-blue-100 text-blue-900" : "bg-white text-ink-600"}`}>
            {i + 1}
            {flags.includes(i) && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-sun-500"><span className="sr-only">{MOCK.flagged}</span></span>}
          </button>
        ))}
      </nav>
    </div>
  );
}

/** A numbered mock with the answer and the reason after each question. Marked and stored by the server at the end. */
export function InstantMock({ id, questions }: { id: number; questions: Ask[] }) {
  const router = useRouter();
  const [picked, setPicked] = useState<(string | null)[]>(() => questions.map(() => null));
  const [at, setAt] = useState(0);
  const [state, setState] = useState<"loading" | "open" | "sending" | "failed">("loading");
  const box = `acca-mock-${id}`;

  useEffect(() => {
    // After the first paint: go on from the first question this device has no answer for.
    const start = setTimeout(() => {
      try {
        const s = JSON.parse(localStorage.getItem(box) ?? "null") as Saved | null;
        if (s?.picked.length === questions.length) {
          setPicked(s.picked);
          const next = s.picked.indexOf(null);
          setAt(next < 0 ? questions.length - 1 : next);
        }
      } catch {
        // Nothing saved.
      }
      setState("open");
    }, 0);
    return () => clearTimeout(start);
  }, [box, questions.length]);

  function pick(o: string) {
    if (state !== "open") return;
    const now = picked.map((p, n) => (n === at ? o : p));
    setPicked(now);
    try {
      localStorage.setItem(box, JSON.stringify({ picked: now, flags: [] } satisfies Saved));
    } catch {
      // Storage blocked: the answers stay on this page.
    }
  }

  async function next() {
    if (at + 1 < questions.length) {
      setAt(at + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    setState("sending");
    try {
      if (!(await handInMock(id, picked)).ok) throw new Error("not saved");
      localStorage.removeItem(box);
      window.scrollTo({ top: 0 });
      router.refresh();
    } catch {
      setState("failed");
    }
  }

  const last = at + 1 >= questions.length;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex gap-1" aria-hidden="true">
        {questions.map((q, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${picked[i] === null ? (i === at ? "bg-blue-300" : "bg-ink-200") : picked[i] === q.right ? "bg-emerald-500" : "bg-red-400"}`} />)}
      </div>
      <QuestionCard key={at} ask={questions[at]} picked={picked[at]} onPick={pick} praise={at} count={QUIZ.count(at + 1, questions.length)}
        footer={
          <>
            {state === "failed" && <p className="mb-3 rounded-xl bg-red-50 p-4 text-sm text-red-900" role="alert">{MOCK.failed}</p>}
            <button type="button" onClick={next} disabled={state === "sending"} className="min-h-13 w-full touch-manipulation rounded-xl bg-blue-700 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-900/10 hover:bg-blue-800 disabled:opacity-60">{state === "sending" ? MOCK.saving : last ? MOCK.result : QUIZ.next}</button>
          </>
        } />
      <p className="mt-4 text-center text-sm text-ink-500">{MOCK.leave}</p>
    </div>
  );
}
