"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { askAction, backToParent, type AskState, type HsState } from "@/app/homeschool-actions";
import { Card, Markdown } from "./ui";
import { Icon } from "./icons";
import { SubmitButton } from "./submit-button";
import { ListenButton, MicButton, PhotoButton, PhotoHelpView } from "./ask-tools";
import { ASK_TOOLS } from "@/content/ask-tools";
import { ASK_TEXT, HOME_SCHOOL_TEXT, KID_TEXT } from "@/content/homeschool";

/** The child-safe Ask helper. Compact on a lesson page, full on /student/ask. */
export function AskCard({ compact = false, ideas = [], photo = false, voice = false }: { compact?: boolean; ideas?: string[]; photo?: boolean; voice?: boolean }) {
  const [state, action] = useActionState<AskState, FormData>(askAction, {});
  const [text, setText] = useState("");
  const [picture, setPicture] = useState<string | null>(null);
  const [spoke, setSpoke] = useState(false);
  const [seen, setSeen] = useState(state);
  if (seen !== state) {
    // After an answer the box empties; after an error the question stays to fix.
    setSeen(state);
    setText(state.error ? (state.question ?? "") : "");
    setSpoke(false);
    setPicture(null);
  }
  return (
    <Card className="border-violet-200 bg-gradient-to-b from-violet-50 via-pink-50/60 to-white">
      <h2 className="flex items-center gap-2 font-semibold">
        <Icon name="sparkle" className="h-5 w-5 text-violet-600" />
        {ASK_TEXT.title}
      </h2>
      <p className="mt-1 text-xs text-ink-500">{ASK_TEXT.intro}</p>
      <form action={action} className="mt-3 space-y-2">
        <textarea
          name="question"
          required={!picture}
          maxLength={500}
          rows={compact ? 3 : 4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={picture ? ASK_TOOLS.photoPlaceholder : ASK_TEXT.placeholder}
          className="w-full rounded-xl border-2 border-violet-200 bg-white p-3 text-base focus:border-violet-400 focus:outline-none"
        />
        {(photo || voice) && (
          <div className="flex flex-wrap items-center gap-2">
            {photo && <PhotoButton value={picture} onChange={setPicture} />}
            {voice && <MicButton onText={(t) => { setSpoke(true); setText((old) => `${old} ${t}`.trim().slice(0, 500)); }} />}
            <input type="hidden" name="via" value={spoke ? "voice" : "text"} />
          </div>
        )}
        {ideas.length > 0 && !picture && (
          <div>
            <p className="text-xs font-semibold text-violet-700">{KID_TEXT.ideas}</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {ideas.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => setText(idea)}
                  className="rounded-full bg-white px-3 py-1.5 text-left text-xs font-medium text-violet-800 shadow-sm ring-1 ring-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-100"
                >
                  💡 {idea}
                </button>
              ))}
            </div>
          </div>
        )}
        <SubmitButton pending={picture ? ASK_TOOLS.photoPending : ASK_TEXT.pending}>{picture ? ASK_TOOLS.photoButton : ASK_TEXT.button}</SubmitButton>
      </form>
      {state.error && <p className="mt-3 text-sm text-red-700" role="alert">{state.error}</p>}
      {state.help && <div className="mt-4 border-t border-ink-100 pt-3"><PhotoHelpView key={state.at} help={state.help} /></div>}
      {!state.help && (state.answer || state.notice) && (
        <div className="mt-4 space-y-2 border-t border-ink-100 pt-3 text-sm" aria-live="polite">
          <p className="text-xs font-semibold text-ink-400">You asked: <span className="font-normal text-ink-600">{state.question}</span></p>
          {state.notice ? <p className="rounded-lg bg-sun-50 p-3 text-sun-900">{state.notice}</p> : <><Markdown>{state.answer ?? ""}</Markdown><ListenButton text={state.answer ?? ""} /></>}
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
