"use client";
import { useActionState } from "react";
import { askHelperAction, type HelperState } from "@/app/actions";
import { Card, Markdown } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";

export function StudyHelper({ topicId }: { topicId: number }) {
  const [state, action] = useActionState<HelperState, FormData>(askHelperAction, {});
  const unknown = state.flags?.filter((f) => !f.inLibrary) ?? [];
  return (
    <Card>
      <h2 className="font-semibold">Study helper</h2>
      <p className="mt-1 text-xs text-stone-500">Answers only from this topic&apos;s notes, with citations.</p>
      <form action={action} className="mt-3 space-y-2">
        <input type="hidden" name="topic_id" value={topicId} />
        <textarea
          name="question"
          required
          rows={3}
          defaultValue={state.question}
          placeholder="e.g. When must the police caution a suspect?"
          className="w-full rounded-lg border border-stone-300 p-2 text-sm"
        />
        <SubmitButton pending="Thinking...">Ask</SubmitButton>
      </form>
      {state.error && <p className="mt-3 text-sm text-red-700">{state.error}</p>}
      {state.answer && (
        <div className="mt-4 border-t border-stone-100 pt-3 text-sm">
          {state.covered === false && (
            <p className="mb-2 rounded bg-amber-50 p-2 text-xs text-amber-900">Not fully covered by the course notes. Raise it in the live class.</p>
          )}
          <Markdown>{state.answer}</Markdown>
          {unknown.length > 0 && (
            <p className="mt-2 text-xs text-red-700">Check with your tutor: {unknown.map((f) => f.text).join(", ")} is not in the course library.</p>
          )}
        </div>
      )}
    </Card>
  );
}
