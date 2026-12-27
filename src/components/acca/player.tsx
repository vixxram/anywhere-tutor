"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { episodeHeard } from "@/app/acca-actions";
import { Icon } from "@/components/icons";
import { ACCA, LISTEN } from "@/content/acca/text";
import type { Episode } from "@/content/acca/types";

// The podcast player. It lives in the ACCA layout, so the sound goes on while the learner reads
// notes or practises, and the lock screen shows the episode with its controls.

type Player = { current: Episode | null; playing: boolean; play: (list: Episode[], id: string) => void; toggle: () => void };
const Ctx = createContext<Player | null>(null);
const RATES = [1, 1.25, 1.5, 0.8];
const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function PlayerProvider({ children, save = true }: { children: React.ReactNode; /** False on public pages: nothing is recorded. */ save?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [list, setList] = useState<Episode[]>([]);
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [pos, setPos] = useState(0);
  const [length, setLength] = useState(0);
  const current = list[at] ?? null;

  const load = useCallback((episodes: Episode[], i: number) => {
    const el = audio.current, e = episodes[i];
    if (!el || !e) return;
    setList(episodes);
    setAt(i);
    setPos(0);
    setLength(e.seconds);
    // Set the source here, inside the tap, so phones allow the sound to start.
    el.src = e.src;
    void el.play().catch(() => setPlaying(false));
  }, []);
  const toggle = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => setPlaying(false));
    else el.pause();
  }, []);
  const play = useCallback((episodes: Episode[], id: string) => {
    if (current?.id === id) toggle();
    else load(episodes, episodes.findIndex((e) => e.id === id));
  }, [current?.id, load, toggle]);
  const seek = useCallback((d: number) => {
    const el = audio.current;
    if (el) el.currentTime = Math.max(0, Math.min(el.duration || 0, el.currentTime + d));
  }, []);
  const close = () => {
    audio.current?.pause();
    setAt(-1);
  };

  useEffect(() => {
    if (audio.current) audio.current.playbackRate = rate;
  }, [rate, at]);

  useEffect(() => {
    if (!current || !("mediaSession" in navigator)) return;
    const m = navigator.mediaSession;
    m.metadata = new MediaMetadata({ title: current.title, artist: "NuLekol", album: `${ACCA.nav} ${current.code}`, artwork: [{ src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }] });
    const set = (a: MediaSessionAction, f: (() => void) | null) => {
      try {
        m.setActionHandler(a, f);
      } catch {
        // This browser does not have that button.
      }
    };
    set("play", toggle);
    set("pause", toggle);
    set("seekbackward", () => seek(-15));
    set("seekforward", () => seek(15));
    set("previoustrack", at > 0 ? () => load(list, at - 1) : null);
    set("nexttrack", at + 1 < list.length ? () => load(list, at + 1) : null);
  }, [current, at, list, load, seek, toggle]);

  const value = useMemo(() => ({ current, playing, play, toggle }), [current, playing, play, toggle]);
  const round = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold hover:bg-white/10 disabled:opacity-30";
  return (
    <Ctx.Provider value={value}>
      {children}
      {/* The full script is on the lesson page. */}
      <audio ref={audio} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setPos(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => { setLength(e.currentTarget.duration); e.currentTarget.playbackRate = rate; }}
        onEnded={() => {
          if (current && save) void episodeHeard(current.id).catch(() => {});
          if (at + 1 < list.length) load(list, at + 1);
        }} />
      {current && (
        <>
          <div className="h-32" aria-hidden="true" />
          <section aria-label={LISTEN.title} className="fixed inset-x-0 bottom-0 z-40 bg-ink-950 pb-[env(safe-area-inset-bottom)] text-white shadow-2xl print:hidden lg:left-(--player-left,0px)">
            <div className="mx-auto max-w-3xl px-4 pb-2 pt-3">
              <div className="flex items-center gap-3">
                <p className="min-w-0 flex-1 truncate text-sm"><span className="font-bold text-sun-300">{current.code}</span> {current.title}</p>
                <button type="button" onClick={close} aria-label={LISTEN.close} className="flex h-9 w-9 items-center justify-center rounded-full text-ink-300 hover:bg-white/10">✕</button>
              </div>
              <div className="flex items-center gap-2 text-xs tabular-nums text-ink-300">
                <span>{time(pos)}</span>
                <input type="range" min={0} max={Math.max(1, Math.floor(length))} value={Math.floor(pos)} aria-label={LISTEN.title} onChange={(e) => { if (audio.current) audio.current.currentTime = Number(e.target.value); }} className="h-6 flex-1 accent-sun-400" />
                <span>{time(length)}</span>
              </div>
              <div className="flex items-center justify-center gap-1 sm:gap-3">
                <button type="button" onClick={() => setRate(RATES[(RATES.indexOf(rate) + 1) % RATES.length])} aria-label={`${LISTEN.speed} ${rate}`} className={`${round} w-14`}>{rate}×</button>
                <button type="button" onClick={() => load(list, at - 1)} disabled={at <= 0} aria-label={LISTEN.previous} className={round}><Icon name="play" className="h-4 w-4 rotate-180" /></button>
                <button type="button" onClick={() => seek(-15)} aria-label={LISTEN.back} className={round}>−15</button>
                <button type="button" onClick={toggle} aria-label={playing ? ACCA.pause : ACCA.play} className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-sun-400 text-ink-950 hover:bg-sun-300"><PlayGlyph playing={playing} /></button>
                <button type="button" onClick={() => seek(15)} aria-label={LISTEN.forward} className={round}>+15</button>
                <button type="button" onClick={() => load(list, at + 1)} disabled={at + 1 >= list.length} aria-label={LISTEN.next} className={round}><Icon name="play" className="h-4 w-4" /></button>
                <a href={current.src} download={`NuLekol ${current.code} ${current.title}.mp3`} aria-label={LISTEN.download} className={`${round} w-14`}><Icon name="download" className="h-5 w-5" /></a>
              </div>
            </div>
          </section>
        </>
      )}
    </Ctx.Provider>
  );
}

