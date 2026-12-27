"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { clockText, VIDEO_TEXT as T, WATCHED_AT, type VideoSource } from "@/content/videos";

/**
 * One player for the three kinds of video. It remembers where the learner stopped. YouTube
 * and Vimeo load only after a tap, and report progress by message, so none of their code runs here.
 */
export function VideoPlayer({ id, source, src, title, start = 0, track = true, onDone }: {
  id: number; source: VideoSource; /** The outside video id; empty for our own files. */ src: string; title: string; start?: number; track?: boolean; onDone?: () => void;
}) {
  const [on, setOn] = useState(source === "file");
  const frame = useRef<HTMLIFrameElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const last = useRef({ at: 0, sent: 0, position: 0, percent: 0, done: false });
  const save = useCallback((position: number, length: number, now = false) => {
    if (!track || !length || !Number.isFinite(length)) return;
    const l = last.current;
    l.position = position;
    l.percent = Math.min(100, (position / length) * 100);
    const finished = l.percent >= WATCHED_AT && !l.done;
    if (!now && !finished && Date.now() - l.sent < 10_000) return;
    l.sent = Date.now();
    if (finished) l.done = true;
    // Finished videos start again from the beginning.
    const body = JSON.stringify({ position: l.percent > 97 ? 0 : position, percent: l.percent });
    void fetch(`/api/videos/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    if (finished) onDone?.();
  }, [id, track, onDone]);

  useEffect(() => {
    if (source === "file" || !on) return;
    const origin = source === "youtube" ? "https://www.youtube-nocookie.com" : "https://player.vimeo.com";
    let length = 0;
    const hear = (e: MessageEvent) => {
      if (e.origin !== origin || e.source !== frame.current?.contentWindow) return;
      try {
        const m = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (source === "youtube") {
          const info = m.info ?? {};
          if (info.duration) length = info.duration;
          if (typeof info.currentTime === "number") save(info.currentTime, length);
        } else if (m.event === "ready") {
          for (const value of ["timeupdate", "finish"]) frame.current?.contentWindow?.postMessage(JSON.stringify({ method: "addEventListener", value }), origin);
        } else if (m.event === "timeupdate" || m.event === "finish") {
          const d = m.data ?? {};
          if (d.duration) length = d.duration;
          save(m.event === "finish" ? length : d.seconds, length);
        }
      } catch { /* not for us */ }
    };
    window.addEventListener("message", hear);
    // YouTube starts to report once someone says it is listening.
    const hi = setInterval(() => source === "youtube" && frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id }), origin), 1000);
    return () => {
      window.removeEventListener("message", hear);
      clearInterval(hi);
    };
  }, [on, source, id, save]);

  const box = "aspect-video w-full overflow-hidden rounded-2xl bg-ink-900";
  if (source === "file")
    return (
      <video
        ref={video} className={box} controls playsInline preload="metadata" src={`/api/videos/${id}`} aria-label={title}
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          // A recording made in a browser does not say how long it is until its end is read once.
          if (v.duration === Infinity) {
            const back = () => { v.removeEventListener("timeupdate", back); v.currentTime = start; };
            v.addEventListener("timeupdate", back);
            v.currentTime = 1e7;
          } else if (start > 3) v.currentTime = start;
        }}
        onTimeUpdate={(e) => !e.currentTarget.paused && save(e.currentTarget.currentTime, e.currentTarget.duration)}
        onPause={(e) => save(e.currentTarget.currentTime, e.currentTarget.duration, true)}
        onEnded={(e) => save(e.currentTarget.duration, e.currentTarget.duration, true)}
      />
    );
  if (!on)
    return (
      <button type="button" onClick={() => setOn(true)} className={`${box} flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-900 to-ink-900 p-6 text-center text-white`}>
        <span aria-hidden className="flex h-16 w-16 items-center justify-center rounded-full bg-white pl-1 text-2xl text-brand-900">▶</span>
        <span className="text-lg font-bold">{title}</span>
        <span className="text-sm font-semibold underline">{start > 5 ? T.carryOn(clockText(start)) : T.play}</span>
        <span className="text-xs text-white/75">{T.outside(source === "youtube" ? "YouTube" : "Vimeo")}</span>
      </button>
    );
  const [vid, code] = src.split("/");
  const at = Math.floor(start);
  const url = source === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${vid}?enablejsapi=1&autoplay=1&rel=0&playsinline=1${at > 5 ? `&start=${at}` : ""}&origin=${encodeURIComponent(window.location.origin)}`
    : `https://player.vimeo.com/video/${vid}?${code ? `h=${code}&` : ""}autoplay=1&dnt=1${at > 5 ? `#t=${at}s` : ""}`;
  return <iframe ref={frame} className={box} src={url} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />;
}
