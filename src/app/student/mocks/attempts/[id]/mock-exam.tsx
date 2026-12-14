"use client";

import { useEffect, useRef, useState } from "react";
import { submitMockAttempt } from "@/app/actions";
import { Card } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

type Q = { id: number; prompt: string; topic: string };

function fmt(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function MockExam({
  attemptId,
  remainingMs,
  answersRequired,
  instructions,
  questions,
}: {
  attemptId: number;
  remainingMs: number;
  answersRequired: number;
  instructions: string;
  questions: Q[];
}) {
  const storageKey = `mock-attempt-${attemptId}`;
  const formRef = useRef<HTMLFormElement>(null);
  const autoSubmitted = useRef(false);
  const [deadline] = useState(() => Date.now() + remainingMs);
  const [left, setLeft] = useState(remainingMs);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Restore answers saved in this browser (in case the page was closed or reloaded).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "{}") as Record<number, string>;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from localStorage
      setAnswers(saved);
    } catch {
      /* ignore */
    }
  }, [storageKey]);

  useEffect(() => {
    const t = setInterval(() => {
      const ms = deadline - Date.now();
      setLeft(ms);
      if (ms <= 0 && !autoSubmitted.current) {
        autoSubmitted.current = true;
        formRef.current?.requestSubmit();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [deadline]);

  function update(id: number, text: string) {
    const next = { ...answers, [id]: text };
    setAnswers(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
  }

  const answered = questions.filter((q) => answers[q.id]?.trim()).length;
  const tooMany = answered > answersRequired;
  const warn = left < 10 * 60 * 1000;

  return (
    <form
      ref={formRef}
      action={submitMockAttempt}
      onSubmit={(e) => {
        if (tooMany) {
          e.preventDefault();
          return;
        }
        if (!autoSubmitted.current && !confirm(`Hand in your paper? You have answered ${answered} of ${answersRequired}.`)) {
          e.preventDefault();
          return;
        }
        localStorage.removeItem(storageKey);
      }}
      className="space-y-6"
    >
      <input type="hidden" name="attempt_id" value={attemptId} />
      <div className={`sticky top-0 z-10 flex flex-wrap items-center gap-4 rounded-xl border p-4 shadow-sm ${warn ? "border-red-300 bg-red-50" : "border-stone-200 bg-white"}`}>
        <span className={`font-mono text-2xl font-semibold ${warn ? "text-red-700" : ""}`} aria-live="polite">
          {left > 0 ? fmt(left) : "Time is up"}
        </span>
        <span className={`text-sm ${tooMany ? "font-medium text-red-700" : "text-stone-600"}`}>
          {answered} of {answersRequired} answered{tooMany ? `: clear ${answered - answersRequired} answer${answered - answersRequired > 1 ? "s" : ""} before handing in` : ""}
        </span>
        <span className="ml-auto text-xs text-stone-500">Saved in this browser as you type</span>
        <SubmitButton pending="Handing in...">Hand in paper</SubmitButton>
      </div>

      {instructions && (
        <Card>
          <p className="whitespace-pre-wrap text-sm">{instructions}</p>
        </Card>
      )}

      {questions.map((q, i) => (
        <Card key={q.id}>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
            Question {i + 1} · {q.topic}
          </p>
          <p className="mt-2 whitespace-pre-wrap text-sm">{q.prompt}</p>
          <textarea
            name={`answer_${q.id}`}
            aria-label={`Answer to question ${i + 1}`}
            value={answers[q.id] ?? ""}
            onChange={(e) => update(q.id, e.target.value)}
            rows={answers[q.id]?.trim() ? 14 : 3}
            className="mt-3 w-full rounded-xl border border-stone-300 bg-white p-4 text-sm leading-relaxed"
            placeholder="Leave blank if you are not answering this question."
          />
        </Card>
      ))}
    </form>
  );
}
