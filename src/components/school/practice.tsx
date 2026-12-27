"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { asksFor, moreAsks } from "@/app/school-actions";
import { useVoice } from "@/components/steps/voice";
import { PROGRESS, QUIZ } from "@/content/school/text";
import type { Ask } from "@/content/school/types";
import { AskCard, bigButton, plainButton } from "./ask-card";
import { askSpoken } from "./say";
import { Saved } from "./saved";
import { useLocalSchool, useSave, type Place } from "./store";

type Props = { place: Place; first: Ask[]; chapter: { id: string; title: string } | null; signedIn: boolean; /** Trying again what went wrong: there are no more after these. */ mistakes?: boolean };

/** Practice in sets of ten, with instant feedback. */
export function Practice({ place, first, chapter, signedIn, mistakes = false }: Props) {
  const where = useMemo(() => ({ grade: place.grade, subject: place.subject }), [place.grade, place.subject]);
  const [set, setSet] = useState(first);
  const [picks, setPicks] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const [seen, setSeen] = useState<string[]>([]);
  const [state, setState] = useState<"" | "loading" | "failed">("");
  const saving = useSave(where, signedIn);
  const { speak, stop, has } = useVoice();
  const ask = set[at];
  const back = `/school/${place.grade}/${place.subject}`;

  function next() {
    stop();
    setAt(at + 1);
    window.scrollTo({ top: 0 });
    if (at + 1 === set.length) void saving.save({ kind: "practice", chapter: chapter?.id ?? "", title: chapter?.title ?? PROGRESS.all, results: set.map((a, i) => ({ ask: a, picked: picks[i] ?? null })) });
  }
  async function more() {
    setState("loading");
    const done = [...seen, ...set.map((a) => a.key)].slice(-150);
    try {
      const s = await moreAsks(where, chapter?.id ?? null, done);
      setSeen(done);
      setSet(s);
      setPicks([]);
      setAt(0);
      saving.reset();
      setState("");
      window.scrollTo({ top: 0 });
    } catch {
      setState("failed");
    }
  }

  if (!set.length) return <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 text-center ring-1 ring-ink-100"><p className="text-lg">{QUIZ.none}</p><Link href={back} className={`mt-5 ${plainButton}`}>{QUIZ.back}</Link></div>;
  if (!ask) {
    const score = set.filter((a, i) => picks[i] === a.right).length, share = score / set.length;
    const missed = set.flatMap((a, i) => (picks[i] === a.right ? [] : [a]));
    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink-100 sm:p-8">
          <p className="text-4xl font-bold tabular-nums">{QUIZ.score(score, set.length)}</p>
          <p className="mt-2 text-lg text-ink-600">{share >= 0.8 ? QUIZ.great : share >= 0.5 ? QUIZ.good : QUIZ.low}</p>
          <Saved s={saving} />
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {!mistakes && <button type="button" onClick={more} disabled={state === "loading"} className={bigButton}>{QUIZ.more}</button>}
            <Link href={back} className={plainButton}>{QUIZ.back}</Link>
          </div>
          {state === "failed" && <p className="mt-4 text-sm text-red-700" role="alert">{QUIZ.stopped}</p>}
        </div>
        {missed.length > 0 && (
          <div className="mt-6">
            <h2 className="font-semibold">{QUIZ.missed}</h2>
            <ul className="mt-3 space-y-3">
              {missed.map((a, i) => (
                <li key={i} className="rounded-xl bg-white p-4 ring-1 ring-ink-100" lang={a.lang}>
                  <p className="font-medium">{a.q} {a.show && <strong>{a.show}</strong>}</p>
                  <p className="mt-1 font-semibold text-emerald-800">{a.right}</p>
                  <p className="mt-1 whitespace-pre-line text-ink-600">{a.why}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-3 flex gap-1" aria-hidden="true">
        {set.map((a, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${picks[i] === undefined ? (i === at ? "bg-brand-300" : "bg-ink-200") : picks[i] === a.right ? "bg-emerald-500" : "bg-red-400"}`} />)}
      </div>
      <AskCard key={`${ask.key}-${at}`} ask={ask} picked={picks[at] ?? null} onPick={(o) => { stop(); setPicks([...picks, o]); }} n={at} count={QUIZ.count(at + 1, set.length)}
        hear={has?.[ask.lang] ? () => speak(askSpoken(ask)) : undefined}
        footer={<button type="button" onClick={next} className={bigButton}>{at + 1 < set.length ? QUIZ.next : QUIZ.finish}</button>} />
    </div>
  );
}

/** A visitor's mistakes: their keys are in this browser, so the questions are fetched from here. */
export function LocalMistakes({ place }: { place: Place }) {
  const local = useLocalSchool();
  const [asks, setAsks] = useState<Ask[] | null>(null);
  const [failed, setFailed] = useState(false);
  const mine = (local?.wrong ?? []).filter((w) => w.key.startsWith(`${place.grade}.${place.subject}.`));
  if (asks) return <Practice place={place} first={asks} chapter={null} signedIn={false} mistakes />;
  if (!local) return null;
  if (!mine.length) return <Practice place={place} first={[]} chapter={null} signedIn={false} mistakes />;
  return (
    <div className="mx-auto max-w-md text-center">
      <p className="text-4xl font-bold tabular-nums">{mine.length}</p>
      <p className="mt-1 text-ink-600">{QUIZ.missed}</p>
      <button type="button" className={`mt-5 ${bigButton}`} onClick={async () => {
        setFailed(false);
        try { setAsks(await asksFor(mine)); } catch { setFailed(true); }
      }}>{QUIZ.retry}</button>
      {failed && <p className="mt-4 text-sm text-red-700" role="alert">{QUIZ.stopped}</p>}
    </div>
  );
}
