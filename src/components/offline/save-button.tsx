"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { OFFLINE } from "@/content/offline";
import { canSave, isSaved, onSavedChange, saveLesson } from "./store";

type State = "check" | "no" | "off" | "busy" | "saved" | "failed";

/** "Save for offline" on a lesson, or on several lessons at once. */
export function SaveOffline({ user, learner, keys, label = OFFLINE.save, hint }: { user: number; learner: string; keys: string[]; label?: string; hint?: string }) {
  const [state, setState] = useState<State>("check");
  const [at, setAt] = useState(0);
  const all = keys.join(" ");
  useEffect(() => {
    let live = true;
    const look = async () => {
      const next: State = !canSave() ? "no" : (await Promise.all(all.split(" ").map((k) => isSaved(user, k))).catch(() => [false])).every(Boolean) ? "saved" : "off";
      if (live) setState((s) => (s === "busy" ? s : next));
    };
    void look();
    const stop = onSavedChange(() => void look());
    return () => { live = false; stop(); };
  }, [user, all]);

  async function save() {
    setState("busy");
    try {
      for (const [i, k] of keys.entries()) {
        setAt(i + 1);
        if (keys.length === 1 || !(await isSaved(user, k))) await saveLesson(user, learner, k);
      }
      setState("saved");
    } catch (e) {
      console.warn("Not saved for offline", e);
      setState("failed");
    }
  }

  if (state === "no") return null;
  if (state === "saved") {
    return (
      <span className="inline-flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 text-sm" role="status">
        <span className="inline-flex items-center gap-2 font-semibold text-emerald-700"><Icon name="check" className="h-5 w-5" /> {OFFLINE.saved}</span>
        <Link href="/saved" className="font-semibold underline">{OFFLINE.see}</Link>
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col gap-1">
      <button type="button" onClick={save} disabled={state !== "off" && state !== "failed"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink-200 bg-white px-5 py-3 font-semibold text-ink-800 hover:bg-ink-50 disabled:opacity-60">
        <Icon name="download" className="h-5 w-5" />
        {state === "busy" ? (keys.length > 1 ? OFFLINE.savingPaper(at, keys.length) : OFFLINE.saving) : label}
      </button>
      {hint && state !== "failed" && <span className="text-sm text-ink-500">{hint}</span>}
      {state === "failed" && <span role="alert" className="max-w-sm text-sm text-red-700">{OFFLINE.failed}</span>}
    </span>
  );
}
