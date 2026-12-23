"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { pieces } from "@/content/steps/mark";
import type { Lang } from "@/content/steps/types";

// Reading aloud with the voices built into the device, and small sounds made on the spot.
// Nothing is downloaded and nothing leaves the device.

const norm = (s: string) => s.toLowerCase().replace("_", "-");
const WANT: Record<Lang, string[]> = { en: ["en-gb", "en-au", "en-in", "en-za", "en-us", "en"], fr: ["fr-fr", "fr-be", "fr-ch", "fr-ca", "fr"] };

function pickVoice(lang: Lang): SpeechSynthesisVoice | null {
  const all = window.speechSynthesis.getVoices().filter((v) => norm(v.lang).split("-")[0] === lang);
  const rank = (v: SpeechSynthesisVoice) => {
    const at = WANT[lang].findIndex((w) => norm(v.lang).startsWith(w));
    // Novelty voices on Apple devices are funny, not clear; natural ones are best.
    const odd = /albert|bad news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name);
    const good = /natural|premium|enhanced|google|siri/i.test(v.name);
    return at * 2 + (odd ? 50 : 0) - (good ? 3 : 0);
  };
  return all.sort((a, b) => rank(a) - rank(b))[0] ?? null;
}

export type Say = { text: string; lang: Lang };

export function useVoice() {
  const [speaking, setSpeaking] = useState(false);
  /** null while we do not know yet. */
  const [has, setHas] = useState<Record<Lang, boolean> | null>(null);
  const run = useRef(0);
  const keep = useRef<SpeechSynthesisUtterance | null>(null); // Some browsers drop an utterance nobody holds.

  useEffect(() => {
    const synth = window.speechSynthesis;
    const look = () => {
      if (!synth) return setHas({ en: false, fr: false });
      if (synth.getVoices().length) setHas({ en: Boolean(pickVoice("en")), fr: Boolean(pickVoice("fr")) });
    };
    const first = setTimeout(look, 0);
    // A device that lists no voice at all after a while has none.
    const late = setTimeout(() => {
      if (!synth?.getVoices().length) setHas({ en: false, fr: false });
    }, 3000);
    synth?.addEventListener?.("voiceschanged", look);
    return () => {
      clearTimeout(first);
      clearTimeout(late);
      synth?.removeEventListener?.("voiceschanged", look);
      synth?.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    run.current++;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
  }, []);

  /** Read texts one after the other. onPiece says which piece (sentence) is being read. */
  const speak = useCallback((says: Say[], o: { slow?: boolean; onPiece?: (i: number) => void } = {}) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const me = ++run.current;
    synth.cancel();
    const queue = says.flatMap((s) => pieces(s.text).map((text) => ({ text, lang: s.lang })));
    let i = 0;
    const next = () => {
      if (me !== run.current) return;
      const q = queue[i];
      if (!q) {
        o.onPiece?.(-1);
        return setSpeaking(false);
      }
      o.onPiece?.(i);
      const u = new SpeechSynthesisUtterance(q.text);
      const v = pickVoice(q.lang);
      if (v) u.voice = v;
      u.lang = v?.lang ?? (q.lang === "fr" ? "fr-FR" : "en-GB");
      u.rate = o.slow ? 0.55 : 0.88;
      let ended = false;
      const done = () => {
        if (ended) return;
        ended = true;
        i++;
        next();
      };
      u.onend = done;
      u.onerror = done;
      keep.current = u;
      synth.speak(u);
    };
    setSpeaking(true);
    next();
  }, []);

  return { speak, stop, speaking, has };
}

// ---------- Small sounds ----------

let audio: AudioContext | null = null;
function tone(notes: number[], step: number, type: OscillatorType, volume: number) {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") void audio.resume();
    const t0 = audio.currentTime;
    notes.forEach((f, i) => {
      const osc = audio!.createOscillator();
      const gain = audio!.createGain();
      osc.type = type;
      osc.frequency.value = f;
      const t = t0 + i * step;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + step * 1.8);
      osc.connect(gain).connect(audio!.destination);
      osc.start(t);
      osc.stop(t + step * 2);
    });
  } catch {
    // No sound on this device: the screen says the same thing.
  }
}
export const chime = {
  right: () => tone([660, 880], 0.1, "sine", 0.12),
  wrong: () => tone([330, 294], 0.14, "sine", 0.08),
  win: () => tone([523, 659, 784, 1047], 0.13, "triangle", 0.14),
};
