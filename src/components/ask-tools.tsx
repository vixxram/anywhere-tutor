"use client";
import { useEffect, useRef, useState } from "react";
import { ASK_TOOLS, type PhotoHelp } from "@/content/ask-tools";
import { Markdown } from "./ui";
import { Icon } from "./icons";
import { useVoice } from "./steps/voice";

// ---------- Speech to text (the browser's own) ----------

type Rec = {
  lang: string; continuous: boolean; interimResults: boolean; start(): void; stop(): void; abort(): void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
};
export function speechRecogniser(): (new () => Rec) | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

const pill = "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold ring-1 transition";

/** Speak instead of typing: what is heard is added to the text, for the learner to check before asking. */
export function MicButton({ onText, lang = "en-GB" }: { onText: (t: string) => void; lang?: string }) {
  const [can, setCan] = useState(false);
  const [on, setOn] = useState(false);
  const [say, setSay] = useState<string | null>(null);
  const [french, setFrench] = useState(lang.startsWith("fr"));
  const rec = useRef<Rec | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setCan(Boolean(speechRecogniser())), 0);
    return () => { clearTimeout(t); rec.current?.abort(); };
  }, []);
  if (!can) return null;
  const toggle = () => {
    if (on) return rec.current?.stop();
    const R = speechRecogniser()!;
    const r = new R();
    let heard = false;
    r.lang = french ? "fr-FR" : lang.startsWith("fr") ? "en-GB" : lang;
    r.continuous = true;
    r.interimResults = false;
    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { heard = true; onText(e.results[i][0].transcript.trim()); }
    };
    r.onerror = (e) => setSay(e.error === "not-allowed" || e.error === "service-not-allowed" ? ASK_TOOLS.voiceBlocked : e.error === "aborted" ? null : ASK_TOOLS.voiceNothing);
    r.onend = () => { setOn(false); if (!heard) setSay((s) => s ?? ASK_TOOLS.voiceNothing); };
    rec.current = r;
    setSay(null);
    setOn(true);
    try { r.start(); } catch { setOn(false); }
  };
  return (
    <>
      <button type="button" onClick={toggle} aria-pressed={on} title={ASK_TOOLS.voiceNote} className={`${pill} ${on ? "animate-pulse bg-red-600 text-white ring-red-600" : "bg-white text-violet-800 ring-violet-200 hover:bg-violet-100"}`}>
        <span aria-hidden>🎤</span>{on ? ASK_TOOLS.voiceStop : ASK_TOOLS.voice}
      </button>
      {!on && <button type="button" onClick={() => setFrench(!french)} className="rounded-full px-2 py-2 text-xs font-semibold text-violet-700 underline" aria-label={french ? "Speak English instead" : "Speak French instead"}>{french ? "Français" : "English"}</button>}
      {say && <p role="status" className="w-full text-xs text-ink-600">{say}</p>}
    </>
  );
}

// ---------- Photo ----------

