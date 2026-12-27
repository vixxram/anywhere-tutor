"use client";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { Button, Card } from "@/components/ui";
import { OFFLINE } from "@/content/offline";
import { canSave, onSavedChange, removeLesson, savedLessons, saveLesson, sendWaiting, waitingWork } from "./store";
import type { SavedLesson } from "./types";

const mb = (bytes: number) => (bytes < 1e7 ? Math.max(0.1, bytes / 1e6).toFixed(1) : String(Math.round(bytes / 1e6)));
/** Saved lessons are fetched again after this long, so corrections reach the device. */
const FRESH = 7 * 864e5;

/** What is kept on this device, for the signed-in learner. */
export function SavedList({ user, learner }: { user: number; learner: string }) {
  const [lessons, setLessons] = useState<Omit<SavedLesson, "audio">[] | null>(null);
  const [audio, setAudio] = useState<Set<string>>(new Set());
  const [waiting, setWaiting] = useState(0);
  const [can, setCan] = useState(true);
  const look = useCallback(async () => {
    if (!canSave()) { setCan(false); setLessons([]); return; }
    const all = await savedLessons(user);
    setAudio(new Set(all.filter((l) => l.audio).map((l) => l.id)));
    setLessons(all.sort((a, b) => a.place.localeCompare(b.place) || a.key.localeCompare(b.key, "en", { numeric: true })));
    setWaiting((await waitingWork(user)).length);
  }, [user]);
  useEffect(() => {
    const go = () => void look().catch(() => setLessons([]));
    const t = setTimeout(go, 0);
    const stop = onSavedChange(go);
    void (async () => {
      await sendWaiting(user);
      for (const l of await savedLessons(user)) if (Date.now() - l.savedAt > FRESH) await saveLesson(user, learner, l.key);
    })().catch(() => {});
    return () => { clearTimeout(t); stop(); };
  }, [user, learner, look]);

  if (!lessons) return <div className="h-24 animate-pulse rounded-xl bg-ink-100" />;
  if (!can) return <Card>{OFFLINE.unsupported}</Card>;
  const groups = [...new Set(lessons.map((l) => l.group))];
  return (
    <div className="space-y-6">
      {waiting > 0 && (
        <Card className="flex flex-wrap items-center gap-3 border-sun-300 bg-sun-50">
          <p className="flex-1 font-medium">{OFFLINE.waiting(waiting)}</p>
          <Button onClick={() => void sendWaiting(user).catch(() => {})}>{OFFLINE.send}</Button>
        </Card>
      )}
      {lessons.length === 0 && <Card className="py-10 text-center text-ink-600">{OFFLINE.empty}</Card>}
      {groups.map((g) => (
        <section key={g}>
          <h2 className="mb-3 font-semibold">{g}</h2>
          <Card className="divide-y divide-ink-100 p-0">
            {lessons.filter((l) => l.group === g).map((l) => (
              <div key={l.id} className="flex items-center gap-3 px-4 py-3">
                {/* A plain page, not an app route: it must open the same way with no connection. */}
                <a href={`/offline.html#${encodeURIComponent(l.id)}`} className="min-w-0 flex-1">
                  <span className="block font-medium leading-snug">{l.title}</span>
                  <span className="block text-sm text-ink-500">
                    {l.place} · {[OFFLINE.has.read, l.asks.length && OFFLINE.has.ask, l.cards.length && OFFLINE.has.cards, audio.has(l.id) && OFFLINE.has.audio].filter(Boolean).join(", ")} · {mb(l.bytes)} MB
                  </span>
                </a>
                <button type="button" onClick={() => void removeLesson(user, l.key)} aria-label={`${OFFLINE.remove}: ${l.title}`} className="min-h-11 rounded-lg px-3 text-sm font-medium text-red-700 underline">{OFFLINE.remove}</button>
              </div>
            ))}
          </Card>
        </section>
      ))}
      {lessons.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-600">
          <span className="inline-flex items-center gap-2"><Icon name="download" className="h-4 w-4" /> {OFFLINE.used(mb(lessons.reduce((n, l) => n + l.bytes, 0)))}</span>
          <button type="button" className="font-medium text-red-700 underline" onClick={() => { if (window.confirm(OFFLINE.removeAsk)) void Promise.all(lessons.map((l) => removeLesson(user, l.key))); }}>{OFFLINE.removeAll}</button>
        </p>
      )}
      <p className="text-sm text-ink-500">{OFFLINE.note}</p>
    </div>
  );
}
