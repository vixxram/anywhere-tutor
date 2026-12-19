"use client";
import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { saveKidQuiz } from "@/app/homeschool-actions";
import { toggleTopicDone } from "@/app/actions";
import { Markdown } from "./ui";
import { Icon } from "./icons";
import { SubmitButton } from "./submit-button";
import { KID_TEXT } from "@/content/homeschool";

export type KidStyle = { gradient: string; tint: string; text: string; ring: string; emoji: string; name: string };
type QuizQ = { id: number; prompt: string; options: string[]; correct: number; explanation: string };

const OPTION_COLOURS = ["bg-sky-100 hover:bg-sky-200", "bg-amber-100 hover:bg-amber-200", "bg-pink-100 hover:bg-pink-200", "bg-emerald-100 hover:bg-emerald-200"];
const LETTERS = ["A", "B", "C", "D", "E", "F"];

/**
 * A lesson for children, one step at a time: the notes in short steps, then a quiz
 * answered one tap at a time with instant feedback, flip cards, the written question,
 * and a big "I finished" button.
 */
export function KidLesson({
  style, topicId, sections, quiz, cards, questionId, done,
}: {
  style: KidStyle;
  topicId: number;
  sections: { title: string; body: string }[];
  quiz: { id: number; questions: QuizQ[] } | null;
  cards: { id: number; front: string; back: string }[];
  questionId: number | null;
  done: boolean;
}) {
  const steps = [
    ...sections.map((s) => ({ kind: "read" as const, title: s.title, body: s.body })),
    ...(quiz && quiz.questions.length ? [{ kind: "quiz" as const, title: KID_TEXT.quizTime, body: "" }] : []),
    ...(cards.length ? [{ kind: "cards" as const, title: KID_TEXT.cardsTitle, body: "" }] : []),
    { kind: "finish" as const, title: KID_TEXT.writeTitle, body: "" },
  ];
  const [at, setAt] = useState(0);
  const step = steps[at];
  const go = (n: number) => {
    setAt(Math.max(0, Math.min(steps.length - 1, n)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // On tablets and phones a reading page can be turned with a swipe, like a book.
  // Only on reading steps, so a swipe never throws away quiz answers.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t0 = touch.current;
    touch.current = null;
    if (!t0 || step.kind !== "read") return;
    const dx = e.changedTouches[0].clientX - t0.x;
    const dy = e.changedTouches[0].clientY - t0.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? at + 1 : at - 1);
  };

  return (
    <div className="space-y-5">
      {/* Progress dots: tap any step to jump to it. */}
      <ol className="flex flex-wrap items-center gap-2" aria-label="Lesson steps">
        {steps.map((s, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === at ? "step" : undefined}
              aria-label={`${KID_TEXT.step(i + 1, steps.length)}: ${s.title}`}
              className={`flex h-11 min-w-11 items-center justify-center rounded-full px-2 text-sm font-bold transition md:h-12 md:min-w-12 md:text-base ${
                i === at ? `bg-gradient-to-br ${style.gradient} text-white shadow-md scale-110` : i < at ? "bg-emerald-400 text-white" : "bg-white text-ink-400 ring-1 ring-ink-200"
              }`}
            >
              {i < at ? "✓" : s.kind === "quiz" ? "?" : s.kind === "cards" ? "🃏" : s.kind === "finish" ? "✏️" : i + 1}
            </button>
          </li>
        ))}
      </ol>
      {step.kind === "read" && <p className="hidden text-sm font-semibold text-ink-400 pointer-coarse:block">{KID_TEXT.swipeHint}</p>}

      <section onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink-100 sm:p-8 md:p-10">
        <p className={`text-xs font-bold uppercase tracking-wider ${style.text}`}>{KID_TEXT.step(at + 1, steps.length)}</p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight md:text-3xl">{step.title}</h2>
        <div className="mt-4">
          {step.kind === "read" && <div className="kid-prose text-[17px] leading-relaxed md:text-[19px]"><Markdown>{step.body}</Markdown></div>}
          {step.kind === "quiz" && quiz && <KidQuiz quizId={quiz.id} questions={quiz.questions} style={style} onDone={() => undefined} />}
          {step.kind === "cards" && <FlipCards cards={cards} style={style} />}
          {step.kind === "finish" && (
            <div className="space-y-6">
              {questionId && (
                <div className={`rounded-2xl ${style.tint} p-5`}>
                  <p className="text-[15px]">{KID_TEXT.writeIntro}</p>
                  <Link href={`/student/questions/${questionId}`} className={`mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${style.gradient} px-5 py-2.5 font-bold text-white shadow`}>
                    <Icon name="pencil" className="h-4 w-4" />{KID_TEXT.writeButton}
                  </Link>
                </div>
              )}
              {done ? (
                <p className="rounded-2xl bg-emerald-50 p-5 text-center text-lg font-bold text-emerald-700">{KID_TEXT.finished}</p>
              ) : (
                <form action={toggleTopicDone} className="text-center">
                  <input type="hidden" name="topic_id" value={topicId} />
                  <input type="hidden" name="done" value="1" />
                  <SubmitButton pending="Saving..." className="w-full rounded-2xl bg-gradient-to-r from-emerald-400 to-green-600 py-4 text-lg font-extrabold text-white shadow-lg hover:opacity-95">
                    {KID_TEXT.finish}
                  </SubmitButton>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(at - 1)} disabled={at === 0} className="rounded-full bg-white px-5 py-3 font-bold text-ink-600 ring-1 ring-ink-200 disabled:opacity-40">
          ← {KID_TEXT.back}
        </button>
        {at < steps.length - 1 && (
          <button type="button" onClick={() => go(at + 1)} className={`rounded-full bg-gradient-to-r ${style.gradient} px-7 py-3 text-lg font-extrabold text-white shadow-md hover:opacity-95`}>
            {KID_TEXT.next} →
          </button>
        )}
      </div>
    </div>
  );
}

/** One question at a time: tap an answer, see at once if it is right and why. */
export function KidQuiz({ quizId, questions, style, onDone }: { quizId: number; questions: QuizQ[]; style: KidStyle; onDone: () => void }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [saving, start] = useTransition();
  const q = questions[n];

  const pick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((a) => ({ ...a, [q.id]: i }));
  };
  const next = () => {
    if (n < questions.length - 1) {
      setN(n + 1);
      setPicked(null);
      return;
    }
    start(async () => {
      const r = await saveKidQuiz(quizId, answers);
      setResult(r);
      onDone();
    });
  };
  const again = () => {
    setN(0);
    setPicked(null);
    setAnswers({});
    setResult(null);
  };

  if (result) {
    const pct = result.total ? result.score / result.total : 0;
    return (
      <div className={`rounded-2xl ${style.tint} p-6 text-center`} role="status">
        <p className="text-5xl" aria-hidden>{pct === 1 ? "🏆" : pct >= 0.5 ? "⭐" : "💪"}</p>
        <p className="mt-2 text-2xl font-extrabold">{KID_TEXT.score(result.score, result.total)}</p>
        <p className="mt-1 text-ink-600">{pct === 1 ? KID_TEXT.scoreGreat : pct >= 0.5 ? KID_TEXT.scoreGood : KID_TEXT.scoreTry}</p>
        <div className="mt-3 flex justify-center gap-1 text-2xl" aria-label={`${result.score} stars`}>
          {Array.from({ length: result.total }, (_, i) => <span key={i} className={i < result.score ? "" : "opacity-20 grayscale"}>⭐</span>)}
        </div>
        <button type="button" onClick={again} className="mt-4 rounded-full bg-white px-5 py-2.5 font-bold text-ink-700 ring-1 ring-ink-200">{KID_TEXT.tryAgain}</button>
      </div>
    );
  }

  const right = picked !== null && picked === q.correct;
  return (
    <div>
      <p className="text-sm font-semibold text-ink-500">{KID_TEXT.quizIntro} <span className="float-right">{n + 1} / {questions.length}</span></p>
      <p className="mt-3 text-xl font-bold">{q.prompt}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {q.options.map((o, i) => {
          const state = picked === null ? OPTION_COLOURS[i % 4] : i === q.correct ? "bg-emerald-400 text-white ring-4 ring-emerald-200" : i === picked ? "bg-rose-400 text-white" : "bg-ink-50 opacity-60";
          return (
            <button key={i} type="button" data-option onClick={() => pick(i)} disabled={picked !== null}
              className={`flex min-h-16 items-center gap-3 rounded-2xl px-4 py-4 text-left text-[17px] font-semibold transition md:px-5 md:py-5 md:text-lg ${state} ${picked === null ? "active:scale-95" : ""}`}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/80 text-sm font-extrabold text-ink-700">{LETTERS[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className={`mt-4 rounded-2xl p-4 ${right ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`} aria-live="polite">
          <p className="text-lg font-extrabold">{right ? `🎉 ${KID_TEXT.correct[n % KID_TEXT.correct.length]}` : `🤔 ${KID_TEXT.wrong}`}</p>
          <p className="mt-1">{q.explanation}</p>
          <button type="button" onClick={next} disabled={saving} className={`mt-3 rounded-full bg-gradient-to-r ${style.gradient} px-6 py-2.5 font-extrabold text-white shadow disabled:opacity-60`}>
            {saving ? "Saving..." : n < questions.length - 1 ? `${KID_TEXT.nextQuestion} →` : KID_TEXT.seeScore}
          </button>
        </div>
      )}
    </div>
  );
}

/** Flashcards that flip when tapped. */
export function FlipCards({ cards, style }: { cards: { id: number; front: string; back: string }[]; style: KidStyle }) {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  return (
    <div>
      <p className="text-sm font-semibold text-ink-500">{KID_TEXT.cardsIntro}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => {
          const f = flipped[c.id];
          return (
            <button key={c.id} type="button" onClick={() => setFlipped((x) => ({ ...x, [c.id]: !x[c.id] }))} aria-pressed={f}
              className={`min-h-36 rounded-2xl p-5 text-left shadow-sm transition active:scale-[0.98] ${f ? `bg-gradient-to-br ${style.gradient} text-white` : `${style.tint} ring-2 ${style.ring}`}`}>
              <span className={`text-xs font-bold uppercase tracking-wider ${f ? "text-white/80" : style.text}`}>{f ? "Answer" : KID_TEXT.tapToFlip}</span>
              <span className="mt-2 block text-lg font-bold">{f ? c.back : c.front}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
