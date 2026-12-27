"use client";
import { QUIZ } from "@/content/school/text";
import type { useSave } from "./store";

/** The XP just earned, or a way to try again when it could not be saved. */
export function Saved({ s }: { s: Pick<ReturnType<typeof useSave>, "status" | "xp" | "retry"> }) {
  if (s.status === "failed") {
    return <p className="mt-3 text-sm text-red-800" role="alert">{QUIZ.notSaved} <button type="button" onClick={s.retry} className="font-bold underline">{QUIZ.retry}</button></p>;
  }
  return s.xp > 0 && s.status !== "idle" ? <p className="mt-3 inline-block rounded-full bg-sun-300 px-4 py-1.5 font-extrabold text-ink-950">{QUIZ.xp(s.xp)}</p> : null;
}
