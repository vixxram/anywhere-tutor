"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Background, Mark, RoomEvent, RoomNews, RoomState } from "@/content/room";

export type Chat = { id: number; by: number; text: string };
export type Poll = { id: number; q: string; options: string[]; votes: Map<number, number>; counts: number[] | null };

/** Follows the room: asks for news, keeps every event in order, and sends what this person does. */
export function useRoom(key: string, first: RoomState, onSignal: (from: number, data: Extract<RoomEvent, { kind: "signal" }>["data"]) => void) {
  const [peer] = useState(() => `p${Math.random().toString(36).slice(2, 12)}`);
  const [events, setEvents] = useState<RoomEvent[]>([]);
  const [local, setLocal] = useState<Mark[]>([]); // drawn here, not back from the server yet
  const [gone, setGone] = useState<Set<string>>(new Set()); // rubbed out here, not confirmed yet
  const [state, setState] = useState(first);
  const [lost, setLost] = useState(false);
  const signal = useRef(onSignal);
  useEffect(() => { signal.current = onSignal; });

  useEffect(() => {
    const ctl = new AbortController();
    let after = 0, v = "";
    (async () => {
      while (!ctl.signal.aborted) {
        try {
          const r = await fetch(`/api/live/room/${key}?after=${after}&peer=${peer}&v=${encodeURIComponent(v)}`, { signal: ctl.signal, cache: "no-store" });
          if (r.status === 404) return setState((s) => ({ ...s, open: false }));
          if (!r.ok) throw new Error();
          const n = (await r.json()) as RoomNews;
          after = n.last;
          v = n.v;
          setLost(false);
          setState(n.state);
          const keep = n.events.filter((e) => e.kind !== "signal");
          if (keep.length) setEvents((old) => [...old, ...keep]);
          for (const e of n.events) if (e.kind === "signal") signal.current(e.by, e.data);
        } catch {
          if (ctl.signal.aborted) return;
          setLost(true);
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
    })();
    const bye = () => navigator.sendBeacon(`/api/live/room/${key}`, new Blob([JSON.stringify({ do: "leave", peer })], { type: "application/json" }));
    window.addEventListener("pagehide", bye);
    return () => { ctl.abort(); window.removeEventListener("pagehide", bye); bye(); };
  }, [key, peer]);

  // Sent one after the other, so strokes arrive in the order they were drawn.
  const line = useRef<Promise<unknown>>(Promise.resolve());
  const send = useCallback((body: Record<string, unknown>): Promise<boolean> => {
    const go = async () => {
      for (let i = 0; i < 4; i++) {
        try {
          const r = await fetch(`/api/live/room/${key}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
          return r.ok && ((await r.json()) as { ok: boolean }).ok;
        } catch {
          await new Promise((r) => setTimeout(r, 800 * (i + 1)));
        }
      }
      return false;
    };
    const p = line.current.then(go, go);
    line.current = p;
    return p;
  }, [key]);

  const board = useMemo(() => {
    const marks = new Map<string, Mark & { by: number }>();
    const backs = new Map<number, Background>();
    let chat: Chat[] = [];
    let poll: Poll | null = null;
    for (const e of events) {
      if (e.kind === "mark") marks.set(e.data.id, { ...e.data, by: e.by });
      else if (e.kind === "erase") e.data.ids.forEach((id) => marks.delete(id));
      else if (e.kind === "clear") { for (const [id, m] of marks) if (m.page === e.data.page) marks.delete(id); }
      else if (e.kind === "back") backs.set(e.data.page, e.data.bg);
      else if (e.kind === "chat") chat.push({ id: e.id, by: e.by, text: e.data.text });
      else if (e.kind === "unchat") chat = chat.filter((c) => c.id !== e.data.id);
      else if (e.kind === "poll") poll = { id: e.id, ...e.data, votes: new Map(), counts: null };
      else if (e.kind === "vote" && poll?.id === e.data.poll) poll.votes.set(e.by, e.data.choice);
      else if (e.kind === "endpoll" && poll?.id === e.data.poll) poll.counts = e.data.counts;
    }
    return { marks, backs, chat, poll };
  }, [events]);

  const known = useMemo(() => new Set(events.flatMap((e) => (e.kind === "mark" ? [e.data.id] : []))), [events]);
  const pageMarks = useCallback((page: number): Mark[] => [...[...board.marks.values()].filter((m) => m.page === page), ...local.filter((m) => m.page === page && !known.has(m.id))].filter((m) => !gone.has(m.id)), [board, local, known, gone]);

  const mark = useCallback((m: Mark) => {
    setLocal((l) => [...l.slice(-300), m]);
    void send({ do: "mark", mark: m }).then((ok) => { if (!ok) setLocal((l) => l.filter((x) => x.id !== m.id)); });
  }, [send]);
  const erase = useCallback((ids: string[]) => {
    if (!ids.length) return;
    setGone((g) => new Set([...g, ...ids]));
    void send({ do: "erase", ids }).then((ok) => { if (!ok) setGone((g) => new Set([...g].filter((x) => !ids.includes(x)))); });
  }, [send]);
  return { peer, state, lost, send, board, pageMarks, mark, erase };
}
