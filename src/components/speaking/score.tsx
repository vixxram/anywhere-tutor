import { BANDS, CRITERIA, SPEAK_TEXT as T, type SpeakScores } from "@/content/speaking";

export function ScoreCard({ scores }: { scores: SpeakScores }) {
  const total = Object.values(scores).reduce((n, x) => n + x, 0);
  return (
    <div>
      <p className="font-semibold">{T.score}: <span className="text-2xl font-bold">{total}</span> / {CRITERIA.length * 5}</p>
      <ul className="mt-2 space-y-2 text-sm">
        {CRITERIA.map((c) => <li key={c.id} className="grid grid-cols-[7rem_1fr_2rem] items-center gap-3"><span>{c.label}</span><span className="h-2 overflow-hidden rounded-full bg-ink-100"><span className="block h-full rounded-full bg-brand-600" style={{ width: `${scores[c.id] * 20}%` }} /></span><strong title={BANDS[Math.floor(scores[c.id])]} className="text-right tabular-nums">{scores[c.id]}</strong></li>)}
      </ul>
    </div>
  );
}
