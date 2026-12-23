"use client";
import { useEffect, useRef, useState } from "react";
import { PLAYER } from "@/content/steps/text";
import { chime } from "./voice";
import type { Lang } from "@/content/steps/types";

const ACCENTS = ["é", "è", "ê", "à", "â", "ç", "ô", "î", "ï", "û", "ù", "œ", "'", "-"];

/** Key in an answer: a number pad for maths, the device keyboard (and accents) for words. */
export function TypeAnswer({ maths, lang, signs, locked, onSubmit }: { maths: boolean; lang: Lang; signs: boolean; locked: boolean; onSubmit: (v: string) => void }) {
  const [v, setV] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    // On phones, focusing would pop the keyboard over the question; the pad is on screen for maths anyway.
    if (window.matchMedia("(pointer: fine)").matches) ref.current?.focus();
  }, []);
  const add = (k: string) => !locked && setV((x) => (x.length < 60 ? x + k : x));
  const go = () => v.trim() && !locked && onSubmit(v);
  const keys = [..."123456789", ...(signs ? ["-"] : []), "0", ...(signs ? [".", "/"] : [])];
  return (
    <form
      className="mx-auto w-full max-w-md space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
    >
      <input
        ref={ref} value={v} onChange={(e) => setV(e.target.value)} readOnly={locked} aria-label={PLAYER.yourAnswer} maxLength={60}
        inputMode={maths ? "none" : "text"} lang={lang} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
        className="block w-full rounded-2xl border-4 border-ink-200 bg-white p-3 text-center text-3xl font-extrabold outline-none focus:border-brand-500"
      />
      {maths ? (
        <div className="mx-auto grid max-w-xs grid-cols-3 gap-2">
          {keys.map((k) => <button key={k} type="button" onClick={() => add(k)} className="h-14 rounded-2xl bg-white text-2xl font-bold shadow-sm ring-1 ring-ink-200 active:bg-ink-100">{k}</button>)}
          <button type="button" onClick={() => !locked && setV((x) => x.slice(0, -1))} aria-label="Delete" className="h-14 rounded-2xl bg-ink-100 text-2xl font-bold active:bg-ink-200">⌫</button>
          <button type="submit" disabled={!v.trim() || locked} className={`h-14 rounded-2xl bg-brand-700 text-lg font-extrabold text-white disabled:bg-ink-300 ${signs ? "col-span-1" : ""}`}>{PLAYER.check}</button>
        </div>
      ) : (
        <>
          {lang === "fr" && (
            <div className="flex flex-wrap justify-center gap-1.5">
              {ACCENTS.map((k) => (
                <button key={k} type="button" onClick={() => { add(k); ref.current?.focus(); }} className="h-11 w-11 rounded-xl bg-white text-xl font-bold shadow-sm ring-1 ring-ink-200 active:bg-ink-100">{k}</button>
              ))}
            </div>
          )}
          <button type="submit" disabled={!v.trim() || locked} className="block h-14 w-full rounded-2xl bg-brand-700 text-lg font-extrabold text-white disabled:bg-ink-300">{PLAYER.check}</button>
        </>
      )}
    </form>
  );
}

