"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { langOf, slideMinutes, slidesFrom, type Slide } from "@/content/slides";
import { LESSON_TEXT as T } from "@/content/videos";
import { useVoice } from "@/components/steps/voice";
import { Markdown } from "@/components/ui";

/** Opens any lesson as slides that appear and are read aloud, like a short video. */
export function WatchLesson({ title, summary, sections }: { title: string; summary: string; sections: { title: string; body: string }[] }) {
  const [open, setOpen] = useState(false);
  const slides = useMemo(() => slidesFrom(title, summary, sections), [title, summary, sections]);
  if (!sections.length) return null;
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex w-full items-center gap-4 rounded-2xl bg-gradient-to-r from-brand-900 to-brand-700 p-4 text-left text-white shadow-sm hover:opacity-95">
        <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white pl-1 text-xl text-brand-900">▶</span>
        <span><span className="block font-bold">{T.watch}</span><span className="text-sm text-white/85">{T.blurb} {T.minutes(slideMinutes(slides))}</span></span>
      </button>
      {open && <Player slides={slides} onClose={() => setOpen(false)} />}
    </>
  );
}

function Player({ slides, onClose }: { slides: Slide[]; onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const { speak, stop, has } = useVoice();
  const [at, setAt] = useState({ slide: 0, block: -1 }); // block -1: the title is being read
  const [playing, setPlaying] = useState(true);
  const [slow, setSlow] = useState(false);
  const slide = slides[at.slide];
  const end = at.slide === slides.length - 1 && at.block >= slide.blocks.length;

  useEffect(() => {
    const d = box.current!;
    d.showModal();
    // Keep the screen on while it plays, where the device allows it.
    let lock: { release(): Promise<void> } | undefined;
    (navigator as unknown as { wakeLock?: { request(t: string): Promise<typeof lock> } }).wakeLock?.request("screen").then((l) => { lock = l; }).catch(() => {});
    return () => { void lock?.release().catch(() => {}); };
  }, []);

  const step = useCallback(() => setAt((a) => {
    const s = slides[a.slide];
    if (a.block + 1 < s.blocks.length) return { ...a, block: a.block + 1 };
    if (a.slide + 1 < slides.length) return { slide: a.slide + 1, block: -1 };
    return { ...a, block: s.blocks.length };
  }), [slides]);

  // Say the current title or block, then move on.
  useEffect(() => {
    if (!playing || !has || end) return;
    // The title of a slide that carries on is not read again.
    const again = at.block < 0 && at.slide > 0 && slides[at.slide - 1].title === slide.title;
    const text = at.block < 0 ? (again ? "" : slide.title) : slide.blocks[at.block].say;
    const lang = at.block < 0 ? langOf(`${slide.title} ${slide.blocks[0]?.md ?? ""}`) : slide.blocks[at.block].lang;
    let next: ReturnType<typeof setTimeout>;
    if (!text) next = setTimeout(step, 50);
    else if (!has[lang]) next = setTimeout(step, 1200 + text.split(" ").length * (slow ? 480 : 330));
    else speak([{ text, lang }], { slow, onPiece: (i) => { if (i === -1) next = setTimeout(step, 350); } });
    return () => { clearTimeout(next); stop(); };
  }, [at, playing, has, slow, end, slide, slides, speak, stop, step]);

  const move = (n: number) => setAt((a) => ({ slide: Math.max(0, Math.min(slides.length - 1, a.slide + n)), block: -1 }));
  const btn = "min-h-12 rounded-xl px-4 text-base font-bold";
  return (
    <dialog
      ref={box} aria-label={slides[0].title} onClose={() => { stop(); onClose(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#12332d] text-white"
    >
      <div className="mx-auto flex h-full max-w-4xl flex-col px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20" aria-hidden><div className="h-full bg-sun-400 transition-all" style={{ width: `${((at.slide + 1) / slides.length) * 100}%` }} /></div>
          <span className="text-sm tabular-nums text-white/80">{T.slide(at.slide + 1, slides.length)}</span>
          <button type="button" onClick={() => box.current?.close()} aria-label={T.close} className="h-11 w-11 rounded-full text-2xl hover:bg-white/10">×</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto py-6">
          <div className={at.slide === 0 ? "flex min-h-full flex-col justify-center text-center" : ""}>
            <h2 className={`font-bold leading-tight text-sun-200 ${at.slide === 0 ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{slide.title}</h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed sm:text-2xl sm:leading-relaxed [&_blockquote]:!border-sun-400 [&_blockquote]:!bg-white/10 [&_strong]:text-sun-200 [&_table]:w-full [&_table]:text-base [&_table]:sm:text-lg [&_td]:border [&_td]:border-white/25 [&_td]:p-2 [&_th]:border [&_th]:border-white/25 [&_th]:bg-white/10 [&_th]:p-2 [&_th]:text-left">
              {slide.blocks.map((b, i) => (
                <div key={`${at.slide}-${i}`} aria-hidden={i > at.block} className={`transition-all duration-500 motion-reduce:transition-none ${i > at.block ? "translate-y-3 opacity-0" : i === at.block ? "opacity-100" : "opacity-75"}`}><Markdown>{b.md}</Markdown></div>
              ))}
            </div>
            {end && <p className="mt-8 text-2xl font-bold text-sun-200">{T.end} 🌟</p>}
          </div>
        </div>
        {has && !has.en && !has.fr && <p className="pb-2 text-center text-xs text-white/75">{T.noVoice}</p>}
        <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
          <button type="button" onClick={() => move(-1)} disabled={at.slide === 0} className={`${btn} bg-white/10 disabled:opacity-40`}>{T.back}</button>
          {end ? <button type="button" onClick={() => { setAt({ slide: 0, block: -1 }); setPlaying(true); }} className={`${btn} bg-sun-400 text-ink-900`}>↺ {T.again}</button>
            : <button type="button" onClick={() => setPlaying(!playing)} className={`${btn} min-w-32 bg-sun-400 text-ink-900`}>{playing ? `❚❚ ${T.pause}` : `▶ ${T.play}`}</button>}
          <button type="button" onClick={() => move(1)} disabled={at.slide === slides.length - 1} className={`${btn} bg-white/10 disabled:opacity-40`}>{T.next}</button>
          <label className="flex items-center gap-2 px-2 text-sm"><input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} className="h-5 w-5 accent-sun-400" />{T.slower}</label>
        </div>
      </div>
    </dialog>
  );
}
