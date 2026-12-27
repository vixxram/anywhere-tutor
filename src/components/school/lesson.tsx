"use client";
import { Patrick_Hand } from "next/font/google";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Icon } from "@/components/icons";
import { Picture } from "@/components/steps/picture";
import { useVoice } from "@/components/steps/voice";
import { pieces } from "@/content/steps/mark";
import { LESSON as T, QUIZ, SUBJECT_PAGE } from "@/content/school/text";
import type { BoardStep } from "@/content/school/types";
import { AskCard, bigButton, plainButton } from "./ask-card";
import { askSpoken, spoken } from "./say";
import { Saved } from "./saved";
import { useSave, type Place, type Result } from "./store";
import { Teacher } from "./teacher";

const chalk = Patrick_Hand({ weight: "400", subsets: ["latin"], preload: false });

function Chalk({ children }: { children: string }) {
  return (
    <div className="space-y-2 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-sun-300 [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-1.5 [&_code]:font-mono [&_code]:text-[0.8em] [&_em]:text-sky-200 [&_li]:ml-6 [&_ol]:list-decimal [&_pre]:overflow-x-auto [&_strong]:font-normal [&_strong]:text-sun-200 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-white/35 [&_td]:px-3 [&_td]:py-1.5 [&_th]:border [&_th]:border-white/35 [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-normal [&_th]:text-sun-200 [&_ul]:list-disc">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: (p) => <div className="overflow-x-auto"><table>{p.children}</table></div> }}>{children}</ReactMarkdown>
    </div>
  );
}

type Props = { place: Place; chapter: string; title: string; steps: BoardStep[]; signedIn: boolean; next: { href: string; title: string } | null };

