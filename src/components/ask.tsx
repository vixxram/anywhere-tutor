"use client";
import Link from "next/link";
import { useActionState } from "react";
import { askAction, backToParent, type AskState, type HsState } from "@/app/homeschool-actions";
import { Card, Markdown } from "./ui";
import { Icon } from "./icons";
import { SubmitButton } from "./submit-button";
import { ASK_TEXT, HOME_SCHOOL_TEXT } from "@/content/homeschool";

/** The child-safe Ask helper. Compact on a lesson page, full on /student/ask. */
export function AskCard({ compact = false }: { compact?: boolean }) {
  const [state, action] = useActionState<AskState, FormData>(askAction, {});
  return (
    <Card className="border-brand-100 bg-gradient-to-b from-brand-50/60 to-white">
      <h2 className="flex items-center gap-2 font-semibold">
        <Icon name="sparkle" className="h-5 w-5 text-brand-600" />
        {ASK_TEXT.title}
      </h2>
      <p className="mt-1 text-xs text-ink-500">{ASK_TEXT.intro}</p>
      <form action={action} className="mt-3 space-y-2">
        <textarea
          name="question"
          required
          maxLength={500}
          rows={compact ? 3 : 4}
          defaultValue={state.error ? state.question : ""}
          placeholder={ASK_TEXT.placeholder}
          className="w-full rounded-lg border border-ink-200 bg-white p-2.5 text-sm"
        />
        <SubmitButton pending={ASK_TEXT.pending}>{ASK_TEXT.button}</SubmitButton>
      </form>
      {state.error && <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p>}
      {(state.answer || state.notice) && (
        <div className="mt-4 space-y-2 border-t border-ink-100 pt-3 text-sm" aria-live="polite">
          <p className="text-xs font-semibold text-ink-400">You asked: <span className="font-normal text-ink-600">{state.question}</span></p>
          {state.notice ? <p className="rounded-lg bg-sun-50 p-3 text-sun-900">{state.notice}</p> : <Markdown>{state.answer ?? ""}</Markdown>}
        </div>
      )}
      {compact && (
        <Link href="/student/ask" className="mt-3 inline-block text-xs font-semibold text-brand-700 hover:underline">{ASK_TEXT.history}</Link>
      )}
    </Card>
  );
}

/** Shown at the top of every page while a parent and child learn together. */
export function LearningTogetherBar({ child }: { child: string }) {
  const [state, action] = useActionState<HsState, FormData>(backToParent, {});
  return (
    <div className="border-b border-sun-200 bg-sun-50 print:hidden">
      <details className="mx-auto max-w-6xl px-4 py-2 text-sm sm:px-8">
        <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2">
          <Icon name="users" className="h-4 w-4 text-sun-700" />
          <span className="font-medium text-sun-900">{HOME_SCHOOL_TEXT.supervisedBanner(child)}</span>
          <span className="ml-auto font-semibold text-brand-700 underline">{HOME_SCHOOL_TEXT.backToParent}</span>
        </summary>
        <form action={action} className="mt-2 flex flex-wrap items-end gap-2 pb-1">
          <label className="text-xs font-medium text-ink-600">
            Parent&apos;s password
            <input name="password" type="password" required autoComplete="current-password" className="mt-1 block w-56 rounded-lg border border-ink-200 bg-white p-2 text-sm" />
          </label>
          <SubmitButton pending="Checking..." variant="secondary">{HOME_SCHOOL_TEXT.backToParent}</SubmitButton>
          {state.error && <p className="w-full text-xs text-red-700">{state.error}</p>}
        </form>
      </details>
    </div>
  );
}
