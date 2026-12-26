import Link from "next/link";
import { Icon } from "@/components/icons";
import { AI_SAFETY, AUDIENCE_COMMON as C, AUDIENCE_PAGES, type Accent, type AudiencePage } from "@/content/audiences";
import { TUTOR_PAGES } from "@/content/tutor-pages";
import { BEFORE_AFTER } from "@/content/landing";
import { FreeYearBand } from "@/components/offer";
import { ProfLakazShowcase } from "@/components/steps/showcase";

// The public page for one kind of visitor (parents, tutors, students, centres).
// All wording comes from content/audiences.ts; this file only lays it out.

/** Full class strings per accent, so Tailwind sees every class it must build. */
export const ACCENT: Record<Accent, { chip: string; soft: string; text: string; ring: string; glow: string; button: string; band: string; dot: string }> = {
  sun: {
    chip: "bg-sun-100 text-sun-700",
    soft: "bg-sun-50",
    text: "text-sun-700",
    ring: "hover:border-sun-300",
    glow: "bg-sun-500/25",
    button: "bg-sun-500 text-ink-950 hover:bg-sun-400",
    band: "from-sun-500 to-orange-500",
    dot: "bg-sun-400",
  },
  brand: {
    chip: "bg-brand-100 text-brand-800",
    soft: "bg-brand-50",
    text: "text-brand-700",
    ring: "hover:border-brand-300",
    glow: "bg-brand-500/30",
    button: "bg-brand-500 text-white hover:bg-brand-400",
    band: "from-brand-600 to-emerald-500",
    dot: "bg-brand-400",
  },
  sky: {
    chip: "bg-sky-100 text-sky-800",
    soft: "bg-sky-50",
    text: "text-sky-700",
    ring: "hover:border-sky-300",
    glow: "bg-sky-500/25",
    button: "bg-sky-500 text-white hover:bg-sky-400",
    band: "from-sky-500 to-blue-600",
    dot: "bg-sky-400",
  },
  violet: {
    chip: "bg-violet-100 text-violet-800",
    soft: "bg-violet-50",
    text: "text-violet-700",
    ring: "hover:border-violet-300",
    glow: "bg-violet-500/25",
    button: "bg-violet-500 text-white hover:bg-violet-400",
    band: "from-violet-500 to-fuchsia-600",
    dot: "bg-violet-400",
  },
};

export function audienceHref(p: AudiencePage) {
  return `/${p.slug}`;
}

