"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { cellKey, colName, COLS, MAX_ROWS, results, type Sheet } from "@/lib/sheet";
import { WRITTEN } from "@/content/acca/written-text";

const at = (key: string) => [key.charCodeAt(0) - 65, Number(key.slice(1)) - 1] as const;

/** The spreadsheet of an answer. One cell is picked at a time; it is edited in place or in the bar. */
export function Grid({ value, onChange }: { value: Sheet; onChange: (s: Sheet) => void }) {
  const [rows, setRows] = useState(() => Math.min(MAX_ROWS, Math.max(15, ...Object.keys(value).map((k) => at(k)[1] + 3))));
  const [cell, setCell] = useState("A1");
  const [editing, setEditing] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const shown = results(value);
  const set = (key: string, text: string) => {
    const next = { ...value };
    if (text) next[key] = text.slice(0, 300); else delete next[key];
    onChange(next);
  };
  const pick = (key: string) => {
    // At once, so that fast typing lands in the new cell.
    flushSync(() => { setCell(key); setEditing(false); });
    wrap.current?.querySelector<HTMLElement>(`[data-cell="${key}"]`)?.focus();
  };
  const move = (c: number, r: number) => {
    const [x, y] = at(cell);
    pick(cellKey(Math.min(COLS - 1, Math.max(0, x + c)), Math.min(rows - 1, Math.max(0, y + r))));
  };
  const onCellKey = (e: React.KeyboardEvent) => {
    const step: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], Enter: [0, 1] };
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (step[e.key]) { e.preventDefault(); move(...step[e.key]); }
    else if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); set(cell, ""); }
    else if (e.key === "F2") { e.preventDefault(); setEditing(true); }
    else if (e.key.length === 1) { e.preventDefault(); set(cell, e.key); setEditing(true); }
  };
  const onEditKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") { e.preventDefault(); move(0, 1); }
    else if (e.key === "Tab") { e.preventDefault(); move(e.shiftKey ? -1 : 1, 0); }
    else if (e.key === "Escape") { e.preventDefault(); pick(cell); }
  };
  // Rows copied from another table fill the cells to the right and below.
  const onPaste = (e: React.ClipboardEvent) => {
    if (editing) return;
    e.preventDefault();
    const [x, y] = at(cell), next = { ...value };
    e.clipboardData.getData("text/plain").replace(/\r?\n$/, "").split(/\r?\n/).forEach((line, r) => line.split("\t").forEach((t, c) => {
      if (x + c < COLS && y + r < rows && t.trim()) next[cellKey(x + c, y + r)] = t.trim().slice(0, 300);
    }));
    onChange(next);
  };
  return (
    <div className="overflow-hidden rounded-xl border border-ink-200 bg-white">
      <label className="flex items-center gap-2 border-b border-ink-100 bg-ink-50 p-1.5">
        <span className="w-10 text-center text-sm font-bold text-ink-700">{cell}</span>
        <input value={value[cell] ?? ""} onChange={(e) => set(cell, e.target.value)} onKeyDown={onEditKey} aria-label={`${WRITTEN.cell} ${cell}`} autoCapitalize="off" autoCorrect="off" spellCheck={false} className="min-h-11 min-w-0 flex-1 rounded-lg border border-ink-200 bg-white px-3 font-mono text-base" />
      </label>
      <div ref={wrap} className="max-h-[28rem] overflow-auto" onPaste={onPaste}>
        <table className="border-separate border-spacing-0 text-sm" role="grid" aria-label={WRITTEN.sheet}>
          <thead><tr><th className="sticky left-0 top-0 z-20 w-9 border-b border-r border-ink-200 bg-ink-100" />{Array.from({ length: COLS }, (_, c) => <th key={c} scope="col" className="sticky top-0 z-10 border-b border-r border-ink-200 bg-ink-100 py-1 font-medium text-ink-600">{colName(c)}</th>)}</tr></thead>
          <tbody>
            {Array.from({ length: rows }, (_, r) => (
              <tr key={r}>
                <th scope="row" className="sticky left-0 z-10 w-9 border-b border-r border-ink-200 bg-ink-100 text-center font-medium text-ink-600">{r + 1}</th>
                {Array.from({ length: COLS }, (_, c) => {
                  const key = cellKey(c, r), v = shown[key], on = key === cell;
                  return (
                    <td key={key} data-cell={key} role="gridcell" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => { if (!(on && editing)) pick(key); }} onDoubleClick={() => setEditing(true)} onKeyDown={on && !editing ? onCellKey : undefined}
                      className={`h-9 border-b border-r border-ink-200 p-0 ${c === 0 ? "min-w-40" : "min-w-24"} ${on ? "outline-2 -outline-offset-2 outline-blue-700" : "outline-none"}`}>
                      {on && editing
                        ? <input autoFocus value={value[key] ?? ""} onChange={(e) => set(key, e.target.value)} onKeyDown={onEditKey} aria-label={`${WRITTEN.cell} ${key}`} className="h-9 w-full px-2 font-mono outline-none" />
                        : <span className={`block truncate px-2 ${v?.number ? "text-right tabular-nums" : ""} ${v?.error ? "font-medium text-red-700" : ""}`}>{v?.text}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 px-3 py-2 text-sm text-ink-600">
        <p className="min-w-0 flex-1">{WRITTEN.sheetHelp}</p>
        {rows < MAX_ROWS && <button type="button" onClick={() => setRows(Math.min(MAX_ROWS, rows + 10))} className="min-h-10 font-medium text-blue-800 underline">{WRITTEN.moreRows}</button>}
      </div>
    </div>
  );
}
