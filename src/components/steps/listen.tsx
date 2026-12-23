"use client";
import { PLAYER } from "@/content/steps/text";
import type { useVoice } from "./voice";

/** Listen, listen slowly, stop. */
export function ListenButton({ voice, onPlay, onStop, big = false }: { voice: ReturnType<typeof useVoice>; onPlay: (slow: boolean) => void; onStop?: () => void; big?: boolean }) {
  const b = `inline-flex items-center gap-2 rounded-full font-bold shadow-sm ${big ? "min-h-16 px-7 text-xl" : "min-h-11 px-4 text-sm"}`;
  if (voice.speaking) return <button type="button" onClick={() => { voice.stop(); onStop?.(); }} className={`${b} bg-ink-900 text-white`}><span aria-hidden>⏹</span> {PLAYER.stop}</button>;
  return (
    <span className="inline-flex flex-wrap justify-center gap-2">
      <button type="button" onClick={() => onPlay(false)} className={`${b} bg-sky-700 text-white hover:bg-sky-800`}><span aria-hidden>🔊</span> {PLAYER.listen}</button>
      <button type="button" onClick={() => onPlay(true)} className={`${b} bg-white text-ink-800 ring-1 ring-ink-200 hover:bg-ink-50`}><span aria-hidden>🐢</span> {PLAYER.slow}</button>
    </span>
  );
}
