import { levelName } from "@/content/steps/levels";
import { STEPS_NAMES } from "@/content/steps/look";
import { PRINT_TEXT as T } from "@/content/steps/parent-text";
import { ABACUS_TEXT, KIND_TEXT } from "@/content/steps/text";
import type { Sheet } from "@/content/steps/engine";
import type { Question } from "@/content/steps/types";
import { AbacusFrame, Column } from "./abacus-frame";
import { Picture } from "./picture";

const line = <span className="inline-block w-36 border-b-2 border-ink-400 align-bottom">&nbsp;</span>;

function PaperQuestion({ q, n }: { q: Question; n: number }) {
  return (
    <li className="break-inside-avoid border-b border-ink-100 py-3">
      <p className="text-sm"><b>{n}.</b> {q.p} {q.hear ? <span className="text-ink-500">{T.listenHere}</span> : null}</p>
      {q.pic && <div className="my-2 w-fit"><Picture pic={q.pic} small /></div>}
      {q.kind === "trace" ? (
        <p className="py-2 text-8xl font-bold tracking-[0.3em] text-ink-200">{q.a}{q.a}{q.a}</p>
      ) : q.show ? <p className="my-1 text-xl font-semibold">{q.show}</p> : null}
      {q.flash && n === 1 && <p className="text-xs text-ink-500">{ABACUS_TEXT.flashed}</p>}
      {(q.col || q.kind === "beads") && (
        <div className="my-2 flex flex-wrap items-center gap-x-8 gap-y-2">
          {q.col && <div className="w-fit"><Column col={q.col} small /></div>}
          {q.kind === "beads" && <div className="w-fit"><p className="mb-1 text-xs text-ink-500">{ABACUS_TEXT.drawBeads}</p><AbacusFrame digits={Array(q.rods ?? 2).fill(0)} blank /></div>}
        </div>
      )}
      {q.kind === "choice" && <p className="mt-1 flex flex-wrap gap-x-6 gap-y-1">{q.options!.map((o) => <span key={o}><span aria-hidden>◯</span> {o}</span>)}</p>}
      {q.kind === "tiles" && <p className="mt-1 flex flex-wrap items-center gap-2">{q.tiles!.map((t, i) => <span key={i} className="rounded border border-ink-300 px-2 py-0.5">{t}</span>)}</p>}
      {q.kind === "tiles" && <p className="mt-4 border-b-2 border-ink-300">&nbsp;</p>}
      {q.kind === "type" && <p className="mt-2 text-right">{line}</p>}
      {q.kind === "match" && (
        <div className="mt-2 grid grid-cols-2 gap-x-16 gap-y-2">
          {q.pairs!.map(([l], i) => [<p key={`l${i}`} className="border-b border-dotted border-ink-300 pb-1 text-right">{l} <span aria-hidden>●</span></p>, <p key={`r${i}`} className="border-b border-dotted border-ink-300 pb-1"><span aria-hidden>●</span> {q.options![i]}</p>])}
        </div>
      )}
      {q.kind === "sort" && (
        <ul className="mt-2 space-y-1">
          {q.cards!.map((c, i) => <li key={i} className="flex flex-wrap justify-between gap-x-6 border-b border-dotted border-ink-300 pb-1"><span>{c.t}</span><span className="whitespace-nowrap"><span aria-hidden>◯</span> {q.bins![0]} &nbsp; <span aria-hidden>◯</span> {q.bins![1]}</span></li>)}
        </ul>
      )}
    </li>
  );
}

/** A worksheet laid out for paper. */
export function PaperSheet({ sheet, name, first }: { sheet: Sheet; name: string; first: boolean }) {
  return (
    <article lang={sheet.lang} className={`rounded-xl bg-white p-6 ring-1 ring-ink-100 print:p-0 print:ring-0 ${first ? "" : "print:break-before-page"}`}>
      <header lang="en" className="mb-3 border-b-4 border-ink-900 pb-3">
        <p className="text-sm font-semibold">NuLekol Prof Lakaz · {STEPS_NAMES[sheet.subject]} · {levelName(sheet.subject, sheet.level)} · {KIND_TEXT[sheet.kind].name}</p>
        <h2 className="text-xl font-bold">{sheet.title}</h2>
        <p className="mt-2 flex flex-wrap gap-x-6 text-sm"><span>{T.name}: {name || "____________"}</span><span>{T.date}: ____________</span><span>{T.start}: ______</span><span>{T.finish}: ______</span><span>{T.score}: ____ / {sheet.questions.length}</span></p>
      </header>
      {sheet.intro.text && <p lang="en" className="mb-3 rounded border border-ink-300 p-3 text-sm">{sheet.intro.text}</p>}
      {sheet.intro.examples.map((q, i) => (
        <div key={i} lang="en" className="mb-2 rounded border border-ink-200 p-3 text-sm">
          <b>{T.example} {i + 1}.</b> {q.p} {q.pic && <Picture pic={q.pic} small />} {q.show && <b>{q.show}</b>} <span className="block">{q.how}</span>
        </div>
      ))}
      {sheet.intro.words.length > 0 && <p className="mb-3 rounded border border-ink-300 p-3 text-sm"><b lang="en">{T.words}: </b>{sheet.intro.words.map((w) => `${w.w} (${w.m})`).join(" · ")}</p>}
      {sheet.passage && (
        <div className="mb-3 rounded border border-ink-300 p-4">
          <p className="mb-1 font-bold">{sheet.passage.title}</p>
          {sheet.passage.text.split(/\s\/{1,2}\s/).map((l, i) => <p key={i} className="leading-relaxed">{l}</p>)}
        </div>
      )}
      <ol className={sheet.subject === "abacus" || sheet.questions.every((q) => !q.pic && q.p.length < 60 && (q.options ?? []).join("").length < 45 && q.kind !== "tiles" && q.kind !== "match" && q.kind !== "sort" && q.kind !== "beads") ? "gap-x-8 sm:columns-2" : ""}>
        {sheet.questions.map((q, i) => <PaperQuestion key={i} q={q} n={i + 1} />)}
      </ol>
    </article>
  );
}

/** What the parent needs to mark the sheets, and what to read aloud. */
export function AnswerPage({ sheets }: { sheets: Sheet[] }) {
  return (
    <section className="rounded-xl bg-white p-6 text-sm ring-1 ring-ink-100 print:break-before-page print:p-0 print:ring-0">
      <h2 className="mb-4 text-xl font-bold">{T.answers}</h2>
      {sheets.map((s, si) => (
        <div key={si} className="mb-5 break-inside-avoid">
          <p className="font-semibold">{si + 1}. {STEPS_NAMES[s.subject]}: {s.title} ({KIND_TEXT[s.kind].name})</p>
          <ol className="mt-1 gap-x-8 sm:columns-2">
            {s.questions.map((q, i) => (
              <li key={i} lang={s.lang} className="break-inside-avoid">{i + 1}. <b className="whitespace-pre-line">{q.kind === "match" || q.kind === "sort" ? `\n${q.a}` : q.a}</b>{q.hear && <span className="text-ink-600"> · <span lang="en">{T.readAloud}</span>: &ldquo;{q.hear.text}&rdquo;</span>}</li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
