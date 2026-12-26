import { levelName } from "@/content/steps/levels";
import { STEPS_NAMES } from "@/content/steps/look";
import { PACK_TEXT as T } from "@/content/steps/parent-text";
import { isPicture } from "@/content/steps/mark";
import type { Pack, PackItem, PackPage } from "@/content/steps/pack";
import type { StepsSubject } from "@/content/steps/types";
import { Picture } from "./picture";

// Hollow letters and numbers: a path to trace inside, then colour in. Prints on any printer.
const hollow = { color: "transparent", WebkitTextStroke: "2px #7b8794" } as const;

/** `tight`: in a small square, a sum that is already written in figures goes without its picture. */
function Item({ item, big = false, tight = false }: { item: PackItem; big?: boolean; tight?: boolean }) {
  const pic = tight && /\d.*=/.test(item.text) ? undefined : item.pic;
  return (
    <span className="flex flex-col items-center gap-1 text-center">
      {pic && <Picture pic={pic} small />}
      <span className={`font-bold ${isPicture(item.text) ? "text-4xl" : big ? (item.text.length > 60 ? "text-sm" : item.text.length > 24 ? "text-base" : "text-xl") : item.text.length > 24 ? "text-xs leading-tight" : "text-sm"}`}>{item.text}</span>
    </span>
  );
}
const partner = (s: string) => <span className={`font-bold ${isPicture(s) ? "text-4xl" : s.length > 24 ? "text-base" : "text-xl"}`}>{s}</span>;

