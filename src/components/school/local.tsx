"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { type SchoolSubject } from "@/content/school/info";
import { lessonsDone, summarise } from "@/content/school/progress";
import { PROGRESS as T, SUBJECT_PAGE } from "@/content/school/text";
import { ProgressView } from "./progress";
import { clearLocalSchool, localDay, useLocalSchool } from "./store";

/** A visitor's progress, from this browser. */
export function LocalProgress() {
  const s = useLocalSchool();
  const [sure, setSure] = useState(false);
  if (!s) return null;
  return (
    <>
      <ProgressView s={summarise(s, localDay())} />
      {s.events.length > 0 && (
        <div className="mt-8 text-sm">
          {sure ? (
            <span className="flex flex-wrap items-center gap-4"><span className="font-semibold">{T.clearSure}</span><button type="button" onClick={() => { clearLocalSchool(); setSure(false); }} className="min-h-11 font-bold text-red-700 underline">{T.clearYes}</button><button type="button" onClick={() => setSure(false)} className="min-h-11 font-semibold underline">{T.clearNo}</button></span>
          ) : <button type="button" onClick={() => setSure(true)} className="min-h-11 text-ink-600 underline">{T.clear}</button>}
        </div>
      )}
    </>
  );
}

const Tick = () => <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">✓ {SUBJECT_PAGE.done}</span>;
/** The tick on a chapter whose lesson is finished. `done` is set for an account, else the browser is asked. */
export function DoneTick({ grade, subject, chapter, done }: { grade: number; subject: SchoolSubject; chapter: string; done: boolean | null }) {
  const s = useLocalSchool();
  return (done ?? (s ? lessonsDone(s, grade, subject).has(chapter) : false)) ? <Tick /> : null;
}

/** A visitor's streak and level in the corner of the school pages. */
export function LocalBadge() {
  const s = useLocalSchool();
  if (!s?.events.length) return null;
  const x = summarise(s, localDay());
  return <Badge streak={x.streak} xp={x.xp} />;
}
export const Badge = ({ streak, xp }: { streak: number; xp: number }) => <span className="tabular-nums">🔥 {streak} · {xp.toLocaleString("en-GB")} XP</span>;

/** Keeps a parent's page fresh while it is being looked at. */
export function AutoRefresh({ seconds }: { seconds: number }) {
  const router = useRouter();
  useEffect(() => {
    const look = () => { if (!document.hidden) router.refresh(); };
    const t = setInterval(look, seconds * 1000);
    document.addEventListener("visibilitychange", look);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", look);
    };
  }, [router, seconds]);
  return null;
}
