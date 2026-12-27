import { filled } from "@/lib/sheet";
import type { WrittenAnswer } from "@/lib/acca-written";
import { WRITTEN } from "@/content/acca/written-text";
import { UnitNotes } from "../notes";

/** A learner's answer, to read. */
export function AnswerView({ answer }: { answer?: WrittenAnswer }) {
  const rows = answer ? filled(answer.sheet) : [];
  if (!answer?.text.trim() && !rows.length) return <p className="mt-2 text-ink-500">{WRITTEN.noAnswer}</p>;
  return (
    <div className="space-y-4 break-words">
      {answer?.text.trim() && <UnitNotes>{answer.text}</UnitNotes>}
      {rows.length > 0 && (
        <div className="overflow-x-auto">
          <table className="border-collapse text-sm">
            <tbody>{rows.map((r) => <tr key={r.row}>{r.cells.map((c, i) => <td key={i} title={c.formula ?? undefined} className={`h-8 min-w-16 border border-ink-200 px-2 py-1 ${c.number ? "text-right tabular-nums" : ""}`}>{c.text}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
