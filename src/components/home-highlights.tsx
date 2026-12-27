import Link from "next/link";
import { Icon } from "@/components/icons";
import { HourPages } from "@/components/steps/hour-pages";
import { ACCA_PAPERS } from "@/content/acca/info";
import { HOME } from "@/content/audiences";
import { EXAMS } from "@/content/exams/info";
import { GAMES } from "@/content/school/games";
import { QUESTIONS_CLAIM } from "@/content/school/text";

const H = HOME.highlights;
const CARD = "group flex flex-col rounded-2xl p-6 transition sm:p-8";

function Tag({ children, className }: { children: string; className: string }) {
  return <p className={`w-fit rounded-full px-3 py-1 text-sm font-semibold ${className}`}>{children}</p>;
}

function More({ children }: { children: string }) {
  return <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold">{children} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>;
}

/** Short codes of the papers or exams in a card. The whole card is one link, so these are not links. */
function Codes({ codes, className }: { codes: string[]; className: string }) {
  return <span className="mt-5 flex flex-wrap gap-1.5">{codes.map((c) => <span key={c} className={`rounded-md px-2 py-1 text-xs font-bold ${className}`}>{c}</span>)}</span>;
}

/** The biggest parts of NuLekol, right under the hero: four cards, each one link. */
export function HomeHighlights() {
  const facts = [[QUESTIONS_CLAIM, H.school.facts.questions], [String(GAMES.length), H.school.facts.games]];
  return (
    <section id="highlights" className="scroll-mt-20 py-14 sm:py-16">
      <h2 className="text-3xl font-bold tracking-tight">{H.title}</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Link href="/school" className={`${CARD} bg-emerald-800 text-white hover:bg-emerald-900 lg:col-span-2`}>
          <div className="grid flex-1 gap-8 sm:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col">
              <Tag className="bg-sun-300 text-ink-950">{H.school.tag}</Tag>
              <h3 className="mt-4 text-3xl font-bold tracking-tight">{H.school.title}</h3>
              <p className="mt-2 leading-relaxed text-emerald-50">{H.school.text}</p>
              <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                {facts.map(([n, l]) => <div key={l} className="flex flex-col-reverse justify-end"><dt className="text-sm text-emerald-50">{l}</dt><dd className="text-2xl font-bold tabular-nums">{n}</dd></div>)}
              </dl>
              <More>{H.school.cta}</More>
            </div>
            <div className="hidden self-center rounded-lg border-8 border-amber-900 bg-emerald-950 p-5 sm:block" aria-hidden="true">
              <p className="border-b border-dashed border-white/40 pb-2 text-lg font-semibold">{H.school.board.title}</p>
              {H.school.board.lines.map((l) => <p key={l} className="mt-2 text-xl tabular-nums">{l}</p>)}
              <p className="mt-4 font-semibold text-sun-300">{H.school.board.ask}</p>
            </div>
          </div>
        </Link>

        <Link href="/acca" className={`${CARD} bg-blue-900 text-white hover:bg-blue-950`}>
          <Tag className="bg-white/15">{H.acca.tag}</Tag>
          <h3 className="mt-4 text-2xl font-bold tracking-tight">{H.acca.title}</h3>
          <p className="mt-2 leading-relaxed text-blue-100">{H.acca.text}</p>
          <Codes codes={ACCA_PAPERS.map((p) => p.code)} className="bg-white/10" />
          <More>{H.acca.cta}</More>
        </Link>

        <Link href="/exams" className={`${CARD} bg-sun-200 text-ink-950 hover:bg-sun-300`}>
          <Tag className="bg-ink-950 text-white">{H.exams.tag}</Tag>
          <h3 className="mt-4 text-2xl font-bold tracking-tight">{H.exams.title}</h3>
          <p className="mt-2 leading-relaxed">{H.exams.text}</p>
          <Codes codes={EXAMS.map((e) => e.code)} className="bg-white/70" />
          <More>{H.exams.cta}</More>
        </Link>

        <Link href={H.hour.href} className={`${CARD} bg-violet-100 text-ink-950 hover:bg-violet-200 lg:col-span-2`}>
          <div className="grid flex-1 gap-8 sm:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col">
              <Tag className="bg-violet-800 text-white">{H.hour.tag}</Tag>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{H.hour.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-700">{H.hour.text}</p>
              <More>{H.hour.cta}</More>
            </div>
            <HourPages className="gap-2 self-center" />
          </div>
        </Link>
      </div>
    </section>
  );
}