function Body({ page }: { page: PackPage }) {
  switch (page.k) {
    case "trace":
      return (
        <div lang={page.lang} className="space-y-1">
          {page.rows.map((g, i) => (
            <p key={i} className={`flex items-end gap-6 overflow-hidden whitespace-nowrap border-b-2 border-dotted border-ink-300 font-bold leading-none ${page.rows.length > 6 ? "text-6xl" : g.length > 1 ? "text-7xl" : "text-8xl"}`}>
              <span className="text-ink-900">{g}</span>
              {Array.from({ length: g.length > 5 ? 2 : g.length > 1 ? 3 : 6 }, (_, k) => <span key={k} style={hollow}>{g}</span>)}
            </p>
          ))}
        </div>
      );
    case "lines":
      return (
        <div lang={page.lang} className="grid grid-cols-[1fr_auto_6rem_auto_1fr] items-center gap-y-5">
          {page.left.map((l, i) => [
            <div key={`l${i}`} className="flex justify-end"><Item item={l} big /></div>,
            <span key={`a${i}`} aria-hidden className="px-3 text-2xl">●</span>,
            <span key={`s${i}`} />,
            <span key={`b${i}`} aria-hidden className="px-3 text-2xl">●</span>,
            <div key={`r${i}`}>{partner(page.right[i])}</div>,
          ])}
        </div>
      );
    case "draw":
      return (
        <div lang={page.lang} className="grid grid-cols-2 gap-4 sm:grid-cols-3 print:grid-cols-3">
          {page.boxes.map((w, i) => (
            <div key={i} className="flex h-44 flex-col rounded-2xl border-2 border-ink-400 p-2">
              <p className={`text-center font-bold ${page.count ? "text-4xl" : "text-2xl"}`}>{w}</p>
            </div>
          ))}
        </div>
      );
    case "board": {
      // A snake: left to right, then right to left, so the path is easy to follow.
      const cells: (PackItem | "start" | "finish")[] = ["start", ...page.squares, "finish"];
      const rows = Array.from({ length: Math.ceil(cells.length / page.cols) }, (_, i) => cells.slice(i * page.cols, (i + 1) * page.cols));
      return (
        <div className="space-y-2">
          {rows.map((row, y) => (
            <div key={y} className={`flex gap-2 ${y % 2 ? "flex-row-reverse" : ""}`}>
              {row.map((c, x) => {
                const n = y * page.cols + x;
                return (
                  <div key={x} style={{ width: `${100 / page.cols}%` }} className={`relative flex h-28 items-center overflow-hidden justify-center rounded-2xl border-2 p-1 ${typeof c === "string" ? "border-ink-900 bg-ink-100" : "border-ink-400"}`}>
                    {typeof c === "string" ? <span className="text-lg font-extrabold">{c === "start" ? `${T.start} →` : `🏁 ${T.finish}`}</span> : <><span className="absolute left-1.5 top-0.5 text-xs font-bold text-ink-500">{n}</span><Item item={c} tight /></>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      );
    }
    case "cards":
      return (
        <div lang={page.lang} className="grid grid-cols-4 gap-0">
          {page.pairs.flatMap(([q, a], i) => [
            <div key={`q${i}`} className="flex h-32 items-center justify-center border-2 border-dashed border-ink-400 p-2"><Item item={q} big tight /></div>,
            <div key={`a${i}`} className="flex h-32 items-center justify-center border-2 border-dashed border-ink-400 p-2 text-center">{partner(a)}</div>,
          ])}
        </div>
      );
    case "search":
      return (
        <div lang={page.lang} className="flex flex-wrap items-start gap-8">
          <table className="border-collapse font-mono text-2xl font-bold">
            <tbody>{page.grid.map((row, y) => <tr key={y}>{row.map((c, x) => <td key={x} className="h-11 w-11 border border-ink-300 text-center">{c}</td>)}</tr>)}</tbody>
          </table>
          <ul className="space-y-2 text-xl font-semibold">{page.words.map((w) => <li key={w}><span aria-hidden>☐</span> {w}</li>)}</ul>
        </div>
      );
    case "drill":
      return (
        <ol className="grid grid-cols-2 gap-x-10">
          {page.items.map((it, i) => (
            <li key={i} className="flex items-end justify-between gap-3 border-b border-dotted border-ink-300 py-3">
              <span className="flex items-center gap-2"><b>{i + 1}.</b> {it.pic && <Picture pic={it.pic} small />}<span className={`font-semibold ${it.text.length > 30 ? "text-sm" : "text-lg"}`}>{it.text}</span></span>
              <span className="inline-block w-20 shrink-0 border-b-2 border-ink-500">&nbsp;</span>
            </li>
          ))}
        </ol>
      );
    case "gaps":
      return (
        <ol lang={page.lang} className="space-y-5">
          {page.items.map((it, i) => (
            <li key={i} className="break-inside-avoid">
              <p className="text-xl leading-relaxed"><b>{i + 1}.</b> {it.s}</p>
              <p className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-lg">{it.options.map((o) => <span key={o}><span aria-hidden>◯</span> {o}</span>)}</p>
            </li>
          ))}
        </ol>
      );
    case "spell":
      return (
        <table lang={page.lang} className="w-full border-collapse text-xl">
          <thead><tr lang="en" className="text-left text-sm">{T.spellCols.map((c) => <th key={c} className="w-1/4 border-2 border-ink-400 p-2">{c}</th>)}</tr></thead>
          <tbody>{page.words.map((w) => <tr key={w}><td className="border-2 border-ink-400 p-3 font-bold">{w}</td><td className="border-2 border-ink-400" /><td className="border-2 border-ink-400" /><td className="border-2 border-ink-400" /></tr>)}</tbody>
        </table>
      );
    case "story":
      return (
        <div lang={page.lang}>
          <h4 className="mb-2 text-2xl font-bold">{page.title}</h4>
          {page.text.split(/\s\/{1,2}\s/).map((l, i) => <p key={i} className={`leading-relaxed ${page.text.length > 900 ? "text-base" : page.text.length > 450 ? "text-lg" : "text-2xl"}`}>{l}</p>)}
          {page.talk.length > 0 && (
            <div className="mt-6 rounded-2xl border-2 border-ink-300 p-4">
              <p lang="en" className="mb-2 font-bold">{T.talk}</p>
              <ul className="list-disc space-y-1 pl-6 text-lg">{page.talk.map((q) => <li key={q}>{q}</li>)}</ul>
            </div>
          )}
        </div>
      );
  }
}

/** The pages of an activity pack, one sheet of paper each, then the answers for the parent. */
export function PackView({ pack, subject, level, name }: { pack: Pack; subject: StepsSubject; level: number; name: string }) {
  const title = (p: PackPage) => (p.k === "draw" && p.count ? T.pages.count : T.pages[p.k]);
  return (
    <div className="space-y-6">
      {pack.pages.map((p, i) => (
        <article key={i} className={`rounded-xl bg-white p-6 ring-1 ring-ink-100 print:p-0 print:ring-0 ${i ? "print:break-before-page" : ""}`}>
          <header className="mb-4 border-b-4 border-ink-900 pb-3">
            <p className="text-sm font-semibold">NuLekol Prof Lakaz · {T.header} · {STEPS_NAMES[subject]} · {levelName(subject, level)} · {pack.title}</p>
            <h3 className="text-2xl font-extrabold">{title(p).t}{name ? <span className="float-right text-base font-semibold">{name}</span> : null}</h3>
            <p className="mt-1 text-sm">{title(p).d}</p>
          </header>
          <Body page={p} />
        </article>
      ))}
      {pack.answers.length > 0 && (
        <section className="rounded-xl bg-white p-6 text-sm ring-1 ring-ink-100 print:break-before-page print:p-0 print:ring-0">
          <h3 className="mb-3 text-xl font-bold">{T.answers}</h3>
          {pack.answers.map((a) => (
            <div key={a.k} className="mb-4 break-inside-avoid">
              <p className="font-semibold">{T.pages[a.k].t}</p>
              <ul className="gap-x-8 sm:columns-2">{a.lines.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
