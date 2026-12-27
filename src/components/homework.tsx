import Link from "next/link";
import type { HomeworkRow } from "@/lib/data";
import { markHomeworkDone } from "@/app/actions";
import { CARRIED_TEXT, HOMEWORK_KINDS } from "@/content/learning";
import { daysUntil } from "@/lib/time";

/** Where to go to do a piece of homework. */
export function homeworkHref(a: Pick<HomeworkRow, "kind" | "ref_id" | "link">): string | null {
  if (a.link) return a.link;
  if (!a.ref_id) return null;
  return a.kind === "quiz" ? `/student/quizzes/${a.ref_id}` : a.kind === "question" ? `/student/questions/${a.ref_id}` : `/student/topics/${a.ref_id}`;
}

export function dueLabel(dueOn: string, done: boolean): { text: string; cls: string } {
  const days = daysUntil(dueOn);
  if (done) return { text: "Done", cls: "bg-emerald-100 text-emerald-800" };
  // Missed work moves forward: it is on today's list, not a growing pile of red.
  if (days < 0) return { text: CARRIED_TEXT.badge(dueOn), cls: "bg-sun-100 text-sun-700" };
  if (days === 0) return { text: "Due today", cls: "bg-sun-100 text-sun-700" };
  if (days === 1) return { text: "Due tomorrow", cls: "bg-sun-100 text-sun-700" };
  return { text: `Due ${dueOn}`, cls: "bg-ink-100 text-ink-700" };
}

export function HomeworkItem({ a, compact = false }: { a: HomeworkRow & { done: number }; compact?: boolean }) {
  const href = homeworkHref(a);
  const due = dueLabel(a.due_on, Boolean(a.done));
  const tickable = a.kind === "task" || a.kind === "topic";
  return (
    <div className="flex flex-wrap items-start gap-3 px-5 py-3">
      <div className="min-w-0 flex-1 text-sm">
        {href ? (
          <Link href={href} className={`font-medium hover:underline ${a.done ? "text-ink-500 line-through" : ""}`}>{a.title}</Link>
        ) : (
          <p className={`font-medium ${a.done ? "text-ink-500 line-through" : ""}`}>{a.title}</p>
        )}
        {!compact && (
          <p className="text-xs text-ink-500">{HOMEWORK_KINDS[a.kind].label} · {a.course_title}{a.classroom_name ? ` · ${a.classroom_name}` : ""}</p>
        )}
        {!compact && a.instructions && <p className="mt-1 whitespace-pre-wrap text-ink-700">{a.instructions}</p>}
        <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${due.cls}`}>{due.text}</span>
      </div>
      {tickable && !compact && (
        <form action={markHomeworkDone}>
          <input type="hidden" name="assignment_id" value={a.id} />
          <input type="hidden" name="done" value={a.done ? "0" : "1"} />
          <button className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${a.done ? "border border-ink-200 text-ink-700 hover:bg-ink-50" : "bg-brand-700 text-white hover:bg-brand-800"}`}>
            {a.done ? "Undo" : "Mark as done"}
          </button>
        </form>
      )}
    </div>
  );
}
