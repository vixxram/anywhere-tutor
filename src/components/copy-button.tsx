"use client";
import { useState } from "react";

export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button" aria-label={`${label}: ${text}`}
      onClick={() => navigator.clipboard.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }).catch(() => {})}
      className="min-h-10 rounded-lg border border-ink-200 bg-white px-3 text-sm font-semibold hover:bg-ink-50"
    >{copied ? done : label}</button>
  );
}