export function AudiencePageView({ page }: { page: AudiencePage }) {
  const a = ACCENT[page.accent];
  const others = AUDIENCE_PAGES.filter((p) => p.id !== page.id);
  return (
    <div className="-my-10">
      {/* Hero */}
      <section className="bleed relative overflow-hidden bg-ink-950 text-white">
        <div className={`pointer-events-none absolute right-[-10%] top-[-40%] h-[560px] w-[760px] rounded-full blur-[120px] ${a.glow}`} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link href="/" className="flex w-fit items-center gap-2 text-sm text-ink-400 hover:text-white">
              <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> {C.backHome}
            </Link>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-ink-200">
              <span className={`h-1.5 w-1.5 rounded-full ${a.dot}`} /> {page.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{page.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{page.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={page.hero.primary.href} className={`inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold ${a.button}`}>
                {page.hero.primary.label} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href={page.hero.secondary.href} className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/10">{page.hero.secondary.label}</Link>
            </div>
          </div>
          <ul className="space-y-3">
            {page.hero.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-5 py-4 ring-1 ring-white/10">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-sun-300"><Icon name="check" className="h-4 w-4" /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {page.id === "parents" && <FreeYearBand className="mt-12" />}

      {/* Two ways in (parents). */}
      {page.paths && (
        <section id="paths" className="scroll-mt-20 py-24">
          <SectionHeading eyebrow={page.nav} title={page.paths.title} text={page.paths.text} accent={page.accent} />
          <div className={`mt-14 grid gap-6 ${page.paths.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
            {page.paths.items.map((p) => (
              <div key={p.title} className="flex flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-sm sm:p-8">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${a.chip}`}><Icon name={p.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-500">{p.text}</p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-ink-100 pt-6">
                  {p.points.map((pt) => <Check key={pt} text={pt} accent={page.accent} />)}
                </ul>
                <Link href={p.cta.href} className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-ink-900 px-5 py-3 font-semibold text-white hover:bg-ink-800">
                  {p.cta.label} <Icon name="arrow" className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {page.id === "parents" && <ProfLakazShowcase />}

      {/* What they get. */}
      <section id="what" className={`bleed scroll-mt-16 py-24 ${page.paths ? "bg-ink-50" : ""}`}>
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow={page.blocks.eyebrow} title={page.blocks.title} text={page.blocks.text} accent={page.accent} />
          <div className={`mt-14 grid gap-6 ${page.blocks.items.length % 3 === 0 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
            {page.blocks.items.map((b) => (
              <div key={b.title} className="rounded-2xl border border-ink-100 bg-white p-7">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${a.chip}`}><Icon name={b.icon} className="h-5 w-5" /></span>
                <h3 className="mt-5 text-xl font-semibold">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-500">{b.text}</p>
                <ul className="mt-5 space-y-2.5 border-t border-ink-100 pt-5">
                  {b.points.map((p) => <Check key={p} text={p} accent={page.accent} small />)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kinds of courses (tutors only). */}
      {page.id === "tutors" && (
        <section id="kinds" className="scroll-mt-20 border-t border-ink-100 py-24">
          <SectionHeading eyebrow="Your subject" title={C.kindsTitle} text={C.kindsText} accent={page.accent} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TUTOR_PAGES.map((t) => (
              <Link key={t.slug} href={`/for/${t.slug}`} className="group flex flex-col rounded-2xl border border-ink-100 p-6 transition hover:border-brand-300 hover:shadow-md">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink-50 text-ink-700 group-hover:bg-brand-50 group-hover:text-brand-700"><Icon name={t.icon} className="h-5 w-5" /></span>
                <span className="mt-4 font-semibold">{t.card.title}</span>
                <span className="mt-1 flex-1 text-sm text-ink-500">{t.card.text}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">Read more <Icon name="arrow" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* A tutor's week, before and after (tutors only). */}
      {page.id === "tutors" && (
        <section className="border-t border-ink-100 py-24">
          <SectionHeading eyebrow={BEFORE_AFTER.after} title={BEFORE_AFTER.title} accent={page.accent} />
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-ink-100">
            <div className="grid grid-cols-[1fr_1fr] bg-ink-50 text-sm font-semibold sm:grid-cols-[0.8fr_1fr_1fr]">
              <p className="hidden px-5 py-3.5 sm:block" />
              <p className="px-5 py-3.5 text-ink-500">{BEFORE_AFTER.before}</p>
              <p className="px-5 py-3.5 text-brand-700">{BEFORE_AFTER.after}</p>
            </div>
            {BEFORE_AFTER.rows.map((r) => (
              <div key={r.task} className="grid grid-cols-[1fr_1fr] border-t border-ink-100 text-sm sm:grid-cols-[0.8fr_1fr_1fr]">
                <p className="col-span-2 px-5 pt-4 font-semibold sm:col-span-1 sm:py-4">{r.task}</p>
                <p className="flex gap-2 px-5 py-3 text-ink-500 sm:py-4"><span className="mt-0.5 text-ink-300">✕</span>{r.before}</p>
                <p className="flex gap-2 px-5 py-3 text-ink-800 sm:py-4"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{r.after}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Steps. */}
      <section className="py-24">
        <SectionHeading eyebrow={page.steps.eyebrow} title={page.steps.title} accent={page.accent} />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-ink-100 p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${a.band}`}>{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Trust. */}
      <section className="bleed bg-brand-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.trust.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100/90">{page.trust.text}</p>
          </div>
          <div className="grid gap-3">
            {page.trust.items.map((t) => (
              <div key={t.title} className="flex gap-4 rounded-xl bg-white/[0.07] p-5 ring-1 ring-white/10">
                <Icon name={t.icon} className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" />
                <div>
                  <p className="font-semibold">{t.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-brand-100/80">{t.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AiSafety lead={AI_SAFETY.forAudience[page.id]} />

      {/* Questions. */}
      <section className="grid gap-10 py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className={`text-sm font-semibold ${a.text}`}>{C.faq}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{page.meta.title}</h2>
        </div>
        <Faq items={page.faq} />
      </section>

      {/* Call to action. */}
      <section className="relative overflow-hidden rounded-2xl bg-ink-950 px-6 py-16 text-center text-white">
        <div className={`pointer-events-none absolute left-1/2 top-[-60%] h-[400px] w-[700px] -translate-x-1/2 rounded-full blur-[100px] ${a.glow}`} />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-300">{page.cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href={page.cta.primary.href} className={`inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold ${a.button}`}>
              {page.cta.primary.label} <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href={page.cta.secondary.href} className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold hover:bg-white/10">{page.cta.secondary.label}</Link>
          </div>
          {page.cta.note && <p className="mx-auto mt-6 max-w-md text-sm text-ink-400">{page.cta.note}</p>}
        </div>
      </section>

      {/* The other audiences. */}
      <section className="mb-16 py-16">
        <p className="text-center text-sm font-medium text-ink-500">{C.otherAudiences}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.id} href={audienceHref(o)} className={`group flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-3 transition ${ACCENT[o.accent].ring}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${ACCENT[o.accent].chip}`}><Icon name={o.icon} className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{o.card.title}</span>
                <span className="block truncate text-xs text-ink-500">{o.card.text}</span>
              </span>
              <Icon name="arrow" className="h-4 w-4 shrink-0 text-ink-300 transition group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, text, accent = "brand" }: { eyebrow: string; title: string; text?: string; accent?: Accent }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-sm font-semibold ${ACCENT[accent].text}`}>{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-ink-500">{text}</p>}
    </div>
  );
}

function Check({ text, accent, small }: { text: string; accent: Accent; small?: boolean }) {
  return (
    <li className={`flex items-start gap-3 text-ink-700 ${small ? "text-sm" : ""}`}>
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${ACCENT[accent].chip}`}><Icon name="check" className="h-3 w-3" /></span>
      {text}
    </li>
  );
}

export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink-100 border-y border-ink-100">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {f.q}
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition group-open:rotate-45"><Icon name="plus" className="h-3.5 w-3.5" /></span>
          </summary>
          <p className="mt-3 pr-10 leading-relaxed text-ink-500">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** "How we keep AI safe": shown on the home page, every audience page and /safety. */
export function AiSafety({ lead, link = true, compact = false }: { lead?: string; link?: boolean; /** Only the first few points, for the home page. */ compact?: boolean }) {
  const Title = link ? "h2" : "h1"; // the safety page itself has no other main heading
  const items = compact ? AI_SAFETY.items.slice(0, AI_SAFETY.homeItems) : AI_SAFETY.items;
  return (
    <section id="safety" className={`scroll-mt-20 ${compact ? "py-16 sm:py-20" : "py-24"}`}>
      <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-brand-700 text-white shadow-lg shadow-emerald-700/20"><Icon name="shield" className="h-7 w-7" /></span>
            <p className="mt-6 text-sm font-semibold text-emerald-700">{AI_SAFETY.eyebrow}</p>
            <Title className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{AI_SAFETY.title}</Title>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{AI_SAFETY.text}</p>
            {lead && <p className="mt-5 rounded-xl border border-emerald-200 bg-white px-4 py-3 font-medium text-emerald-900">{lead}</p>}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {link && <Link href={AI_SAFETY.pageLink} className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800">{AI_SAFETY.linkLabel} <Icon name="arrow" className="h-4 w-4" /></Link>}
              <Link href="/legal/privacy" className="inline-flex items-center gap-1.5 text-ink-600 hover:text-ink-900">{AI_SAFETY.privacyLabel} <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <div key={it.title} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-sm">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700"><Icon name={it.icon} className="h-[18px] w-[18px]" /></span>
                <h3 className="mt-3 font-semibold">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