/** Put letters, words or numbers in order by tapping them. */
export function TilesAnswer({ tiles, join, lang, locked, onSubmit }: { tiles: string[]; join: string; lang: Lang; locked: boolean; onSubmit: (v: string) => void }) {
  const [picked, setPicked] = useState<number[]>([]);
  const cls = `min-h-14 rounded-2xl px-4 py-2 font-extrabold shadow-sm ${join === "" ? "min-w-14 text-3xl" : "text-xl"}`;
  return (
    <div className="mx-auto max-w-xl space-y-4" lang={lang}>
      <div aria-label={PLAYER.yourAnswer} className="flex min-h-20 flex-wrap items-center justify-center gap-2 rounded-2xl border-4 border-dashed border-ink-200 bg-white p-3">
        {picked.map((t, i) => (
          <button key={t} type="button" disabled={locked} onClick={() => setPicked(picked.filter((_, j) => j !== i))} className={`${cls} bg-brand-700 text-white`}>{tiles[t]}</button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {tiles.map((t, i) => (
          <button key={i} type="button" disabled={locked || picked.includes(i)} onClick={() => setPicked([...picked, i])} className={`${cls} bg-white ring-2 ring-ink-200 disabled:opacity-25`}>{t}</button>
        ))}
      </div>
      <button type="button" disabled={locked || picked.length !== tiles.length} onClick={() => onSubmit(picked.map((i) => tiles[i]).join(join))} className="block h-14 w-full rounded-2xl bg-brand-700 text-lg font-extrabold text-white disabled:bg-ink-300">
        {PLAYER.check}
      </button>
    </div>
  );
}

const SIZE = 320;
/** Draw over a big number or letter with a finger. */
export function TraceAnswer({ glyph, locked, onSubmit }: { glyph: string; locked: boolean; onSubmit: (v: string) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const mask = useRef<Uint8Array | null>(null); // 1 where the figure is, 2 once drawn over
  const last = useRef<{ x: number; y: number } | null>(null);
  const goes = useRef(0);
  const [hint, setHint] = useState(false);

  const base = () => {
    const c = canvas.current!;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.fillStyle = "#c9d4df";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 ${glyph.length > 1 ? 200 : 270}px Arial, Helvetica, sans-serif`;
    ctx.fillText(glyph, SIZE / 2, SIZE / 2 + 12);
    const px = ctx.getImageData(0, 0, SIZE, SIZE).data;
    mask.current = Uint8Array.from({ length: SIZE * SIZE }, (_, i) => (px[i * 4] < 240 ? 1 : 0));
  };
  useEffect(base, [glyph]);

  const at = (e: React.PointerEvent) => {
    const r = canvas.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  };
  const draw = (e: React.PointerEvent) => {
    if (!last.current || locked) return;
    const p = at(e);
    const ctx = canvas.current!.getContext("2d")!;
    ctx.strokeStyle = "#e11d48";
    ctx.lineWidth = 18;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    // Mark what the finger passed over, generously: small hands wobble.
    const m = mask.current!;
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - last.current.x, p.y - last.current.y) / 6));
    for (let i = 0; i <= n; i++) {
      const cx = last.current.x + ((p.x - last.current.x) * i) / n, cy = last.current.y + ((p.y - last.current.y) * i) / n;
      for (let y = Math.max(0, Math.floor(cy - 24)); y < Math.min(SIZE, cy + 24); y++)
        for (let x = Math.max(0, Math.floor(cx - 24)); x < Math.min(SIZE, cx + 24); x++) if (m[y * SIZE + x] === 1 && (x - cx) ** 2 + (y - cy) ** 2 < 576) m[y * SIZE + x] = 2;
    }
    last.current = p;
  };
  const check = () => {
    const m = mask.current!;
    let all = 0, hit = 0;
    for (const v of m) if (v) { all++; if (v === 2) hit++; }
    goes.current++;
    // A third go always counts: the practice is what matters.
    if (hit / all > 0.75 || goes.current > 2) return onSubmit(glyph);
    chime.wrong();
    setHint(true);
  };
  return (
    <div className="mx-auto w-full max-w-xs space-y-3">
      <canvas
        ref={canvas} width={SIZE} height={SIZE} role="img" aria-label={`Trace ${glyph}`}
        className="w-full touch-none rounded-3xl border-4 border-dashed border-ink-200 bg-white"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); draw(e); }}
        onPointerMove={draw} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }}
      />
      {hint && <p role="status" className="text-center font-bold text-amber-800">{PLAYER.traceMore}</p>}
      <div className="flex gap-2">
        <button type="button" disabled={locked} onClick={base} className="h-14 flex-1 rounded-2xl bg-white text-lg font-bold ring-2 ring-ink-200">{PLAYER.clear}</button>
        <button type="button" disabled={locked} onClick={check} className="h-14 flex-1 rounded-2xl bg-brand-700 text-lg font-extrabold text-white">{PLAYER.done}</button>
      </div>
    </div>
  );
}

/** Record yourself reading and play it back. The sound stays in this page. */
export function Recorder() {
  const [state, setState] = useState<"idle" | "on" | "off" | "fail">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  useEffect(() => () => { rec.current?.stream.getTracks().forEach((t) => t.stop()); }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const parts: Blob[] = [];
      r.ondataavailable = (e) => parts.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl(URL.createObjectURL(new Blob(parts, { type: r.mimeType })));
        setState("off");
      };
      rec.current = r;
      r.start();
      setState("on");
      setTimeout(() => r.state === "recording" && r.stop(), 180_000);
    } catch {
      setState("fail");
    }
  };
  return (
    <div className="rounded-2xl bg-white/80 p-3 text-center">
      {state === "on" ? (
        <button type="button" onClick={() => rec.current?.stop()} className="rounded-full bg-red-600 px-5 py-3 font-bold text-white">⏹ {PLAYER.recording}</button>
      ) : (
        <button type="button" onClick={start} className="rounded-full bg-white px-5 py-3 font-bold text-ink-800 ring-2 ring-ink-200">🎙️ {PLAYER.record}</button>
      )}
      {/* The child's own reading: there are no captions to give. */}
      {url && <audio controls src={url} aria-label={PLAYER.play} className="mx-auto mt-3 w-full max-w-sm" />}
      <p className="mt-2 text-xs text-ink-500">{state === "fail" ? PLAYER.recordFail : PLAYER.recordNote}</p>
    </div>
  );
}
