import type { Standing } from "@/content/games";
import { GAME_TEXT } from "@/content/games";

export function TimeBar({ closes, seconds }: { closes: number; seconds: number }) {
  const pct = Math.min(100, (closes / (seconds * 1000)) * 100);
  const s = Math.ceil(closes / 1000);
  return (
    <div className="flex items-center gap-3">
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-ink-100" aria-hidden><div className={`h-full rounded-full ${s <= 5 ? "bg-red-600" : "bg-brand-500"}`} style={{ width: `${pct}%` }} /></div>
      <span role="timer" className={`w-10 text-right text-xl font-bold tabular-nums ${s <= 5 ? "text-red-700" : ""}`}>{s}</span>
    </div>
  );
}

export function Scoreboard({ rows, names = false, me, big = false }: { rows: Standing[]; names?: boolean; me?: number; big?: boolean }) {
  const best = Math.max(1, ...rows.map((r) => r.score));
  return (
    <ol className="space-y-2">
      {rows.map((r) => (
        <li key={r.id} className={`relative overflow-hidden rounded-xl border ${r.id === me ? "border-brand-500 bg-brand-50" : "border-ink-100 bg-white"} ${big ? "text-lg" : "text-sm"}`}>
          <span aria-hidden className="absolute inset-y-0 left-0 bg-brand-100/70 transition-all" style={{ width: `${(r.score / best) * 100}%` }} />
          <span className="relative flex items-center gap-3 px-4 py-2.5">
            <span className="w-7 font-bold tabular-nums">{r.place <= 3 ? ["🥇", "🥈", "🥉"][r.place - 1] : r.place}</span>
            <span className="min-w-0 flex-1 truncate font-semibold">{r.nickname}{names && r.real && <span className="font-normal text-ink-600"> · {r.real}</span>}</span>
            {r.gained ? <span className="text-xs font-semibold text-emerald-700">+{r.gained}</span> : null}
            <span className="font-bold tabular-nums">{r.score.toLocaleString("en-GB")}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** First three, tallest in the middle. */
export function Podium({ top }: { top: Standing[] }) {
  const [first, second, third] = top.filter((s) => s.score > 0);
  const three = [second, first, third];
  const h = ["h-24", "h-36", "h-16"];
  return (
    <div>
      <h2 className="text-center text-2xl font-bold">{GAME_TEXT.winners} 🎉</h2>
      <div className="mx-auto mt-6 grid max-w-lg grid-cols-3 items-end gap-2 sm:gap-4">
        {three.map((s, i) => s ? (
          <div key={s.id} className="text-center">
            <p className="text-3xl" aria-hidden>{["🥇", "🥈", "🥉"][s.place - 1] ?? "⭐"}</p>
            <p className="break-words text-sm font-bold sm:text-base">{s.nickname}</p>
            <p className="text-sm tabular-nums text-ink-600">{s.score.toLocaleString("en-GB")}</p>
            <div className={`mt-2 flex ${h[i]} items-center justify-center rounded-t-xl text-3xl font-black text-white ${["bg-ink-400", "bg-sun-500", "bg-[#a8652e]"][i]}`}>{s.place}</div>
          </div>
        ) : <span key={i} />)}
      </div>
    </div>
  );
}