async function shrink(file: File): Promise<File> {
  // A phone photo is 3 to 12 MB. Make it small here, so it also works on a slow connection.
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", 0.85));
    return blob ? new File([blob], "photo.jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

/** The photo is put in the form as "photo". `value` is the preview address, held by the form. */
export function PhotoButton({ value, onChange }: { value: string | null; onChange: (url: string | null) => void }) {
  const pick = useRef<HTMLInputElement>(null);
  const real = useRef<HTMLInputElement>(null);
  return (
    <>
      <input ref={real} type="file" name="photo" className="hidden" tabIndex={-1} aria-hidden="true" disabled={!value} />
      <input
        ref={pick} type="file" accept="image/*" className="hidden" aria-label={ASK_TOOLS.photo}
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          const small = await shrink(f);
          const dt = new DataTransfer();
          dt.items.add(small);
          real.current!.files = dt.files;
          onChange(URL.createObjectURL(small));
        }}
      />
      <button type="button" onClick={() => pick.current?.click()} className={`${pill} bg-white text-violet-800 ring-violet-200 hover:bg-violet-100`}>
        <Icon name="camera" className="h-4 w-4" />{ASK_TOOLS.photo}
      </button>
      {value && (
        <div className="order-last flex w-full items-center gap-3 rounded-xl bg-white p-2 ring-1 ring-violet-200">
          {/* eslint-disable-next-line @next/next/no-img-element -- a local preview of the learner's own photo */}
          <img src={value} alt="Your photo" className="h-20 w-20 rounded-lg object-cover" />
          <span className="flex-1 text-xs text-ink-600"><b className="block text-sm text-ink-900">{ASK_TOOLS.photoReady}</b>{ASK_TOOLS.photoPrivate}</span>
          <button type="button" onClick={() => onChange(null)} className="px-2 py-2 text-sm font-semibold text-red-700">{ASK_TOOLS.photoRemove}</button>
        </div>
      )}
    </>
  );
}

// ---------- Answers ----------

const plain = (md: string) => md.replace(/[*_#`>|]/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\s+/g, " ").trim();
const FRENCH = /\b(le|la|les|une|des|est|sont|dans|pour|avec|que|qui|vous|tu)\b/gi;

export function ListenButton({ text }: { text: string }) {
  const { speak, stop, speaking, has } = useVoice();
  const said = plain(text);
  const lang = (said.match(FRENCH)?.length ?? 0) > said.split(" ").length / 8 ? ("fr" as const) : ("en" as const);
  if (!has?.[lang]) return null;
  return (
    <button type="button" onClick={() => (speaking ? stop() : speak([{ text: said, lang }]))} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-violet-800 ring-1 ring-violet-200 hover:bg-violet-50">
      <span aria-hidden>{speaking ? "⏹" : "🔊"}</span>{speaking ? ASK_TOOLS.listenStop : ASK_TOOLS.listen}
    </button>
  );
}

/** Hints one at a time, then a similar question worked out. The learner's own question is left for them. */
export function PhotoHelpView({ help }: { help: PhotoHelp }) {
  const [shown, setShown] = useState(0);
  const [example, setExample] = useState(false);
  const next = "w-full rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white hover:bg-violet-700 sm:w-auto";
  return (
    <div className="space-y-3 text-sm">
      {help.read && <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs font-semibold text-ink-500">{ASK_TOOLS.read}</p><Markdown>{help.read}</Markdown></div>}
      <div><p className="text-xs font-semibold text-violet-700">{ASK_TOOLS.idea}</p><Markdown>{help.idea}</Markdown></div>
      <ListenButton text={help.idea} />
      <ol className="space-y-2" aria-live="polite">
        {help.hints.slice(0, shown).map((h, i) => (
          <li key={i} className="rounded-xl border-l-4 border-sun-400 bg-sun-50 p-3"><p className="text-xs font-semibold text-sun-700">{ASK_TOOLS.hint(i + 1, help.hints.length)}</p><Markdown>{h}</Markdown></li>
        ))}
      </ol>
      {shown < help.hints.length ? (
        <button type="button" onClick={() => setShown(shown + 1)} className={next}>💡 {shown === 0 ? ASK_TOOLS.firstHint : ASK_TOOLS.nextHint}</button>
      ) : help.example && !example ? (
        <button type="button" onClick={() => setExample(true)} className={next}>✏️ {ASK_TOOLS.showExample}</button>
      ) : null}
      {help.example && example && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <p className="text-xs font-semibold text-emerald-800">{ASK_TOOLS.example}</p>
          <div className="font-semibold"><Markdown>{help.example.question}</Markdown></div>
          <div className="mt-2"><Markdown>{help.example.steps}</Markdown></div>
          <p className="mt-3 font-semibold text-emerald-900">{ASK_TOOLS.yourTurn}</p>
        </div>
      )}
    </div>
  );
}
