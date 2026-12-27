import { clockText } from "@/content/videos";
import { SPEAK_TEXT as T } from "@/content/speaking";

const FILLERS: Record<string, string[]> = { en: ["um", "uh", "er", "erm", "like", "basically", "actually", "so"], fr: ["euh", "bah", "ben", "donc", "voilà", "genre", "alors"] };
const SMALL = new Set("the a an and or but of to in on at for with is are was were be been i you he she it we they my your his her its our their this that not do does did have has had as so if then there what which who when le la les un une des et ou mais de du au aux dans sur pour avec est sont était je tu il elle on nous vous ils elles mon ma mes ton ta tes son sa ses ce cet cette ces que qui ne pas plus se en y a ai as avez ont c'est j'ai d l qu".split(" "));

/** Facts counted from the recording and the written version, shown straight away. */
export function speechStats(text: string, seconds: number, language: string) {
  const words = text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? [];
  const count = new Map<string, number>();
  for (const w of words) count.set(w, (count.get(w) ?? 0) + 1);
  const fill = FILLERS[language.slice(0, 2)] ?? [];
  return {
    words: words.length, pace: seconds > 0 ? Math.round((words.length / seconds) * 60) : 0,
    fillers: fill.filter((f) => (count.get(f) ?? 0) >= 3).map((f) => `${f} (${count.get(f)})`),
    repeated: [...count].filter(([w, n]) => n >= 4 && w.length > 3 && !SMALL.has(w) && !fill.includes(w)).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([w, n]) => `${w} (${n})`),
  };
}

export function SpeechStats({ text, seconds, max, language }: { text: string; seconds: number; max: number; language: string }) {
  const s = speechStats(text, seconds, language);
  const Box = (label: string, value: string, note: string) => <div className="rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-600">{label}</p><p className="text-xl font-bold tabular-nums">{value}</p><p className="text-xs text-ink-600">{note}</p></div>;
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        {Box(T.time, clockText(seconds), T.timeOf(clockText(max)))}
        {s.words > 0 && Box(T.words, String(s.words), "")}
        {s.words > 0 && Box(T.pace, String(s.pace), s.pace < 85 ? T.paceSlow : s.pace > 175 ? T.paceFast : T.paceGood)}
      </div>
      {(s.repeated.length > 0 || s.fillers.length > 0) && <p className="text-sm text-ink-700">{s.repeated.length > 0 && <>{T.repeated}: {s.repeated.join(", ")}. </>}{s.fillers.length > 0 && <>{T.fillers}: {s.fillers.join(", ")}.</>}</p>}
    </div>
  );
}
