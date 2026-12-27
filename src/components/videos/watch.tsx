"use client";
import Link from "next/link";
import { useState } from "react";
import { VIDEO_TEXT as T, type VideoSource } from "@/content/videos";
import { Button } from "@/components/ui";
import { VideoPlayer } from "./player";

/** The learner's page: the video, then the quiz that goes with it. */
export function WatchVideo({ id, source, src, title, start, done: before, quizId }: { id: number; source: VideoSource; src: string; title: string; start: number; done: boolean; quizId: number | null }) {
  const [done, setDone] = useState(before);
  const mark = async () => {
    const r = await fetch(`/api/videos/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ position: 0, percent: 100 }) }).catch(() => null);
    if (r?.ok) setDone(true);
  };
  return (
    <div className="space-y-4">
      <VideoPlayer id={id} source={source} src={src} title={title} start={start} onDone={() => setDone(true)} />
      <div className="flex flex-wrap items-center gap-3">
        {done ? <span role="status" className="font-semibold text-emerald-700">✓ {T.watched}</span> : <Button variant="secondary" onClick={mark}>{T.markDone}</Button>}
        {quizId && <Link href={`/student/quizzes/${quizId}`} className={`rounded-lg px-4 py-2 text-sm font-semibold ${done ? "bg-brand-700 text-white" : "border border-ink-200 bg-white"}`}>{T.takeQuiz}</Link>}
      </div>
    </div>
  );
}
