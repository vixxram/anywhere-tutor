// The lessons kept on this device, and the work waiting to be sent. Browser only.
// public/offline.js reads the same database, so change the two together.
import type { Bundle, SavedLesson } from "./types";

const DB = "nulekol", VERSION = 1;
export type Waiting = { id: string; user: number; work: unknown };

export const canSave = () => typeof indexedDB !== "undefined" && typeof fetch !== "undefined" && "serviceWorker" in navigator;

function open(): Promise<IDBDatabase> {
  return new Promise((ok, no) => {
    const r = indexedDB.open(DB, VERSION);
    r.onupgradeneeded = () => {
      r.result.createObjectStore("lessons", { keyPath: "id" });
      r.result.createObjectStore("waiting", { keyPath: "id" });
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
    r.onblocked = () => no(new Error("The database is in use"));
  });
}

async function inStore<T>(store: "lessons" | "waiting", mode: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((ok, no) => {
      const t = db.transaction(store, mode), r = f(t.objectStore(store));
      t.oncomplete = () => ok(r.result);
      t.onerror = () => no(t.error ?? r.error);
      t.onabort = () => no(t.error ?? new Error("Not saved"));
    });
  } finally {
    db.close();
  }
}

const changed = () => window.dispatchEvent(new Event("nulekol-saved"));
export function onSavedChange(f: () => void) {
  window.addEventListener("nulekol-saved", f);
  return () => window.removeEventListener("nulekol-saved", f);
}

export const lessonId = (user: number, key: string) => `${user}:${key}`;
export const savedLessons = async (user: number) => (await inStore<SavedLesson[]>("lessons", "readonly", (s) => s.getAll())).filter((l) => l.user === user);
export const isSaved = async (user: number, key: string) => (await inStore<IDBValidKey | undefined>("lessons", "readonly", (s) => s.getKey(lessonId(user, key)))) !== undefined;

export async function removeLesson(user: number, key: string) {
  await inStore("lessons", "readwrite", (s) => s.delete(lessonId(user, key)));
  changed();
}

/** Fetch a lesson and keep it here. Returns false if this learner can no longer open it. */
export async function saveLesson(user: number, learner: string, key: string): Promise<boolean> {
  const res = await fetch(`/api/offline/${encodeURIComponent(key)}`);
  if (res.status === 404) {
    await removeLesson(user, key);
    return false;
  }
  if (!res.ok) throw new Error(`Lesson ${res.status}`);
  const b = (await res.json()) as Bundle;
  let audio: Blob | null = null;
  if (b.audio) {
    const a = await fetch(b.audio.src);
    if (!a.ok) throw new Error(`Audio ${a.status}`);
    audio = await a.blob();
  }
  const { toHtml } = await import("./html");
  const notes = b.notes.map((n) => ({ title: n.title, html: toHtml(n.md) }));
  const cards = b.cards.map((c) => ({ id: c.id, front: toHtml(c.front), back: toHtml(c.back) }));
  const bytes = JSON.stringify([notes, cards, b.asks]).length + (audio?.size ?? 0);
  const lesson: SavedLesson = { ...b, id: lessonId(user, key), user, learner, notes, cards, audio, bytes, savedAt: Date.now() };
  await inStore("lessons", "readwrite", (s) => s.put(lesson));
  // Ask the browser not to clear the lessons when the device runs low on space.
  void navigator.storage?.persist?.().catch(() => false);
  changed();
  return true;
}

export const waitingWork = async (user: number) => (await inStore<Waiting[]>("waiting", "readonly", (s) => s.getAll())).filter((w) => w.user === user);

let sending: Promise<number> | null = null;
/** Send work done offline. Returns how many pieces are still waiting. */
export function sendWaiting(user: number): Promise<number> {
  sending ??= (async () => {
    const all = await waitingWork(user);
    let left = all.length;
    for (let i = 0; i < all.length; i += 50) {
      const part = all.slice(i, i + 50);
      const res = await fetch("/api/offline/sync", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user, items: part.map(({ id, work }) => ({ id, work })) }),
      });
      if (!res.ok) break;
      const { done } = (await res.json()) as { done: string[] };
      for (const id of done) await inStore("waiting", "readwrite", (s) => s.delete(id));
      left -= done.length;
    }
    if (all.length) changed();
    return left;
  })().finally(() => { sending = null; });
  return sending;
}

/** Forget the saved lessons, when someone signs out. Work not sent yet is kept for its owner. */
export const clearLessons = () => inStore("lessons", "readwrite", (s) => s.clear());
