"use client";
import { useCallback, useState, useSyncExternalStore } from "react";
import { saveSchoolWork } from "@/app/school-actions";
import { XP, type SchoolSubject } from "@/content/school/info";
import { addToTopic, EMPTY, KEEP, topicOf, type SchoolState } from "@/content/school/progress";
import type { Ask, EventKind, SchoolEvent } from "@/content/school/types";

// A visitor's progress lives in this browser and nowhere else.

const KEY = "nulekol-school";
const listeners = new Set<() => void>();
let raw: string | null | undefined;
let state: SchoolState = EMPTY;

function read(): SchoolState {
  let now: string | null = null;
  try {
    now = localStorage.getItem(KEY);
  } catch {
    return state; // Storage is blocked: progress lasts until the page is closed.
  }
  if (now === raw) return state;
  raw = now;
  try {
    const s = JSON.parse(now ?? "null") as SchoolState | null;
    state = s && Array.isArray(s.events) && Array.isArray(s.wrong) && s.topics ? s : EMPTY;
  } catch {
    state = EMPTY;
  }
  return state;
}
function write(next: SchoolState) {
  state = next;
  try {
    raw = JSON.stringify(next);
    localStorage.setItem(KEY, raw);
  } catch {
    // Storage is full or blocked: it still counts until the page is closed.
  }
  for (const f of listeners) f();
}
const subscribe = (f: () => void) => {
  listeners.add(f);
  window.addEventListener("storage", f); // The same site open in another tab.
  return () => {
    listeners.delete(f);
    window.removeEventListener("storage", f);
  };
};

/** Null on the server and during the first paint. */
export const useLocalSchool = (): SchoolState | null => useSyncExternalStore<SchoolState | null>(subscribe, read, () => null);
export const clearLocalSchool = () => write(EMPTY);
export const localDay = () => new Date().toLocaleDateString("en-CA", { timeZone: "Indian/Mauritius" });

export type Result = { ask: Ask; picked: string | null };

export function keepLocally(event: SchoolEvent, results: Result[]) {
  const s = read();
  const topics = { ...s.topics };
  let wrong = s.wrong;
  for (const { ask, picked } of results) {
    if (picked === null) continue;
    const right = picked === ask.right, topic = topicOf(ask.key);
    topics[topic] = addToTopic(topics[topic], ask.chapter, right);
    wrong = wrong.filter((w) => w.key !== ask.key);
    if (!right) wrong = [{ key: ask.key, seed: ask.seed }, ...wrong].slice(0, KEEP.wrong);
  }
  write({ events: [...s.events, event].slice(-KEEP.events), topics, wrong });
}

export type Place = { grade: number; subject: SchoolSubject };
type Work = { kind: Exclude<EventKind, "paper">; chapter: string; title: string; results: Result[] };

/** Saves finished work: to the account of a signed-in student, or in this browser. */
export function useSave(place: Place, signedIn: boolean) {
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  const [xp, setXp] = useState(0);
  const [last, setLast] = useState<Work | null>(null);
  const save = useCallback(async (w: Work) => {
    setLast(w);
    const right = w.results.filter((r) => r.picked === r.ask.right).length;
    const earned = w.kind === "game" ? XP.game : right * XP.right + (w.kind === "lesson" ? XP.lesson : 0);
    setXp(earned);
    if (!signedIn) {
      keepLocally({ kind: w.kind, ...place, chapter: w.chapter, title: w.title, right, total: w.results.length, xp: earned, day: localDay() }, w.results);
      return setStatus("saved");
    }
    setStatus("saving");
    try {
      const answers = w.results.flatMap(({ ask, picked }) => (picked === null ? [] : [{ key: ask.key, seed: ask.seed, picked }]));
      setStatus((await saveSchoolWork(place, { kind: w.kind, chapter: w.chapter, answers })) ? "saved" : "failed");
    } catch {
      setStatus("failed");
    }
  }, [place, signedIn]);
  return { save, status, xp, retry: () => { if (last) void save(last); }, reset: () => setStatus("idle") };
}
