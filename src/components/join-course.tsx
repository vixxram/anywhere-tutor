"use client";
import { useActionState } from "react";
import { joinCourse, type FormState } from "@/app/auth-actions";
import { SubmitButton } from "./submit-button";

export function JoinCourseForm() {
  const [state, action] = useActionState<FormState, FormData>(joinCourse, {});
  if (state.values?.done) return <p className="text-sm text-emerald-800" role="status">You&apos;ve joined the course. It now appears above.</p>;
  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <input name="code" required placeholder="Course code" aria-label="Course code" className="min-w-0 flex-1 rounded-lg border border-ink-200 px-3 py-2 text-sm" />
      <SubmitButton pending="Joining..." variant="secondary">Join a course</SubmitButton>
      {state.error && <span className="text-sm text-red-700" role="alert">{state.error}</span>}
    </form>
  );
}
