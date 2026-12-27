import { formatMoney } from "@/lib/billing";
import type { PayMonth } from "@/lib/pay";
import { formatWhen } from "@/lib/time";
import { PAY_TEXT as T } from "@/content/booking";

export const monthName = (m: string) => new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
export const hoursText = (min: number) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;

/** The lessons and amounts of one tutor's month. */
export function PayLines({ p }: { p: PayMonth }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-ink-200 text-left text-xs text-ink-500"><th className="py-2 pr-3 font-medium">When</th><th className="py-2 pr-3 font-medium">Lesson</th><th className="py-2 pr-3 text-right font-medium">Minutes</th>{p.basis === "student" && <th className="py-2 pr-3 text-right font-medium">Present</th>}<th className="py-2 text-right font-medium">Amount</th></tr></thead>
        <tbody className="divide-y divide-ink-100">
          {p.lines.map((l, i) => <tr key={i}><td className="whitespace-nowrap py-2 pr-3">{formatWhen(l.at)}</td><td className="py-2 pr-3">{l.what}</td><td className="py-2 pr-3 text-right tabular-nums">{l.minutes}</td>{p.basis === "student" && <td className="py-2 pr-3 text-right tabular-nums">{l.learners}</td>}<td className="whitespace-nowrap py-2 text-right tabular-nums">{formatMoney(l.cents)}</td></tr>)}
          {p.adjustments.map((a) => <tr key={`a${a.id}`}><td /><td className="py-2 pr-3" colSpan={p.basis === "student" ? 3 : 2}>{a.note}</td><td className="whitespace-nowrap py-2 text-right tabular-nums">{formatMoney(a.cents)}</td></tr>)}
        </tbody>
        <tfoot><tr className="border-t-2 border-ink-900 font-bold"><td className="py-2" colSpan={2}>Total</td><td className="py-2 pr-3 text-right tabular-nums">{p.minutes}</td>{p.basis === "student" && <td />}<td className="whitespace-nowrap py-2 text-right tabular-nums">{formatMoney(p.total)}</td></tr></tfoot>
      </table>
      {p.basis && <p className="mt-2 text-xs text-ink-500">{T.rate}: {formatMoney(p.rate)} {T.basis[p.basis]}</p>}
    </div>
  );
}
