"use client";
import { startTransition, useActionState, useRef, useState } from "react";
import { addVideo, videoFits } from "@/app/video-actions";
import { FIELD } from "@/components/field";
import { Button } from "@/components/ui";
import { sendFile } from "@/components/upload";
import { MAX_VIDEO_MB, parseVideoLink, VIDEO_TEXT as T } from "@/content/videos";
import { VideoRecorder } from "./recorder";

type Option = { id: number; title: string };

/** Reads how long a chosen file is, for the lists. */
const lengthOf = (f: File) => new Promise<number>((done) => {
  const v = document.createElement("video");
  const url = URL.createObjectURL(f);
  const end = (n: number) => { URL.revokeObjectURL(url); done(n); };
  v.preload = "metadata";
  v.onloadedmetadata = () => end(Number.isFinite(v.duration) ? Math.round(v.duration) : 0);
  v.onerror = () => end(0);
  setTimeout(() => done(0), 4000);
  v.src = url;
});

export function AddVideo({ courseId, topics = [], quizzes = [], lessons, topicId }: { courseId?: number; topics?: Option[]; quizzes?: Option[]; lessons?: { group: string; items: { key: string; title: string }[] }[]; topicId?: number }) {
  const [way, setWay] = useState<"link" | "file" | "record">("link");
  const [state, action, pending] = useActionState(addVideo, null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const file = useRef<{ blob: Blob; seconds: number } | null>(null);
  const sent = useRef<{ blob: Blob; id: string } | null>(null);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.delete("file");
    setError(null);
    if (way === "link") {
      if (!parseVideoLink(String(fd.get("link")))) return setError(T.badLink);
    } else {
      const f = file.current;
      if (!f) return setError(way === "file" ? T.file : T.recordHelp);
      if (f.blob.size > MAX_VIDEO_MB * 1024 * 1024) return setError(T.fileHelp(MAX_VIDEO_MB));
      try {
        if (sent.current?.blob !== f.blob) {
          setBusy(T.uploading(0));
          if (!(await videoFits(f.blob.size))) throw new Error(T.storageFull);
          const id = await sendFile(f.blob, "video", (n, again) => setBusy(again ? T.retrying : T.uploading(n)));
          sent.current = { blob: f.blob, id };
        }
        fd.set("upload", sent.current.id);
        fd.set("duration", String(f.seconds));
      } catch (err) {
        setBusy(null);
        return setError((err as Error).message);
      }
      setBusy(null);
    }
    startTransition(() => action(fd));
  };
  const problem = error ?? state?.error;
  return (
    <form onSubmit={submit} className="space-y-4">
      {courseId && <input type="hidden" name="course_id" value={courseId} />}
      <div role="tablist" aria-label={T.add} className="grid grid-cols-3 gap-1 rounded-xl bg-ink-50 p-1">
        {(Object.keys(T.ways) as (keyof typeof T.ways)[]).map((k) => (
          <button key={k} type="button" role="tab" aria-selected={way === k} onClick={() => { setWay(k); file.current = null; setError(null); }} className={`rounded-lg px-2 py-2.5 text-sm font-semibold ${way === k ? "bg-white shadow-sm" : "text-ink-600"}`}>{T.ways[k]}</button>
        ))}
      </div>
      {way === "link" && <label className="block text-sm font-medium">{T.link}<input name="link" type="url" inputMode="url" required placeholder="https://youtu.be/…" className={FIELD} /><span className="mt-1 block text-xs font-normal text-ink-500">{T.linkHelp}</span></label>}
      {way === "file" && (
        <label className="block text-sm font-medium">{T.file}
          <input name="file" type="file" accept="video/mp4,video/webm,video/quicktime" required className="mt-1 block w-full text-sm" onChange={async (e) => { const f = e.target.files?.[0]; file.current = f ? { blob: f, seconds: 0 } : null; if (f) { const s = await lengthOf(f); if (file.current?.blob === f) file.current.seconds = s; } }} />
          <span className="mt-1 block text-xs font-normal text-ink-500">{T.fileHelp(MAX_VIDEO_MB)}</span>
        </label>
      )}
      {way === "record" && <VideoRecorder onReady={(blob, seconds) => { file.current = blob ? { blob, seconds } : null; }} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium sm:col-span-2">{T.name}<input name="title" required maxLength={200} className={FIELD} /></label>
        {lessons ? (
          <label className="text-sm font-medium sm:col-span-2">{T.sharedLesson}
            <select name="lesson_key" required className={FIELD} defaultValue=""><option value="" disabled />{lessons.map((g) => <optgroup key={g.group} label={g.group}>{g.items.map((l) => <option key={l.key} value={l.key}>{l.title}</option>)}</optgroup>)}</select>
          </label>
        ) : (
          <>
            <label className="text-sm font-medium">{T.topic}<select name="topic_id" defaultValue={topicId ?? ""} className={FIELD}><option value="">{T.noTopic}</option>{topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
            <label className="text-sm font-medium">{T.quiz}<select name="quiz_id" className={FIELD}><option value="">{T.noQuiz}</option>{quizzes.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
          </>
        )}
        <label className="text-sm font-medium sm:col-span-2">{T.description}<textarea name="description" rows={2} maxLength={2000} className={FIELD} /></label>
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="publish" defaultChecked className="h-5 w-5 accent-brand-700" />{T.shareNow}</label>
      <div className="flex flex-wrap items-center gap-3"><Button type="submit" disabled={pending || Boolean(busy)}>{busy ?? (pending ? T.saving : T.save)}</Button></div>
      {problem && !busy && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{problem}</p>}
    </form>
  );
}
