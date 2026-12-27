"use client";
import { useActionState, useState } from "react";
import { askHelperAction, type HelperState } from "@/app/actions";
import { Card, Markdown } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { ListenButton, MicButton, PhotoButton, PhotoHelpView } from "@/components/ask-tools";
import { ASK_TOOLS } from "@/content/ask-tools";

export function StudyHelper({ topicId, tutorWord = "tutor" }: { topicId: number; tutorWord?: string }) {
  const [state, action] = useActionState<HelperState, FormData>(askHelperAction, {});
  const [text, setText] = useState("");
  const [picture, setPicture] = useState<string | null>(null);
  const [seen, setSeen] = useState(state);
  if (seen !== state) {
    setSeen(state);
    if (!state.error) {
      setText("");
      setPicture(null);
    } else if (picture) setPicture(null);
  }
  const unknown = state.flags?.filter((f) => !f.inLibrary) ?? [];
  return (
    <Card>
      <h2 className="font-semibold">Study helper</h2>
      <p className="mt-1 text-xs text-ink-500">Type, speak or send a photo of a question. It answers only from these notes, naming its sources.</p>
      <form action={action} className="mt-3 space-y-2">
        <input type="hidden" name="topic_id" value={topicId} />
        <textarea
          name="question"
          aria-label="Your question"
          required={!picture}
          rows={3}
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={picture ? ASK_TOOLS.photoPlaceholder : "Ask about anything in these notes"}
          className="w-full rounded-lg border border-ink-200 p-2 text-sm"
        />
        <div className="flex flex-wrap items-center gap-2">
          <PhotoButton value={picture} onChange={setPicture} />
          <MicButton onText={(t) => setText((old) => `${old} ${t}`.trim().slice(0, 2000))} />
        </div>
        <SubmitButton pending={picture ? ASK_TOOLS.photoPending : "Thinking..."}>{picture ? ASK_TOOLS.photoButton : "Ask"}</SubmitButton>
      </form>
      {state.error && <p role="alert" className="mt-3 text-sm text-red-700">{state.error}</p>}
      {(state.answer || state.help) && (
        <div className="mt-4 border-t border-ink-100 pt-3 text-sm" aria-live="polite">
          {state.question && <p className="mb-2 text-xs font-semibold text-ink-400">You asked: <span className="font-normal text-ink-600">{state.question}</span></p>}
          {state.covered === false && (
            <p className="mb-2 rounded bg-sun-50 p-2 text-xs text-sun-700">Not fully covered by the course notes. Raise it in the live class.</p>
          )}
          {state.help ? <PhotoHelpView key={state.at} help={state.help} /> : <><Markdown>{state.answer ?? ""}</Markdown><div className="mt-2"><ListenButton text={state.answer ?? ""} /></div></>}
          {unknown.length > 0 && (
            <p className="mt-2 text-xs text-red-700">Check with your {tutorWord}: {unknown.map((f) => f.text).join(", ")} is not in the course library.</p>
          )}
        </div>
      )}
    </Card>
  );
}
