import Link from "next/link";
import { Icon } from "@/components/icons";
import { PROF_LAKAZ as P } from "@/content/audiences";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { StepsDemo } from "./demo";
import { SHOWCASE_DEMOS } from "./samples";

/** Prof Lakaz, showcased on the home and parents pages, with real questions to try. */
export function ProfLakazShowcase({ compact = false }: { /** Shorter, for the home page: no list of points. */ compact?: boolean }) {
  return (
    <section id="prof-lakaz" className="bleed scroll-mt-16 bg-gradient-to-br from-sky-100 via-violet-50 to-rose-100 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div>
          <p className="font-semibold text-violet-800">{P.eyebrow}</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{P.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">{P.text}</p>
          <ul className="mt-7 grid grid-cols-2 gap-3">
            {P.subjects.map((s) => (
              <li key={s.id} className={`rounded-2xl p-4 ring-1 ${STEPS_LOOK[s.id].tint} ${STEPS_LOOK[s.id].ring}`}>
                <p className={`font-bold ${STEPS_LOOK[s.id].text}`}><span aria-hidden="true">{STEPS_LOOK[s.id].emoji}</span> {STEPS_NAMES[s.id]}</p>
                <p className="mt-1 text-sm text-ink-700">{s.text}</p>
              </li>
            ))}
          </ul>
          {!compact && (
            <ul className="mt-7 space-y-3">
              {P.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink-800"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-violet-700" />{p}</li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/prof-lakaz" className="inline-flex items-center gap-2 rounded-lg bg-ink-950 px-6 py-3.5 font-semibold text-white hover:bg-ink-800">{P.more} <Icon name="arrow" className="h-4 w-4" /></Link>
            <Link href="/signup?as=home" className="rounded-lg bg-white px-6 py-3.5 font-semibold text-ink-900 ring-1 ring-ink-200 hover:bg-ink-50">{P.cta}</Link>
          </div>
        </div>
        <div>
          <p className="mb-3 text-center font-semibold">{P.tryTitle} <span className="font-normal text-ink-600">{P.tryText}</span></p>
          <StepsDemo sets={SHOWCASE_DEMOS} />
        </div>
      </div>
    </section>
  );
}
