"use client";
import { useEffect } from "react";

/**
 * Counts active time on a lesson for the parent's progress view: only while the page is
 * visible and the learner has scrolled, typed, tapped or moved in the last two minutes.
 */
export function LessonTimer({ topicId }: { topicId: number }) {
  useEffect(() => {
    let lastInput = Date.now();
    let lastBeat = Date.now();
    const touch = () => {
      lastInput = Date.now();
    };
    const events = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));
    const send = (seconds: number) => {
      if (seconds < 1) return;
      const body = JSON.stringify({ topicId, seconds: Math.min(30, Math.round(seconds)) });
      fetch("/api/activity", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
    };
    const beat = () => {
      const now = Date.now();
      const active = document.visibilityState === "visible" && now - lastInput < 120_000;
      if (active) send((now - lastBeat) / 1000);
      lastBeat = now;
    };
    send(1); // marks the lesson as opened
    const timer = window.setInterval(beat, 30_000);
    const hide = () => {
      if (document.visibilityState === "hidden") beat();
      else lastBeat = Date.now();
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      beat();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", hide);
      events.forEach((e) => window.removeEventListener(e, touch));
    };
  }, [topicId]);
  return null;
}
