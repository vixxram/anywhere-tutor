"use client";
import { useEffect, useRef, useState } from "react";
import { clockText, MAX_RECORD_MINUTES, VIDEO_TEXT as T } from "@/content/videos";
import { Button } from "@/components/ui";

/** The kind of file this browser can record. */
export function recordType(sound = false): string | undefined {
  if (typeof MediaRecorder === "undefined") return undefined;
  const want = sound ? ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"] : ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"];
  return want.find((t) => MediaRecorder.isTypeSupported(t));
}

/** Record the screen or the camera with the tutor's voice. Nothing is sent until it is saved. */
export function VideoRecorder({ onReady }: { onReady: (file: Blob | null, seconds: number) => void }) {
  const [state, setState] = useState<"idle" | "on" | "done">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sec, setSec] = useState(0);
  const [screenOk, setScreenOk] = useState(false);
  const rec = useRef<MediaRecorder | null>(null);
  const streams = useRef<MediaStream[]>([]);
  const live = useRef<HTMLVideoElement>(null);
  const began = useRef(0);
  const free = () => { streams.current.forEach((s) => s.getTracks().forEach((t) => t.stop())); streams.current = []; };
  useEffect(() => {
    const t = setTimeout(() => setScreenOk(Boolean(navigator.mediaDevices?.getDisplayMedia)), 0);
    return () => { clearTimeout(t); free(); };
  }, []);
  useEffect(() => {
    if (state !== "on") return;
    const t = setInterval(() => {
      const s = (Date.now() - began.current) / 1000;
      setSec(s);
      if (s > MAX_RECORD_MINUTES * 60) rec.current?.stop();
    }, 500);
    return () => clearInterval(t);
  }, [state]);

  const start = async (kind: "screen" | "camera") => {
    setError(null);
    const type = recordType();
    if (!type) return setError(T.recordNo);
    try {
      const picture = kind === "screen"
        ? await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: 15 }, audio: false })
        : await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: { echoCancellation: true, noiseSuppression: true } });
      streams.current.push(picture);
      const sound = kind === "screen" ? await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }) : picture;
      if (sound !== picture) streams.current.push(sound);
      const all = new MediaStream([...picture.getVideoTracks(), ...sound.getAudioTracks()]);
      // About 8 MB a minute for the camera and less for a screen.
      const r = new MediaRecorder(all, { mimeType: type, videoBitsPerSecond: 1_000_000, audioBitsPerSecond: 64_000 });
      const bits: Blob[] = [];
      r.ondataavailable = (e) => e.data.size && bits.push(e.data);
      r.onstop = () => {
        free();
        const file = new Blob(bits, { type: type.split(";")[0] });
        setUrl(URL.createObjectURL(file));
        setState("done");
        onReady(file, Math.round((Date.now() - began.current) / 1000));
      };
      // "Stop sharing" in the browser's own bar ends the recording too.
      picture.getVideoTracks()[0].onended = () => r.state === "recording" && r.stop();
      rec.current = r;
      began.current = Date.now();
      setSec(0);
      r.start(1000);
      setState("on");
      setTimeout(() => { if (live.current) live.current.srcObject = picture; }, 0);
    } catch {
      free();
      setError(T.recordBlocked);
    }
  };
  return (
    <div className="space-y-3">
      <p className="text-sm text-ink-600">{T.recordHelp}</p>
      {state === "idle" && (
        <div className="flex flex-wrap gap-2">
          {screenOk && <Button type="button" onClick={() => start("screen")}>🖥️ {T.recordScreen}</Button>}
          <Button type="button" variant={screenOk ? "secondary" : "primary"} onClick={() => start("camera")}>🎥 {T.recordCamera}</Button>
        </div>
      )}
      {state === "on" && (
        <div className="space-y-3">
          <video ref={live} muted autoPlay playsInline className="aspect-video w-full max-w-xl rounded-xl bg-ink-900" />
          <div className="flex items-center gap-3"><span role="timer" className="font-semibold text-red-700">● {T.recordOn} {clockText(sec)}</span><Button type="button" onClick={() => rec.current?.stop()}>{T.recordStop}</Button></div>
        </div>
      )}
      {state === "done" && url && (
        <div className="space-y-2">
          <video src={url} controls playsInline className="aspect-video w-full max-w-xl rounded-xl bg-ink-900" />
          <button type="button" className="text-sm font-semibold text-brand-700 underline" onClick={() => { URL.revokeObjectURL(url); setUrl(null); setState("idle"); onReady(null, 0); }}>{T.recordAgain}</button>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-xs text-ink-500">{T.recordLong}</p>
    </div>
  );
}
