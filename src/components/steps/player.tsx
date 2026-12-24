"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { submitSheet } from "@/app/steps-actions";
import { isPicture, isRight, speakable } from "@/content/steps/mark";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { KIND_TEXT, PLAYER } from "@/content/steps/text";
import type { Sheet } from "@/content/steps/engine";
import type { Question } from "@/content/steps/types";
import type { SheetResult } from "@/lib/steps";
import { nowMs } from "@/lib/time";
import { Recorder } from "./inputs";
import { ListenButton } from "./listen";
import { Passage } from "./passage";
import { Picture } from "./picture";
import { QuestionView, saysOf } from "./question";
import { chime, useVoice } from "./voice";

export type OpenSheet = { id: number; sheet: Sheet; round: number };
const AUTO_KEY = "nulekol-steps-read";
const CONFETTI = ["🎉", "⭐", "🎈", "✨", "🌟", "🎊", "⭐", "✨", "🎈", "🌟", "🎉", "✨", "⭐", "🎊"];

/** Keeps the finished sheet on screen until the child asks for the next one. */
export function StepsPlayer({ open, levelName }: { open: OpenSheet; levelName: string }) {
  const router = useRouter();
  const [current, setCurrent] = useState({ open, levelName });
  const waiting = useRef(false);
  const next = () => {
    if (open.id !== current.open.id) setCurrent({ open, levelName });
    else {
      waiting.current = true;
      router.refresh();
    }
  };
  useEffect(() => {
    if (waiting.current && open.id !== current.open.id) {
      waiting.current = false;
      setCurrent({ open, levelName });
    }
  }, [open, levelName, current.open.id]);
  return <Run key={current.open.id} {...current.open} levelName={current.levelName} onNext={next} />;
}

type Saved = { answers: string[]; seconds: number };
const load = (id: number): Saved | null => {
  try {
    return JSON.parse(localStorage.getItem(`nulekol-sheet-${id}`) ?? "null") as Saved | null;
  } catch {
    return null;
  }
};
const store = (id: number, s: Saved | null) => {
  try {
    if (s) localStorage.setItem(`nulekol-sheet-${id}`, JSON.stringify(s));
    else localStorage.removeItem(`nulekol-sheet-${id}`);
  } catch {
    // Private browsing: the sheet simply starts again if the page is closed.
  }
};

