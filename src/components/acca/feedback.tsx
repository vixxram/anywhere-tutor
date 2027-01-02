import { isPaper, studyPath } from "@/content/acca/info";
import { QUIZ } from "@/content/acca/text";
import type { Ask } from "@/content/acca/types";

/** One line of a lesson's notes: **bold** and *italic* only. */
function NoteLine({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : part.startsWith("*") && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}

/** What went wrong and what to remember: both answers, the reason, the line of the lesson behind it, and the way to the lesson. */
export function Feedback({ ask, picked, lesson = true }: { ask: Pick<Ask, "key" | "unit" | "unitTitle" | "right" | "why" | "rule">; picked: string | null; lesson?: boolean }) {
  const title = "text-sm font-semibold text-ink-600";
  const paper = ask.key.split(".")[0];
  return (
    <dl className="mt-3 space-y-3 leading-relaxed">
      {picked !== null && picked !== ask.right && <div><dt className={title}>{QUIZ.yours}</dt><dd className="break-words text-red-800">{picked}</dd></div>}
      <div><dt className={title}>{QUIZ.correct}</dt><dd className="break-words font-semibold text-emerald-800">{ask.right}</dd></div>
      <div><dt className={title}>{QUIZ.why}</dt><dd>{ask.why}</dd></div>
      {ask.rule && <div className="rounded-lg bg-white/70 p-3 ring-1 ring-ink-200"><dt className={title}>{QUIZ.rule}: {ask.unitTitle}</dt><dd className="mt-1"><NoteLine text={ask.rule} /></dd></div>}
      {lesson && isPaper(paper) && <div><a href={studyPath(paper, ask.unit)} target="_blank" rel="noopener" className="inline-block py-1 text-sm font-semibold text-blue-800 underline">{QUIZ.lessonTab}</a></div>}
    </dl>
  );
}
