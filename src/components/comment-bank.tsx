"use client";
import { useRef } from "react";

/**
 * A textarea with the tutor's saved comments as one-tap chips above it
 * (like Turnitin QuickMarks). Tapping a chip adds the comment at the cursor.
 */
export function CommentBankField({ comments, ...props }: { comments: { id: number; body: string }[] } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const insert = (text: string) => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const before = el.value.slice(0, start);
    const sep = before && !/\s$/.test(before) ? " " : "";
    el.value = `${before}${sep}${text}${el.value.slice(end)}`;
    const at = before.length + sep.length + text.length;
    el.focus();
    el.setSelectionRange(at, at);
  };
  return (
    <div className="space-y-2">
      {comments.length > 0 && (
        <div className="flex max-h-32 flex-wrap gap-1.5 overflow-y-auto" aria-label="Saved comments">
          {comments.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => insert(c.body)}
              title={c.body}
              className="max-w-full truncate rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-xs text-brand-800 hover:bg-brand-100"
            >
              + {c.body.length > 60 ? `${c.body.slice(0, 60)}…` : c.body}
            </button>
          ))}
        </div>
      )}
      <textarea ref={ref} {...props} />
    </div>
  );
}