function PlayGlyph({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
    </svg>
  );
}

function usePlayer() {
  const p = useContext(Ctx);
  if (!p) throw new Error("PlayerProvider is missing");
  return p;
}

/** One big button for one episode, e.g. on a lesson page. */
export function PlayButton({ list, id, label }: { list: Episode[]; id: string; label: string }) {
  const p = usePlayer();
  const on = p.current?.id === id && p.playing;
  return (
    <button type="button" onClick={() => p.play(list, id)} className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-ink-950 px-5 py-3 font-semibold text-white hover:bg-ink-800">
      <PlayGlyph playing={on} /> {on ? ACCA.pause : label}
    </button>
  );
}

/** A list of episodes to play or download. */
export function EpisodeList({ episodes }: { episodes: Episode[] }) {
  const p = usePlayer();
  return (
    <ul className="divide-y divide-ink-100">
      {episodes.map((e) => {
        const on = p.current?.id === e.id;
        return (
          <li key={e.id} className="flex items-center gap-1 py-1">
            <button type="button" onClick={() => p.play(episodes, e.id)} className="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-lg px-2 text-left hover:bg-ink-50">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${on ? "bg-sun-400 text-ink-950" : "bg-blue-100 text-blue-800"}`}><PlayGlyph playing={on && p.playing} /></span>
              <span className="min-w-0">
                <span className="block font-medium leading-snug">{e.title}</span>
                <span className="text-sm text-ink-500">{LISTEN.minutes(e.seconds)}{e.heard ? ` · ${LISTEN.heard}` : ""}</span>
              </span>
            </button>
            <a href={e.src} download={`NuLekol ${e.code} ${e.title}.mp3`} aria-label={`${LISTEN.download}: ${e.title}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-50"><Icon name="download" className="h-5 w-5" /></a>
          </li>
        );
      })}
    </ul>
  );
}
