import { Picture } from "@/components/steps/picture";
import { BRAND } from "@/content/brand";
import { covers, paperMinutes, stageOf, subjectInfo } from "@/content/school/info";
import { PAPER as T } from "@/content/school/text";
import type { Ask } from "@/content/school/types";
import type { Place } from "./store";

const LETTERS = ["A", "B", "C", "D", "E"];
const sheet = "mx-auto max-w-4xl rounded-xl bg-white p-6 text-ink-900 ring-1 ring-ink-100 sm:p-10 print:max-w-none print:rounded-none print:p-0 print:ring-0";

/** Room at the edges of every printed page, not only the first. Only on the page that shows a paper. */
const Margins = () => <style>{"@page { size: A4; margin: 13mm 12mm; }"}</style>;

function Head({ place, number, title }: { place: Place; number: number; title: string }) {
  const s = subjectInfo(place.subject);
  return (
    <header className="flex items-end justify-between gap-4 border-b-2 border-ink-900 pb-3">
      <div>
        <p className="text-sm font-semibold">{BRAND.name} · {stageOf(place.grade).code} · {T.covers(covers(place.grade, place.subject))}</p>
        <h2 className="text-2xl font-bold">{s.name}, Grade {place.grade}</h2>
      </div>
      <p className="text-right font-semibold">{T.paper(number)}<br /><span className="font-normal">{title}</span></p>
    </header>
  );
}

/** The question paper, laid out for A4. */
export function QuestionPaper({ place, number, asks }: { place: Place; number: number; asks: Ask[] }) {
  return (
    <article className={sheet}>
      <Margins />
      <Head place={place} number={number} title={T.questions} />
      <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <span className="flex min-w-60 flex-1 items-end gap-2 print:min-w-40">{T.name} <span className="flex-1 border-b border-ink-400" /></span>
        <span className="flex w-44 items-end gap-2">{T.date} <span className="flex-1 border-b border-ink-400" /></span>
        <span className="font-semibold">{T.mark} ____ / {asks.length}</span>
        <span className="font-semibold">{T.time(paperMinutes(place.grade))}</span>
      </div>
      <p className="mt-3 text-sm italic">{T.rules}</p>
      <ol className="mt-5 gap-10 text-[15px] leading-snug sm:columns-2 print:columns-2 print:text-[10pt]">
        {asks.map((a, i) => {
          const text = a.passage && a.passage.title !== asks[i - 1]?.passage?.title ? a.passage : null;
          const short = a.options.every((o) => o.length <= 14);
          return (
            <li key={a.key + i} className="mb-5" lang={a.lang}>
              {text && <div className="mb-3 break-inside-avoid rounded border border-ink-300 p-3"><p className="font-bold">{text.title}</p>{text.text.split(/\s\/{1,2}\s/).map((p, n) => <p key={n} className="mt-1">{p}</p>)}</div>}
              <div className="flex break-inside-avoid gap-2.5">
                <span className="w-6 shrink-0 text-right font-bold tabular-nums">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{a.q}</p>
                  {a.pic && <div className="my-2"><Picture pic={a.pic} small /></div>}
                  {a.show && <p className="my-1.5 text-lg font-bold print:text-[12pt]">{a.show}</p>}
                  <ul className={`mt-1.5 grid gap-x-4 gap-y-1 ${short ? "grid-cols-2" : ""}`}>
                    {a.options.map((o, n) => <li key={o} className="flex gap-2"><span className="font-semibold">{LETTERS[n]}</span><span className="min-w-0 break-words">{o}</span></li>)}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 border-t border-ink-200 pt-2 text-xs text-ink-600">{T.original}</p>
    </article>
  );
}

/** The answers on their own sheet, with the reasons. */
export function AnswerKey({ place, number, asks }: { place: Place; number: number; asks: Ask[] }) {
  return (
    <article className={sheet}>
      <Margins />
      <Head place={place} number={number} title={T.key} />
      <p className="mt-3 text-sm italic">{T.keyTitle}</p>
      <ol className="mt-4 grid grid-cols-5 border-l border-t border-ink-300 text-center sm:grid-cols-10 print:grid-cols-10">
        {asks.map((a, i) => <li key={i} className="border-b border-r border-ink-300 py-1.5 text-sm"><span className="text-ink-600">{i + 1}</span> <strong>{LETTERS[a.options.indexOf(a.right)]}</strong></li>)}
      </ol>
      <ol className="mt-6 gap-10 text-sm leading-snug sm:columns-2 print:columns-2 print:text-[9.5pt]">
        {asks.map((a, i) => (
          <li key={i} className="mb-3 flex break-inside-avoid gap-2.5" lang={a.lang}>
            <span className="w-6 shrink-0 text-right font-bold tabular-nums">{i + 1}</span>
            <span className="min-w-0"><strong>{LETTERS[a.options.indexOf(a.right)]}. {a.right}</strong><span className="block whitespace-pre-line text-ink-700">{a.why}</span></span>
          </li>
        ))}
      </ol>
      <p className="mt-6 border-t border-ink-200 pt-2 text-xs text-ink-600">{T.original}</p>
    </article>
  );
}
