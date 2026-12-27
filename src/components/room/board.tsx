"use client";
import { useEffect, useRef, useState } from "react";
import { BOARD, ROOM_TEXT as T, type Background, type Mark, type Tool } from "@/content/room";
import { drawBoard, drawMark, TEXT_SIZE, touches } from "./draw";

let count = 0;
export const newId = (peer: string) => `${peer}-${Date.now().toString(36)}-${count++}`;

/** The board on this screen. Drawing works with a finger, a mouse or a pen. */
export function Board({ canvas, marks, bg, page, tool, colour, width, canDraw, zoom, peer, onMark, onErase }: {
  canvas: React.RefObject<HTMLCanvasElement | null>; marks: Mark[]; bg: Background; page: number; tool: Tool; colour: string; width: number; canDraw: boolean; zoom: number; peer: string;
  onMark: (m: Mark) => void; onErase: (ids: string[]) => void;
}) {
  const base = useRef<HTMLCanvasElement | null>(null);
  const now = useRef<Mark | null>(null);
  const rubbed = useRef<Set<string> | null>(null);
  const penSeen = useRef(false);
  const [typing, setTyping] = useState<{ x: number; y: number } | null>(null);
  const [again, setAgain] = useState(0);

  const paint = () => {
    const c = canvas.current?.getContext("2d");
    if (!c || !base.current) return;
    c.drawImage(base.current, 0, 0);
    if (now.current) drawMark(c, now.current);
  };
  useEffect(() => {
    base.current ??= Object.assign(document.createElement("canvas"), { width: BOARD.w, height: BOARD.h });
    drawBoard(base.current.getContext("2d")!, marks, bg, () => setAgain((n) => n + 1));
    paint();
  });

  const spot = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * BOARD.w, ((e.clientY - r.top) / r.height) * BOARD.h];
  };
  const rub = (x: number, y: number) => {
    const hit = marks.filter((m) => !rubbed.current!.has(m.id) && touches(m, x, y)).map((m) => m.id);
    hit.forEach((id) => rubbed.current!.add(id));
    onErase(hit);
  };
  const drawing = canDraw && tool !== "move";
  return (
    <div className="h-full w-full overflow-auto overscroll-contain rounded-xl bg-ink-200" data-again={again}>
      <div className="relative mx-auto [container-type:inline-size]" style={{ width: zoom === 1 ? "min(100%, 160vh)" : `${zoom * 100}%`, aspectRatio: `${BOARD.w} / ${BOARD.h}` }}>
        <canvas
          ref={canvas} width={BOARD.w} height={BOARD.h} aria-label="Whiteboard"
          className={`block h-full w-full bg-white ${drawing ? "touch-none" : ""} ${drawing ? (tool === "text" ? "cursor-text" : "cursor-crosshair") : ""}`}
          onPointerDown={(e) => {
            if (e.pointerType === "pen") penSeen.current = true;
            // With a pen in use, the resting hand does not draw.
            if (!drawing || !e.isPrimary || e.button > 0 || (penSeen.current && e.pointerType === "touch")) return;
            const [x, y] = spot(e);
            if (tool === "text") return;
            e.currentTarget.setPointerCapture(e.pointerId);
            if (tool === "eraser") { rubbed.current = new Set(); return rub(x, y); }
            now.current = { id: newId(peer), page, t: tool as Mark["t"], c: colour, w: width, p: tool === "pen" || tool === "marker" ? [x, y] : [x, y, x, y] };
            paint();
          }}
          // On the click, not the press: the press would take the focus away from the new text box.
          onClick={(e) => { if (!drawing || tool !== "text") return; const [x, y] = spot(e); setTyping({ x, y }); }}
          onPointerMove={(e) => {
            if (rubbed.current) { const [x, y] = spot(e); return rub(x, y); }
            const m = now.current;
            if (!m) return;
            if (m.t === "pen" || m.t === "marker") {
              for (const q of e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]) {
                const [x, y] = spot(q);
                if (m.p.length < 3990 && Math.hypot(x - m.p[m.p.length - 2], y - m.p[m.p.length - 1]) > 3) m.p.push(x, y);
              }
            } else [m.p[2], m.p[3]] = spot(e);
            paint();
          }}
          onPointerUp={() => {
            rubbed.current = null;
            const m = now.current;
            now.current = null;
            if (!m) return;
            const shape = m.t !== "pen" && m.t !== "marker";
            if (shape && Math.hypot(m.p[2] - m.p[0], m.p[3] - m.p[1]) < 8) return paint();
            onMark({ ...m, p: m.p.map(Math.round) });
          }}
          onPointerCancel={() => { rubbed.current = null; now.current = null; paint(); }}
        />
        {typing && (
          <textarea
            autoFocus aria-label={T.textHint} placeholder={T.textHint} rows={2} maxLength={500}
            onBlur={(e) => { const s = e.target.value.trim(); if (s) onMark({ id: newId(peer), page, t: "text", c: colour, p: [Math.round(typing.x), Math.round(typing.y)], s }); setTyping(null); }}
            onKeyDown={(e) => { if (e.key === "Escape") setTyping(null); }}
            className="absolute z-10 min-w-48 resize rounded border-2 border-brand-500 bg-white/95 p-1 font-semibold leading-tight"
            style={{ left: `${Math.min(70, (typing.x / BOARD.w) * 100)}%`, top: `${(typing.y / BOARD.h) * 100}%`, color: colour, fontSize: `max(16px, ${((TEXT_SIZE / BOARD.w) * 100).toFixed(2)}cqw)` }}
          />
        )}
      </div>
    </div>
  );
}
