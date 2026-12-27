import { ANSWER_LINES, worksheetMarks, type WorksheetBody } from "@/content/maker";
import { BRAND } from "@/content/brand";
import { Markdown } from "@/components/ui";

/** A worksheet laid out for the screen and for A4 paper. `answers` prints the answer sheet instead of the blank lines. */
export function WorksheetPaper({ title, subtitle, body, answers = false }: { title: string; subtitle: string; body: WorksheetBody; answers?: boolean }) {
  const starts = body.sections.map((_, s) => body.sections.slice(0, s).reduce((n, x) => n + x.items.length, 0));
  const total = worksheetMarks(body);
  return (
    <article className="rounded-xl border border-ink-100 bg-white p-5 text-[15px] leading-relaxed sm:p-10 print:border-0 print:p-0">
      <header className="border-b-2 border-ink-900 pb-3">
        <p className="text-xs text-ink-500">{subtitle}</p>
        <h1 className="text-2xl font-bold">{title}{answers && " · Answers"}</h1>
        {!answers && (
          <p className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="flex flex-1 items-end gap-2">Name <span className="min-w-32 flex-1 border-b border-ink-400" /></span>
            <span className="flex items-end gap-2">Date <span className="w-32 border-b border-ink-400" /></span>
            {total > 0 && <span>Marks: ____ / {total}</span>}
          </p>
        )}
      </header>
      {body.intro && <div className="mt-4"><Markdown>{body.intro}</Markdown></div>}
      {body.sections.map((s, si) => (
        <section key={si} className="mt-6">
          {s.title && <h2 className="text-lg font-bold">{s.title}</h2>}
          {s.instructions && <p className="text-sm italic text-ink-600">{s.instructions}</p>}
          <ol className="mt-3 space-y-5">
            {s.items.map((it, i) => (
              <li key={i} className="flex gap-3 break-inside-avoid">
                <span className="w-7 shrink-0 text-right font-semibold">{starts[si] + i + 1}.</span>
                <div className="min-w-0 flex-1">
                  <div className="flex gap-3">
                    <div className="min-w-0 flex-1"><Markdown>{it.prompt.replace(/_{3,}/g, "＿＿＿＿＿＿")}</Markdown></div>
                    {it.marks > 0 && <span className="shrink-0 text-sm text-ink-500">[{it.marks}]</span>}
                  </div>
                  {it.kind === "choice" && (
                    <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2 print:grid-cols-2">
                      {it.options.map((o, j) => <li key={j} className="flex items-start gap-2"><span className="mt-1 h-4 w-4 shrink-0 rounded-full border border-ink-500" /><span><b>{String.fromCharCode(65 + j)}</b>&ensp;{o}</span></li>)}
                    </ul>
                  )}
                  {it.kind === "truefalse" && !answers && <p className="mt-2 flex gap-6"><span>☐ True</span><span>☐ False</span></p>}
                  {answers ? (
                    <div className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-emerald-950 print:border print:border-ink-300 print:bg-white"><Markdown>{it.answer || "No answer written."}</Markdown></div>
                  ) : (
                    Array.from({ length: ANSWER_LINES[it.kind] }, (_, l) => <div key={l} className="h-8 border-b border-ink-300" />)
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
      <footer className="mt-8 text-center text-xs text-ink-400">Made with {BRAND.name} · {BRAND.domain}</footer>
    </article>
  );
}