/** A chapter taught on a chalkboard: the teacher writes and reads aloud, and asks as they go. */
export function Lesson({ place, chapter, title, steps, signedIn, next }: Props) {
  const base = `/school/${place.grade}/${place.subject}`;
  const [at, setAt] = useState(-1);
  /** How many blocks of the current board can be seen. */
  const [shown, setShown] = useState(0);
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [voiceOn, setVoiceOn] = useState(true);
  const { speak, stop, speaking, has } = useVoice();
  const where = useMemo(() => ({ grade: place.grade, subject: place.subject }), [place.grade, place.subject]);
  const saving = useSave(where, signedIn);
  const top = useRef<HTMLDivElement>(null);
  const step = steps[at];
  const lang = steps[0]?.kind === "talk" ? steps[0].lang : "en";
  const canSpeak = has?.[lang] ?? false;

  /** Read a board aloud; each block appears as the teacher reaches it. */
  function teach(s: BoardStep, voice: boolean) {
    if (s.kind === "ask") {
      stop();
      return;
    }
    if (!voice || !has?.[s.lang]) {
      setShown(s.lines.length);
      return;
    }
    const says = [s.title, ...s.lines].map((l) => spoken(l, s.lang) || "…");
    const lineOf = says.flatMap((t, i) => pieces(t).map(() => i));
    setShown(0);
    speak(says.map((text) => ({ text, lang: s.lang })), { onPiece: (i) => setShown((n) => Math.max(n, i < 0 ? s.lines.length : lineOf[i] ?? 0)) });
  }
  function go(to: number) {
    setAt(to);
    setShown(0);
    top.current?.scrollIntoView({ block: "start" });
    if (steps[to]) teach(steps[to], voiceOn);
    else {
      stop();
      const results: Result[] = steps.flatMap((s, i) => (s.kind === "ask" ? [{ ask: s.ask, picked: picks[i] ?? null }] : []));
      void saving.save({ kind: "lesson", chapter, title, results });
    }
  }
  function toggle() {
    const on = !voiceOn;
    setVoiceOn(on);
    if (!on) {
      stop();
      if (step?.kind === "talk") setShown(step.lines.length);
    } else if (step) teach(step, true);
  }

  const asks = steps.flatMap((s, i) => (s.kind === "ask" ? [{ s, i }] : []));
  const right = asks.filter(({ s, i }) => picks[i] === s.ask.right).length;
  const voiceButton = canSpeak && (
    <button type="button" onClick={toggle} aria-pressed={voiceOn} className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-ink-700 ring-1 ring-ink-200 hover:bg-ink-50">
      <Icon name="volume" className={`h-4 w-4 ${voiceOn ? "" : "opacity-40"}`} /> {voiceOn ? T.voiceOn : T.voiceOff}
    </button>
  );
  const board = "relative rounded-lg border-[10px] border-amber-900/90 bg-[#20473b] text-[#f4f7ee] shadow-xl shadow-ink-900/15 [background-image:radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.07),transparent_60%)] sm:border-[14px]";

  return (
    <div ref={top} className="mx-auto max-w-4xl scroll-mt-20">
      {at >= 0 && step && (
        <div className="mb-3 flex items-center gap-4">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-label={T.steps(at + 1, steps.length)} aria-valuenow={at + 1} aria-valuemin={1} aria-valuemax={steps.length}>
            <div className="h-full rounded-full bg-brand-600 transition-[width]" style={{ width: `${((at + 1) / steps.length) * 100}%` }} />
          </div>
          {voiceButton}
        </div>
      )}

      {at < 0 && (
        <div className={`${board} grid items-end gap-4 px-5 pt-8 sm:grid-cols-[1fr_auto] sm:px-10`}>
          <div className={`pb-8 ${chalk.className}`}>
            <p className="text-4xl leading-tight sm:text-5xl">{title}</p>
            <button type="button" onClick={() => go(0)} className="mt-7 inline-flex min-h-14 touch-manipulation items-center gap-3 rounded-xl bg-sun-400 px-7 font-sans text-lg font-bold text-ink-950 hover:bg-sun-300"><Icon name="play" className="h-5 w-5" /> {T.start}</button>
            <p className="mt-4 min-h-6 font-sans text-sm text-emerald-100">{has === null ? "" : canSpeak ? T.withVoice : T.noVoice}</p>
          </div>
          <Teacher speaking={false} className="mx-auto h-44 sm:h-64" />
        </div>
      )}

      {step?.kind === "talk" && (
        <div key={at}>
          <div className={board}>
            <div className={`min-h-72 px-5 pb-6 pt-5 text-xl leading-relaxed sm:px-9 sm:text-2xl sm:leading-relaxed ${chalk.className}`} lang={step.lang}>
              <h2 className="mb-4 border-b-2 border-dashed border-white/40 pb-2 text-3xl sm:text-4xl">{step.title}</h2>
              <div className="space-y-4">
                {step.lines.slice(0, shown).map((l, i) => <div key={i} className="chalk-in"><Chalk>{l}</Chalk></div>)}
                {step.pic && shown > 0 && <div className="chalk-in mx-auto w-fit rounded-xl bg-white p-4 font-sans text-ink-900"><Picture pic={step.pic} small /></div>}
              </div>
            </div>
          </div>
          <div className="flex items-end gap-4">
            <Teacher speaking={speaking} className="-mt-4 h-28 shrink-0 sm:h-36" />
            <div className="flex flex-1 flex-wrap justify-end gap-3 py-4">
              {canSpeak && voiceOn && !speaking && <button type="button" onClick={() => teach(step, true)} className={plainButton}><Icon name="volume" className="h-4 w-4" /> {T.again}</button>}
              {/* A first press writes out what is still to come; the next one moves on. */}
              <button type="button" onClick={() => (shown < step.lines.length ? setShown(step.lines.length) : go(at + 1))} className={`${bigButton} sm:!w-auto sm:min-w-48`}>{T.next} <Icon name="arrow" className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      )}

      {step?.kind === "ask" && (
        <div className="mx-auto max-w-2xl">
          <AskCard key={at} ask={step.ask} picked={picks[at] ?? null} onPick={(o) => { stop(); setPicks((p) => ({ ...p, [at]: o })); }} count={T.yourTurn} n={at}
            hear={has?.[step.ask.lang] ? () => speak(askSpoken(step.ask)) : undefined}
            footer={<button type="button" onClick={() => go(at + 1)} className={bigButton}>{T.next} <Icon name="arrow" className="h-4 w-4" /></button>} />
        </div>
      )}

      {at >= steps.length && (
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-ink-100 sm:p-10">
          <p className="text-5xl" aria-hidden="true">🎉</p>
          <h2 className="mt-3 text-3xl font-bold">{T.done}</h2>
          <p className="mt-2 text-lg text-ink-600">{T.doneText(right, asks.length)}</p>
          <Saved s={saving} />
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Link href={`${base}/practice?chapter=${chapter}`} className={bigButton}>{T.practise}</Link>
            {next ? <Link href={next.href} className={plainButton}>{T.nextChapter}</Link> : <Link href={base} className={plainButton}>{QUIZ.back}</Link>}
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-6 text-sm font-semibold text-brand-800">
            <button type="button" onClick={() => { setPicks({}); go(0); }} className="min-h-11 hover:underline">{T.replay}</button>
            <Link href={base} className="flex min-h-11 items-center hover:underline">{SUBJECT_PAGE.chapters}</Link>
          </div>
        </div>
      )}
    </div>
  );
}
