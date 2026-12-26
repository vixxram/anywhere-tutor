import type { Metadata } from "next";
import Link from "next/link";
import { ACCENT, Faq } from "@/components/audience";
import { Icon } from "@/components/icons";
import { FreeYearBand } from "@/components/offer";
import { PRICING as P, rupees as money } from "@/content/pricing";

export const metadata: Metadata = { title: P.meta.title, description: P.meta.description, alternates: { canonical: "/pricing" } };

/** The public price list. All wording and amounts come from content/pricing.ts. */
export default function PricingPage() {
  return (
    <div>
      <header className="mx-auto max-w-2xl py-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{P.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-500">{P.text}</p>
      </header>
      <FreeYearBand className="mb-12" />

      {P.groups.map((g) => {
        const a = ACCENT[g.accent];
        return (
          <section key={g.id} id={g.id} className="scroll-mt-20 border-t border-ink-100 py-14">
            <div className="flex items-start gap-4">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${a.chip}`}><Icon name={g.icon} className="h-6 w-6" /></span>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{g.title}</h2>
                <p className="mt-1 text-ink-500">{g.text}</p>
              </div>
            </div>
            <div className={`mt-8 grid gap-5 ${g.plans.length === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
              {g.plans.map((p) => (
                <div key={p.name} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm sm:p-7">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-ink-500">{p.who}</p>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-bold tracking-tight">{p.price ? money(p.price) : P.free}</span>
                    {p.price > 0 && <span className="text-ink-500">{P.perMonth}</span>}
                  </p>
                  {p.later && <p className={`mt-1 text-sm font-medium ${a.text}`}>{P.later(money(p.later))}</p>}
                  <ul className="mt-6 space-y-2.5 border-t border-ink-100 pt-5 text-sm text-ink-700">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3"><Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} />{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
              {g.note && <p className="text-ink-500">{g.note}</p>}
              <Link href={g.cta.href} className={`inline-flex items-center gap-1.5 font-semibold ${a.text}`}>{g.cta.label} <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </section>
        );
      })}

      <section className="grid gap-8 border-t border-ink-100 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-bold tracking-tight">{P.faqTitle}</h2>
        <Faq items={P.faq} />
      </section>
    </div>
  );
}
