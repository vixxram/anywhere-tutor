"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { keepWritten } from "@/app/written-actions";
import { WRITTEN } from "@/content/acca/written-text";
import type { WrittenAnswers } from "@/lib/acca-written";
import { UnitNotes } from "../notes";
import { Editor } from "./editor";
import { Grid } from "./grid";

export type PaperTask = { id: string; letter: string; marks: number; task: string; skills: boolean };
export type PaperQuestion = { id: string; title: string; marks: number; case: string; tasks: PaperTask[] };

const clock = (s: number) => `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ""}${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const empty = { text: "", sheet: {} };

/** The written paper: the case beside the answer on a computer, and above it on a phone. */
export function WrittenPaper({ id, questions, saved, deadline }: { id: number; questions: PaperQuestion[]; saved: WrittenAnswers; deadline: string | null }) {
  const router = useRouter();
  const store = `nl-written-${id}`;
  const [answers, setAnswers] = useState<WrittenAnswers>(saved);
  const [ready, setReady] = useState(false);
  const [at, setAt] = useState(0);
  const [tab, setTab] = useState<Record<string, "text" | "sheet">>({});
  const [left, setLeft] = useState<number | null>(null);
  const [state, setState] = useState<"saved" | "saving" | "failed">("saved");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const latest = useRef(saved), dirty = useRef(false), closing = useRef(false);
  const tasks = questions.flatMap((q) => q.tasks.map((t) => ({ ...t, q })));
  const now = tasks[at];

  // Words typed without a connection wait on this device.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const kept = localStorage.getItem(store);
        if (kept) { latest.current = JSON.parse(kept); dirty.current = true; setAnswers(latest.current); }
      } catch { /* storage is blocked */ }
      setReady(true);
    }, 0);
    return () => clearTimeout(t);
  }, [store]);

  const save = useCallback(async () => {
    if (!dirty.current || closing.current) return;
    dirty.current = false;
    setState("saving");
    const sent = latest.current;
    try {
      const { ok } = await keepWritten(id, sent, false);
      if (!ok) return router.refresh();
      if (latest.current === sent) localStorage.removeItem(store);
      setState("saved");
    } catch {
      dirty.current = true;
      setState("failed");
    }
  }, [id, router, store]);

  const handIn = useCallback(async () => {
    if (closing.current) return;
    closing.current = true;
    setBusy(true);
    setError("");
    try {
      const { ok } = await keepWritten(id, latest.current, true);
      if (!ok) throw new Error();
      localStorage.removeItem(store);
      dirty.current = false;
      router.refresh();
    } catch {
      closing.current = false;
      setBusy(false);
      setError(WRITTEN.saveFailed);
    }
  }, [id, router, store]);

  useEffect(() => {
    const t = setInterval(save, 4000);
    const hide = () => { if (document.hidden) save(); };
    const warn = (e: BeforeUnloadEvent) => { if (dirty.current) e.preventDefault(); };
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("beforeunload", warn);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", hide); window.removeEventListener("beforeunload", warn); };
  }, [save]);

  useEffect(() => {
    if (!deadline) return;
    const end = Date.parse(deadline);
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) handIn();
    };
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [deadline, handIn]);

  const change = (part: Partial<{ text: string; sheet: Record<string, string> }>) => {
    latest.current = { ...latest.current, [now.id]: { ...empty, ...latest.current[now.id], ...part } };
    dirty.current = true;
    setAnswers(latest.current);
    try { localStorage.setItem(store, JSON.stringify(latest.current)); } catch { /* storage is full or blocked */ }
  };
  const has = (k: string) => Boolean(answers[k]?.text.trim() || Object.keys(answers[k]?.sheet ?? {}).length);
  const go = (i: number) => { save(); setAt(i); window.scrollTo({ top: 0 }); };
  const ask = () => { if (window.confirm(WRITTEN.confirm(tasks.filter((t) => !t.skills && !has(t.id)).length))) handIn(); };
  const view = tab[now.id] ?? "text";

  return (
    <div className="pb-24">
      <div className="sticky top-0 z-30 -mx-4 mb-5 border-b border-ink-100 bg-white/95 px-4 py-2 backdrop-blur sm:mx-0 sm:rounded-xl sm:border">
        <div className="flex items-center gap-3">
          <p className={`text-lg font-bold tabular-nums ${left !== null && left < 300 ? "text-red-700" : ""}`} role="timer" aria-label={WRITTEN.left}>{deadline ? (left === null ? "" : clock(left)) : <span className="text-sm font-medium text-ink-500">{WRITTEN.noClock}</span>}</p>
          <p className={`flex-1 text-sm ${state === "failed" ? "text-red-700" : "text-ink-500"}`} role="status">{state === "saving" ? WRITTEN.saving : state === "failed" ? WRITTEN.notSaved : WRITTEN.saved}</p>
          <button type="button" onClick={ask} disabled={busy} className="min-h-11 rounded-xl bg-blue-700 px-5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? WRITTEN.handingIn : WRITTEN.handIn}</button>
        </div>
        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label={WRITTEN.question}>
          {tasks.map((t, i) => (
            <button key={t.id} type="button" role="tab" aria-selected={i === at} onClick={() => go(i)} className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border-2 px-3 text-sm font-semibold ${i === at ? "border-blue-700 bg-blue-50" : "border-ink-100 bg-white"} ${i > 0 && tasks[i - 1].q.id !== t.q.id ? "ml-3" : ""}`}>
              {t.letter}{has(t.id) && <span className="text-emerald-700" aria-label={WRITTEN.saved}>✓</span>}
            </button>
          ))}
        </div>
      </div>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-red-800">{error}</p>}
      {left === 0 && !error && <p role="status" className="mb-4 rounded-lg bg-sun-50 px-4 py-3">{WRITTEN.timeUp}</p>}
      <div className="grid gap-6 lg:grid-cols-2">
        <details open className="group h-fit rounded-xl border border-ink-100 bg-white p-4 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <summary className="cursor-pointer text-lg font-bold">{now.q.title} <span className="text-sm font-medium text-ink-500">{WRITTEN.marks(now.q.marks)}</span></summary>
          <UnitNotes>{now.q.case}</UnitNotes>
        </details>
        <div className="min-w-0">
          <h2 className="font-semibold leading-relaxed"><span className="mr-2 rounded-md bg-ink-900 px-2 py-0.5 text-white">{now.letter}</span>{now.task} <span className="whitespace-nowrap font-medium text-ink-500">({WRITTEN.marks(now.marks)})</span></h2>
          {now.skills ? <p className="mt-4 rounded-xl bg-ink-50 p-4 text-ink-700">{WRITTEN.skillsNote}</p> : ready && (
            <>
              <div className="my-3 inline-flex rounded-xl bg-ink-100 p-1" role="tablist" aria-label={WRITTEN.yourAnswer}>
                {(["text", "sheet"] as const).map((v) => <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setTab({ ...tab, [now.id]: v })} className={`min-h-10 rounded-lg px-4 text-sm font-semibold ${view === v ? "bg-white shadow-sm" : "text-ink-600"}`}>{WRITTEN[v]}</button>)}
              </div>
              {view === "text"
                ? <Editor key={now.id} label={WRITTEN.yourAnswer} value={answers[now.id]?.text ?? ""} onChange={(text) => { if (text !== (latest.current[now.id]?.text ?? "")) change({ text: text.slice(0, 30_000) }); }} />
                : <Grid key={now.id} value={answers[now.id]?.sheet ?? {}} onChange={(sheet) => change({ sheet })} />}
            </>
          )}
          <div className="mt-5 flex justify-between gap-3">
            <button type="button" disabled={at === 0} onClick={() => go(at - 1)} className="min-h-12 rounded-xl border border-ink-200 px-5 font-semibold disabled:opacity-40">{WRITTEN.previous}</button>
            {at < tasks.length - 1
              ? <button type="button" onClick={() => go(at + 1)} className="min-h-12 rounded-xl bg-ink-900 px-6 font-semibold text-white">{WRITTEN.next}</button>
              : <button type="button" onClick={ask} disabled={busy} className="min-h-12 rounded-xl bg-blue-700 px-6 font-semibold text-white">{busy ? WRITTEN.handingIn : WRITTEN.handIn}</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
