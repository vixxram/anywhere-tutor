import { Icon } from "@/components/icons";
import { ACCA_LINKS, isAccaPaper, PAPERS, type PaperId } from "@/content/acca/info";
import { PAST } from "@/content/acca/text";
import { PaperCode } from "./bits";

/** The exam bodies' own pages, the learner's papers first, and how to use a past paper. */
export function PastPapers({ first }: { first: PaperId[] }) {
  const papers = [...PAPERS.filter((p) => first.includes(p.id)), ...PAPERS.filter((p) => !first.includes(p.id))];
  return (
    <div className="space-y-10">
      <p className="-mt-4 max-w-2xl text-ink-600">{PAST.text}</p>
      <ul className="grid gap-3 lg:grid-cols-2">
        {papers.map((p) => (
          <li key={p.id}>
            <a href={p.past.href} target="_blank" rel="noreferrer" className="flex min-h-18 items-center gap-3 rounded-xl border border-ink-100 bg-white p-3 hover:border-blue-300">
              <PaperCode code={p.code} level={p.level} />
              <span className="min-w-0 flex-1"><span className="block font-semibold">{p.name}</span><span className="text-sm text-ink-500">{p.past.label}.{p.old ? ` Once called ${p.old}.` : ""}</span></span>
              <Icon name="arrow" className="h-4 w-4 shrink-0 -rotate-45 text-ink-400" />
            </a>
          </li>
        ))}
      </ul>
      <p className="text-sm text-ink-600">{PAST.rules}</p>
      {first.some(isAccaPaper) && <section className="rounded-xl bg-blue-50 p-5">
        <a href={ACCA_LINKS.practice} target="_blank" rel="noreferrer" className="font-semibold text-blue-800 underline">{PAST.practice}</a>
        <p className="mt-1 text-ink-700">{PAST.practiceText}</p>
      </section>}
      <section>
        <h2 className="text-lg font-semibold">{PAST.how}</h2>
        <ol className="mt-4 grid gap-5 sm:grid-cols-2">
          {PAST.steps.map((s, i) => (
            <li key={s.t} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-white">{i + 1}</span>
              <span><span className="block font-semibold">{s.t}</span><span className="text-ink-600">{s.d}</span></span>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="text-lg font-semibold">{PAST.why}</h2>
        <p className="mt-2 max-w-2xl text-ink-600">{PAST.whyText} <a href={ACCA_LINKS.copyright} target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline">{PAST.copyright}</a></p>
      </section>
    </div>
  );
}
