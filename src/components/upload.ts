"use client";
import { VIDEO_TEXT } from "@/content/videos";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const keyOf = (f: Blob, purpose: string) => (f instanceof File && f.lastModified ? `up:${purpose}:${f.name}:${f.size}:${f.lastModified}` : null);

/** Sends a file in pieces and tries again after a lost connection. Answers the upload's id. */
export async function sendFile(f: Blob, purpose: string, onProgress: (percent: number, retrying?: boolean) => void): Promise<string> {
  const key = keyOf(f, purpose);
  let id = "", at = 0, piece = 4 * 1024 * 1024;
  const before = key && localStorage.getItem(key);
  if (before) {
    const r = await fetch(`/api/uploads/${before}`).catch(() => null);
    if (r?.ok) { id = before; at = ((await r.json()) as { received: number }).received; }
  }
  if (!id) {
    const r = await fetch("/api/uploads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ purpose, size: f.size }) });
    const a = (await r.json().catch(() => ({}))) as { id?: string; piece?: number; error?: string };
    if (!a.id) throw new Error(a.error ?? VIDEO_TEXT.uploadFailed);
    id = a.id;
    piece = a.piece ?? piece;
    if (key) localStorage.setItem(key, id);
  }
  let fails = 0;
  onProgress(Math.floor((at / f.size) * 100));
  while (at < f.size) {
    try {
      const r = await fetch(`/api/uploads/${id}?at=${at}`, { method: "PUT", body: f.slice(at, at + piece) });
      if (!r.ok) throw new Error();
      at = ((await r.json()) as { received: number }).received;
      fails = 0;
      onProgress(Math.floor((at / f.size) * 100));
    } catch {
      if (++fails > 8) throw new Error(VIDEO_TEXT.uploadFailed);
      onProgress(Math.floor((at / f.size) * 100), true);
      await wait(Math.min(15000, 1000 * 2 ** (fails - 1)));
      const r = await fetch(`/api/uploads/${id}`).catch(() => null);
      if (r?.ok) at = ((await r.json()) as { received: number }).received;
    }
  }
  if (key) localStorage.removeItem(key);
  return id;
}
