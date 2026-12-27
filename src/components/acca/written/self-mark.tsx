"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { markMyself } from "@/app/written-actions";
import type { WrittenPoint } from "@/content/acca/written/parse";
import { WRITTEN } from "@/content/acca/written-text";

type Marks = Record<string, number[]>;
type Worth = Record<string, { marks: number; points: number[] }>;
const Context = createContext<{ self: Marks; toggle: (task: string, i: number) => void; worth: Worth } | null>(null);
const sum = (worth: Worth[string], ticked: number[] = []) => Math.min(worth.marks, ticked.reduce((n, i) => n + (worth.points[i] ?? 0), 0));

/** Keeps the ticks of the whole paper together and saves them shortly after each change. */
export function SelfMarking({ id, saved, worth, children }: { id: number; saved: Marks | null; worth: Worth; children: React.ReactNode }) {
  const [self, setSelf] = useState<Marks>(saved ?? {});
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    if (!touched) return;
    timer.current = setTimeout(() => { markMyself(id, self).catch(() => {}); }, 600);
    return () => clearTimeout(timer.current);
  }, [id, self, touched]);
  const toggle = (task: string, i: number) => {
    setTouched(true);
    setSelf((s) => ({ ...s, [task]: s[task]?.includes(i) ? s[task].filter((x) => x !== i) : [...(s[task] ?? []), i] }));
  };
  const total = Object.entries(worth).reduce((n, [t, w]) => n + sum(w, self[t]), 0), of = Object.values(worth).reduce((n, w) => n + w.marks, 0);
  return (
    <Context.Provider value={{ self, toggle, worth }}>
      {children}
      <div className="sticky bottom-20 z-20 mt-8 flex items-center justify-between rounded-xl bg-ink-900 px-5 py-3 text-white shadow-lg lg:bottom-4" role="status">
        <span className="font-semibold">{WRITTEN.total}</span><span className="text-xl font-bold tabular-nums">{total} / {of} <span className="text-base font-medium text-ink-300">{Math.round((total / of) * 100)}%</span></span>
      </div>
    </Context.Provider>
  );
}

export function GuideTicks({ task, points }: { task: string; points: WrittenPoint[] }) {
  const all = useContext(Context);
  if (!all) return null;
  const mine = all.self[task] ?? [];
  return (
    <fieldset className="rounded-xl border-2 border-blue-100 bg-blue-50/50 p-4">
      <legend className="px-1 font-semibold">{WRITTEN.guide}</legend>
      <p className="text-sm text-ink-600">{WRITTEN.guideHelp}</p>
      <div className="mt-2 divide-y divide-blue-100">
        {points.map((p, i) => (
          <label key={i} className="flex min-h-12 cursor-pointer items-center gap-3 py-2">
            <input type="checkbox" checked={mine.includes(i)} onChange={() => all.toggle(task, i)} className="h-6 w-6 shrink-0 accent-blue-700" />
            <span className="flex-1 text-sm leading-snug">{p.text}</span>
            <span className="text-sm font-bold tabular-nums text-ink-600">{p.marks}</span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-right font-bold tabular-nums">{sum(all.worth[task], mine)} / {all.worth[task].marks}</p>
    </fieldset>
  );
}