function Run({ id, sheet, round, levelName, onNext }: OpenSheet & { levelName: string; onNext: () => void }) {
  const voice = useVoice();
  const abacus = sheet.subject === "abacus";
  const maths = sheet.subject === "maths" || abacus;
  const placing = sheet.kind === "placement";
  const look = STEPS_LOOK[sheet.subject];
  const [phase, setPhase] = useState<"intro" | "ask" | "fixintro" | "fix" | "save" | "end">("intro");
  const [answers, setAnswers] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [queue, setQueue] = useState<number[]>([]);
  const [turn, setTurn] = useState(0); // A fresh question view for every try.
  const [auto, setAuto] = useState(abacus ? sheet.level < 2 : sheet.level < 5);
  const [saved, setSaved] = useState<Saved | null>(null);
  const [result, setResult] = useState<SheetResult | null>(null);
  const [error, setError] = useState("");
  const [streak, setStreak] = useState(0);
  const seconds = useRef(0);
  const since = useRef(0);
  const fixTries = useRef<Record<number, number>>({});
  const nextBtn = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      const s = load(id);
      if (s?.answers.length) setSaved(s);
      const a = localStorage.getItem(AUTO_KEY);
      if (a) setAuto(a === "1");
    }, 0);
    return () => clearTimeout(t);
  }, [id]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const index = phase === "fix" ? queue[0] : at;
  const q: Question | undefined = sheet.questions[index];

  /** Show a question and, if wanted, read it. */
  const present = (i: number) => {
    setGiven(null);
    setTurn((t) => t + 1);
    since.current = nowMs();
    const x = sheet.questions[i];
    if (x && (auto || x.hear)) voice.speak(auto ? saysOf(x, maths, sheet.lang) : saysOf(x, maths, sheet.lang).slice(-1));
    else voice.stop();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const begin = (from: Saved | null) => {
    setAnswers(from?.answers ?? []);
    seconds.current = from?.seconds ?? 0;
    const i = from?.answers.length ?? 0;
    if (i >= sheet.questions.length) return finishAsking(from!.answers);
    setAt(i);
    setPhase("ask");
    present(i);
  };

  const save = async (final: string[]) => {
    setPhase("save");
    setError("");
    voice.stop();
    try {
      const r = await submitSheet({ id, answers: final, seconds: seconds.current });
      if ("error" in r) return setError(r.error);
      store(id, null);
      setResult(r);
      setPhase("end");
      chime.win();
    } catch {
      setError(PLAYER.error);
    }
  };

  const finishAsking = (all: string[]) => {
    const wrong = sheet.questions.flatMap((x, i) => (isRight(x, all[i] ?? "") ? [] : [i]));
    if (placing || !wrong.length) return void save(all);
    voice.stop();
    setQueue(wrong);
    setPhase("fixintro");
  };

  const answer = (v: string) => {
    if (given !== null || !q) return;
    setGiven(v);
    const right = isRight(q, v);
    if (phase === "ask") {
      // Only thinking time counts, and a long pause counts as a short one.
      seconds.current += Math.min(180, (nowMs() - since.current) / 1000);
      const all = [...answers, v];
      setAnswers(all);
      setStreak(right ? streak + 1 : 0);
      store(id, { answers: all, seconds: seconds.current });
      if (placing) {
        timer.current = setTimeout(() => forward(all, v), 250);
        return;
      }
    }
    voice.stop();
    if (right) {
      chime.right();
      if (sheet.kind !== "learn") timer.current = setTimeout(() => forward(undefined, v), 1300);
    } else chime.wrong();
    setTimeout(() => nextBtn.current?.focus({ preventScroll: true }), 60);
  };

  const forward = (all = answers, v = given) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    if (phase === "ask") {
      const done = all.length ? all : answers;
      if (at + 1 < sheet.questions.length) {
        setAt(at + 1);
        present(at + 1);
      } else finishAsking(done.length === sheet.questions.length ? done : [...answers, v ?? ""]);
      return;
    }
    // Putting mistakes right: a wrong one goes to the back, three times at most.
    const [first, ...rest] = queue;
    const ok = isRight(sheet.questions[first], v ?? "");
    fixTries.current[first] = (fixTries.current[first] ?? 0) + 1;
    const left = ok || fixTries.current[first] >= 3 ? rest : [...rest, first];
    setQueue(left);
    if (left.length) present(left[0]);
    else void save(answers);
  };

  const toggleAuto = () => {
    setAuto(!auto);
    try { localStorage.setItem(AUTO_KEY, auto ? "0" : "1"); } catch { /* not kept */ }
  };

  const head = (
    <header className="flex items-center gap-3">
      <Link href="/student/prof-lakaz" onClick={voice.stop} aria-label={PLAYER.back} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-xl font-bold ring-1 ring-ink-200">✕</Link>
      <div className="min-w-0 flex-1">
        <p className={`truncate text-sm font-bold ${look.text}`}>{look.emoji} {STEPS_NAMES[sheet.subject]} · {placing ? KIND_TEXT.placement.name : levelName}</p>
        {(phase === "ask" || phase === "fix") && (
          <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={sheet.questions.length} aria-valuenow={phase === "fix" ? sheet.questions.length : at}>
            <div className={`h-full rounded-full bg-gradient-to-r ${look.gradient} transition-all`} style={{ width: `${phase === "fix" ? 100 : ((at + (given !== null ? 1 : 0)) / sheet.questions.length) * 100}%` }} />
          </div>
        )}
      </div>
      {phase === "ask" && !placing && streak >= 3 && <p className="shrink-0 rounded-full bg-orange-100 px-3 py-2 text-sm font-extrabold text-orange-800 ring-1 ring-orange-300"><span aria-hidden>🔥</span> {PLAYER.streak(streak)}</p>}
      <button type="button" onClick={toggleAuto} aria-pressed={auto} aria-label={PLAYER.read} title={PLAYER.read} className={`flex h-11 shrink-0 items-center gap-1 rounded-full px-4 text-sm font-bold ring-1 ${auto ? "bg-sky-700 text-white ring-sky-700" : "bg-white text-ink-600 ring-ink-200"}`}>
        <span aria-hidden>{auto ? "🔊" : "🔇"}</span>
      </button>
    </header>
  );

  if (phase === "intro") {
    const { text, examples, words } = sheet.intro;
    const meaning = (m: string) => (isPicture(m) ? <span className="text-4xl">{m}</span> : <span className="text-sm font-medium text-ink-600">{m}</span>);
    return (
      <div className="space-y-5">
        {head}
        <section className={`rounded-3xl bg-gradient-to-br ${look.gradient} p-6 text-white shadow-lg`}>
          <p className="text-sm font-bold text-white/90"><span aria-hidden>{KIND_TEXT[sheet.kind].emoji}</span> {sheet.what}</p>
          <h1 className="mt-1 text-2xl font-extrabold leading-tight sm:text-3xl">{placing ? KIND_TEXT.placement.child : sheet.title}</h1>
          <p className="mt-2 text-sm font-semibold text-white/90">{sheet.questions.length} questions · about {sheet.minutes} minutes</p>
        </section>
        {placing && <p className="rounded-3xl bg-white p-5 text-lg font-semibold ring-1 ring-ink-100">{round ? PLAYER.placeMore : PLAYER.placeIntro}</p>}
        {text && (
          <section className="space-y-3 rounded-3xl bg-white p-5 ring-1 ring-ink-100">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-extrabold">{PLAYER.howTo}</h2>
              <ListenButton voice={voice} onPlay={(slow) => voice.speak([{ text: speakable(text, "en", maths), lang: "en" }], { slow })} />
            </div>
            <p className="text-lg">{text}</p>
            {examples.map((x, i) => (
              <div key={i} className={`rounded-2xl ${look.tint} p-4`}>
                <p className={`text-xs font-bold uppercase tracking-wide ${look.text}`}>{PLAYER.example} {i + 1}</p>
                <p className="mt-1 font-semibold">{x.p}</p>
                {x.pic && <div className="my-3"><Picture pic={x.pic} small /></div>}
                {x.show && <p className="my-1 text-2xl font-extrabold">{x.show}</p>}
                <p className="mt-1"><span className="font-bold">{PLAYER.answer}: {x.a}</span></p>
                <p className="mt-1 text-sm text-ink-600">{x.how}</p>
              </div>
            ))}
          </section>
        )}
        {words.length > 0 && (
          <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-extrabold">{PLAYER.wordsTitle}</h2>
              {voice.speaking ? (
                <button type="button" onClick={voice.stop} className="min-h-11 rounded-full bg-ink-900 px-4 text-sm font-bold text-white">⏹ {PLAYER.stop}</button>
              ) : (
                <button type="button" onClick={() => voice.speak(words.map((w) => ({ text: w.w, lang: sheet.lang })), { slow: true })} className="min-h-11 rounded-full bg-sky-700 px-4 text-sm font-bold text-white">🔊 {PLAYER.listenAll}</button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {words.map((w) => (
                <button key={w.w} type="button" onClick={() => voice.speak([{ text: w.w, lang: sheet.lang }])} className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl ${look.tint} p-3 text-center ring-1 ${look.ring}`}>
                  <span lang={sheet.lang} className="text-lg font-extrabold">{w.w}</span>
                  {meaning(w.m)}
                </button>
              ))}
            </div>
          </section>
        )}
        {sheet.passage && sheet.kind === "reading" && (
          <>
            <p className="text-center font-bold">{PLAYER.readTitle}</p>
            <Passage {...sheet.passage} text={sheet.passage.text} lang={sheet.lang} voice={voice} big={sheet.level < 4} />
            <Recorder />
          </>
        )}
        <div className="sticky bottom-24 space-y-2 xl:bottom-4">
          <button type="button" onClick={() => begin(saved)} className={`block w-full rounded-full bg-gradient-to-r ${look.gradient} px-8 py-5 text-xl font-extrabold text-white shadow-lg`}>{saved ? PLAYER.resume : PLAYER.start} →</button>
        </div>
      </div>
    );
  }

  if (phase === "fixintro") {
    return (
      <div className="space-y-5">
        {head}
        <section className="rounded-3xl bg-amber-50 p-8 text-center ring-1 ring-amber-200">
          <p className="text-6xl" aria-hidden>🔧</p>
          <h2 className="mt-3 text-2xl font-extrabold">{PLAYER.fixTitle}</h2>
          <p className="mt-1 text-lg">{PLAYER.fixIntro(queue.length)}</p>
          <button type="button" autoFocus onClick={() => { setPhase("fix"); present(queue[0]); }} className="mt-5 rounded-full bg-brand-700 px-10 py-4 text-lg font-extrabold text-white">{PLAYER.fixStart} →</button>
        </section>
      </div>
    );
  }

  if (phase === "save" || !q) {
    return (
      <div className="space-y-5">
        {head}
        <section role="status" className="rounded-3xl bg-white p-10 text-center ring-1 ring-ink-100">
          <p className="text-xl font-bold">{error || PLAYER.saving}</p>
          {error && <button type="button" onClick={() => save(answers)} className="mt-4 rounded-full bg-brand-700 px-8 py-3 font-bold text-white">{PLAYER.retry}</button>}
        </section>
      </div>
    );
  }

  if (phase === "end" && result) {
    const good = result.passed || result.reason === "slow";
    return (
      <div className="space-y-5">
        {head}
        <section role="status" className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${look.gradient} p-8 text-center text-white shadow-lg`}>
          {good && (
            <div className="steps-confetti" aria-hidden>
              {CONFETTI.map((c, i) => <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.15}s` }}>{c}</span>)}
            </div>
          )}
          <p className="text-6xl" aria-hidden>{result.reason === "placed" ? "🧭" : result.reason === "levelup" || result.reason === "finished" ? "🏆" : good ? "🎉" : "💪"}</p>
          <h2 className="mt-3 text-3xl font-extrabold">{placing || good ? PLAYER.cheer.good : PLAYER.cheer.keep}</h2>
          {!placing && <p className="mt-1 text-lg font-semibold">{PLAYER.scoreLine(result.score, result.total)}</p>}
          <p className="mt-2 text-lg">
            {result.reason === "placed" ? PLAYER.placeDone(result.level, result.next) : result.reason === "placing" ? PLAYER.placeMore : PLAYER.outcome[result.reason]}
          </p>
          <p className="mt-4 text-4xl" role="img" aria-label={`${result.stars} stars`}>{"⭐".repeat(result.stars)}</p>
        </section>
        {!placing && result.next && <p className="text-center font-semibold text-ink-600">{PLAYER.nextUp}: {result.next}</p>}
        <button type="button" onClick={onNext} className="block w-full rounded-full bg-brand-700 px-8 py-5 text-xl font-extrabold text-white shadow">{placing && result.reason === "placing" ? PLAYER.next : PLAYER.another} →</button>
        <Link href="/student/prof-lakaz" className="block w-full rounded-full bg-white px-8 py-4 text-center text-lg font-bold ring-2 ring-ink-200">{PLAYER.home}</Link>
      </div>
    );
  }

  const right = given !== null && isRight(q, given);
  const showing = given !== null && !placing;
  return (
    <div className="space-y-5">
      {head}
      {sheet.passage && (
        <details open className="group">
          <summary className="mb-2 cursor-pointer text-sm font-bold text-ink-600">{PLAYER.passage}</summary>
          <Passage title={sheet.passage.title} text={sheet.passage.text} lang={sheet.lang} voice={voice} />
        </details>
      )}
      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-ink-100 sm:p-8">
        <p className="mb-3 text-center text-xs font-bold text-ink-500">{phase === "fix" ? PLAYER.fixTitle : PLAYER.count(at + 1, sheet.questions.length)}</p>
        <QuestionView key={turn} q={q} maths={maths} signs={abacus ? q.a.includes(".") : undefined} level={abacus ? 5 : sheet.level} lang={sheet.lang} voice={voice} given={given} reveal={!placing} onAnswer={answer} />
        {placing && given === null && <button type="button" onClick={() => answer("")} className="mx-auto mt-5 block min-h-12 rounded-full bg-ink-100 px-6 font-bold text-ink-700">🤷 {PLAYER.dontKnow}</button>}
      </section>
      <div aria-live="polite">
        {showing && (
          <div className={`sticky bottom-24 rounded-3xl p-5 shadow-lg xl:bottom-4 ${right ? "bg-emerald-700 text-white" : "bg-amber-100 text-ink-900 ring-2 ring-amber-300"}`}>
            <div className="flex flex-wrap items-center gap-4">
              <div className="min-w-0 flex-1 basis-60">
                <p className="text-xl font-extrabold">{right ? PLAYER.right[index % PLAYER.right.length] : `${PLAYER.wrong} ${q.kind === "trace" || q.kind === "match" || q.kind === "sort" ? "" : `${PLAYER.rightIs}: ${q.a}`}`}</p>
                {!right && q.kind === "beads" && <div className="my-2 w-fit"><Picture pic={{ k: "abacus", n: Number(q.a), rods: q.rods ?? 2 }} small /></div>}
                {!right && <p className="mt-1">{q.how}</p>}
              </div>
              {!right && <ListenButton voice={voice} onPlay={(slow) => voice.speak([{ text: speakable(q.how, maths ? "en" : sheet.lang, maths), lang: maths ? "en" : sheet.lang }], { slow })} />}
              <button ref={nextBtn} type="button" onClick={() => forward()} className={`min-h-14 rounded-full px-8 text-lg font-extrabold ${right ? "bg-white text-emerald-800" : "bg-brand-700 text-white"}`}>{PLAYER.next} →</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
