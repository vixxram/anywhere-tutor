"use client";
import { useEffect, useRef, useState } from "react";
import { WRITTEN } from "@/content/acca/written-text";
import { countWords, toHtml, toMarkdown } from "./rich";

const BUTTONS: { cmd: string; value?: string; label: string; show: string }[] = [
  { cmd: "bold", label: "Bold", show: "B" },
  { cmd: "formatBlock", value: "h3", label: "Heading", show: "H" },
  { cmd: "formatBlock", value: "div", label: "Normal text", show: "¶" },
  { cmd: "insertUnorderedList", label: "Bullet points", show: "•" },
  { cmd: "insertOrderedList", label: "Numbered points", show: "1." },
  { cmd: "undo", label: "Undo", show: "↶" },
  { cmd: "redo", label: "Redo", show: "↷" },
];

/** A small word processor: bold, headings and lists, like the one in the exam. */
export function Editor({ value, label, onChange }: { value: string; label: string; onChange: (md: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(value);
  const [words, setWords] = useState(() => countWords(value));
  useEffect(() => {
    if (box.current) box.current.innerHTML = toHtml(first.current);
    document.execCommand("defaultParagraphSeparator", false, "div");
  }, []);
  const changed = () => {
    if (!box.current) return;
    const md = toMarkdown(box.current);
    setWords(countWords(md));
    onChange(md);
  };
  const press = (cmd: string, v?: string) => {
    box.current?.focus();
    document.execCommand(cmd, false, v);
    changed();
  };
  return (
    <div className="overflow-hidden rounded-xl border border-ink-200 bg-white focus-within:border-blue-700">
      <div className="flex flex-wrap items-center gap-1 border-b border-ink-100 bg-ink-50 p-1" role="toolbar" aria-label={WRITTEN.text}>
        {BUTTONS.map((b) => (
          <button key={b.label} type="button" aria-label={b.label} title={b.label} onPointerDown={(e) => e.preventDefault()} onClick={() => press(b.cmd, b.value)} className="h-10 min-w-10 rounded-lg px-2 font-bold text-ink-700 hover:bg-white">{b.show}</button>
        ))}
        <span className="ml-auto pr-2 text-sm tabular-nums text-ink-500">{WRITTEN.words(words)}</span>
      </div>
      <div
        ref={box} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={label} spellCheck={false}
        onInput={changed} onBlur={changed}
        onPaste={(e) => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); }}
        onDrop={(e) => e.preventDefault()}
        className="min-h-72 p-4 text-base leading-relaxed outline-none [&_h3]:mt-3 [&_h3]:text-lg [&_h3]:font-bold [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-6"
      />
    </div>
  );
}
