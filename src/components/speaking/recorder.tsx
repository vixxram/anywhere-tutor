"use client";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sendSpeaking } from "@/app/speaking-actions";
import { speechRecogniser } from "@/components/ask-tools";
import { Button } from "@/components/ui";
import { sendFile } from "@/components/upload";
import { recordType } from "@/components/videos/recorder";
import { SPEAK_TEXT as T } from "@/content/speaking";
import { clockText } from "@/content/videos";
import { SpeechStats } from "./stats";

type Task = { id: number; language: string; prep_seconds: number; speak_seconds: number };

/** Prepare, record, listen, send. */
export function SpeakRecorder({ task }: { task: Task }) {
  const router = useRouter();
  const [step, setStep] = useState<"idle" | "prep" | "on" | "done" | "sending" | "sent">("idle");
  const [left, setLeft] = useState(task.prep_seconds);
  const [sec, setSec] = useState(0);
  const [level, setLevel] = useState(0);
  const [text, setText] = useState("");
  const [url, setUrl] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [canWrite, setCanWrite] = useState(false);
  const [write, setWrite] = useState(false);
  const file = useRef<Blob | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const mic = useRef<MediaStream | null>(null);
  const listen = useRef<{ stop: () => void } | null>(null);
  const began = useRef(0);

  useEffect(() => {
    const t = setTimeout(() => {
      // On Android the speech service takes the microphone away from the recorder.
      setCanWrite(Boolean(speechRecogniser()) && !/android/i.test(navigator.userAgent));
      setWrite(localStorage.getItem("speak-write") === "1");
    }, 0);
    return () => { clearTimeout(t); if (rec.current?.state === "recording") { rec.current.onstop = null; rec.current.stop(); } listen.current?.stop(); mic.current?.getTracks().forEach((x) => x.stop()); };
  }, []);

  const start = async () => {
    setNote(null);
    const type = recordType(true);
    if (!type) return setNote(T.noRecord);
    let s: MediaStream;
    try { s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); } catch { setStep("idle"); return setNote(T.blocked); }
    mic.current = s;
    const said: string[] = [];
    if (canWrite && write) listen.current = follow(task.language, (t) => { said.push(t); setText(said.join(" ")); });
    const r = new MediaRecorder(s, { mimeType: type, audioBitsPerSecond: 48_000 });
    const bits: Blob[] = [];
    r.ondataavailable = (e) => e.data.size && bits.push(e.data);
    r.onstop = () => {
      s.getTracks().forEach((t) => t.stop());
      listen.current?.stop();
      const f = new Blob(bits, { type: type.split(";")[0] });
      file.current = f;
      setSec(Math.min(task.speak_seconds, (Date.now() - began.current) / 1000));
      setUrl(URL.createObjectURL(f));
      setStep("done");
    };
    rec.current = r;
    began.current = Date.now();
    setText(""); setSec(0);
    r.start(1000);
    setStep("on");
  };
  const go = useRef(start);
  useEffect(() => { go.current = start; });

  useEffect(() => {
    if (step !== "prep") return;
    const end = Date.now() + task.prep_seconds * 1000;
    const t = setInterval(() => {
      const n = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, n));
      if (n <= 0) { clearInterval(t); void go.current(); }
    }, 250);
    return () => clearInterval(t);
  }, [step, task.prep_seconds]);
  useEffect(() => {
    if (step !== "on" || !mic.current) return;
    const ctx = new AudioContext(), look = ctx.createAnalyser(), data = new Uint8Array(256);
    ctx.createMediaStreamSource(mic.current).connect(look);
    const t = setInterval(() => {
      const s = (Date.now() - began.current) / 1000;
      setSec(s);
      look.getByteTimeDomainData(data);
      setLevel(Math.min(1, Math.max(...data.map((x) => Math.abs(x - 128))) / 60));
      if (s >= task.speak_seconds) rec.current?.stop();
    }, 150);
    return () => { clearInterval(t); void ctx.close(); };
  }, [step, task.speak_seconds]);

  const send = async () => {
    if (!file.current) return;
    if (sec < 5) return setNote(T.tooShort);
    setStep("sending"); setNote(null);
    try {
      const id = await sendFile(file.current, "speech", (n) => setNote(T.sending(n)));
      const fd = new FormData();
      fd.set("task_id", String(task.id)); fd.set("upload", id); fd.set("seconds", String(Math.round(sec))); fd.set("transcript", text);
      const r = await sendSpeaking(fd);
      if (r?.error) throw new Error(r.error);
      setNote(null); setStep("sent"); router.refresh();
    } catch (e) { setNote((e as Error).message); setStep("done"); }
  };
  const again = () => { if (url) URL.revokeObjectURL(url); setUrl(null); setText(""); setNote(null); setLeft(task.prep_seconds); setStep("idle"); };

  return (
    <div className="space-y-4 rounded-2xl border border-brand-200 bg-brand-50 p-5">
      {step === "idle" && (
        <>
          <div className="flex flex-wrap gap-2">
            {task.prep_seconds > 0 && <Button onClick={() => setStep("prep")} className="min-h-12">⏱️ {T.prepare} ({clockText(task.prep_seconds)})</Button>}
            <Button onClick={start} variant={task.prep_seconds > 0 ? "secondary" : "primary"} className="min-h-12">🎙️ {task.prep_seconds > 0 ? T.skipPrep : T.record}</Button>
          </div>
          {canWrite && <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={write} onChange={(e) => { setWrite(e.target.checked); localStorage.setItem("speak-write", e.target.checked ? "1" : "0"); }} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-700" /><span><span className="font-medium">{T.write}</span><br /><span className="text-ink-600">{T.writeHelp}</span></span></label>}
        </>
      )}
      {step === "prep" && <div className="text-center"><p className="text-sm text-ink-600">{T.prepTime}</p><p role="timer" className="my-2 text-5xl font-bold tabular-nums">{clockText(left)}</p><Button onClick={start} className="min-h-12">🎙️ {T.skipPrep}</Button></div>}
      {step === "on" && (
        <div className="text-center">
          <p className="font-semibold text-red-700">● {T.recording}</p>
          <p role="timer" className="my-1 text-5xl font-bold tabular-nums">{clockText(sec)}</p><p className="text-sm text-ink-600">{T.timeOf(clockText(task.speak_seconds))}</p>
          <div aria-hidden className="mx-auto my-4 h-3 max-w-xs overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-emerald-500 transition-[width]" style={{ width: `${Math.round(level * 100)}%` }} /></div>
          <Button onClick={() => rec.current?.stop()} className="min-h-12 px-8">■ {T.stop}</Button>
          {text && <p className="mt-3 text-left text-sm text-ink-600">{text}</p>}
        </div>
      )}
      {(step === "done" || step === "sending") && url && (
        <>
          <p className="text-sm">{T.listen}</p>
          <audio src={url} controls className="w-full" />
          <h3 className="text-sm font-semibold">{T.results}</h3>
          <SpeechStats text={text} seconds={sec} max={task.speak_seconds} language={task.language} />
          {text && <details className="text-sm"><summary className="cursor-pointer font-medium">{T.youSaid}</summary><p className="mt-1 text-ink-700">{text}</p></details>}
          <div className="flex flex-wrap gap-2"><Button onClick={send} disabled={step === "sending"} className="min-h-12">{T.send}</Button><Button variant="secondary" onClick={again} disabled={step === "sending"} className="min-h-12">{T.again}</Button></div>
        </>
      )}
      {step === "sent" && <><p role="status" className="font-semibold text-emerald-800">✓ {T.sent}</p><Button variant="secondary" onClick={again}>{T.again}</Button></>}
      {note && <p role={step === "sending" ? "status" : "alert"} className="text-sm font-medium">{note}</p>}
    </div>
  );
}

/** Writes down what is said, and starts again when the browser stops listening by itself. */
function follow(lang: string, onText: (t: string) => void) {
  const r = new (speechRecogniser()!)();
  let on = true, starts = 0;
  r.lang = lang; r.continuous = true; r.interimResults = false;
  r.onresult = (e) => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) onText(e.results[i][0].transcript.trim()); };
  r.onerror = (e) => { if (e.error !== "no-speech") on = false; };
  r.onend = () => { if (on && starts++ < 40) try { r.start(); } catch { /* it is already listening */ } };
  try { r.start(); } catch { on = false; }
  return { stop: () => { if (!on) return; on = false; r.stop(); } };
}
