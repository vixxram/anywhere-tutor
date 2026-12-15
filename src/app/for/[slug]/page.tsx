import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TUTOR_PAGES, TUTOR_PAGE_COMMON as C, tutorPage } from "@/content/tutor-pages";
import { COURSE_TYPES } from "@/content/course-types";
import { Icon } from "@/components/icons";

// One public page per kind of tutor (/for/bar-exams, /for/high-school-tuition...).
// All wording comes from content/tutor-pages.ts.

export function generateStaticParams() {
  return TUTOR_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/for/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = tutorPage(slug);
  if (!page) return {};
  return { title: page.meta.title, description: page.meta.description, alternates: { canonical: `/for/${page.slug}` } };
}

export default async function TutorTypePage({ params }: PageProps<"/for/[slug]">) {
  const { slug } = await params;
  const page = tutorPage(slug);
  if (!page) notFound();
  const type = COURSE_TYPES[page.typeId];
  const others = TUTOR_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <div className="-my-10">
      {/* Hero */}
      <section className="bleed relative overflow-hidden bg-ink-950 text-white">
        <div className="pointer-events-none absolute right-[-10%] top-[-40%] h-[560px] w-[760px] rounded-full bg-brand-600/25 blur-[120px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-400 hover:text-white">
              <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> {C.backHome}
            </Link>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-ink-200">
              <Icon name={page.icon} className="h-4 w-4 text-sun-300" /> {page.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{page.hero.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{page.hero.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 font-semibold text-white hover:bg-brand-400">
                {C.startCta} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="#how" className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/10">{C.sections.answer}</Link>
            </div>
          </div>
          <ul className="space-y-3">
            {page.hero.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-5 py-4 ring-1 ring-white/10">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sun-400/15 text-sun-300"><Icon name="check" className="h-4 w-4" /></span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The reality: their everyday problems. */}
      <section className="py-24">
        <SectionHeading eyebrow={C.sections.reality} title={page.reality.title} text={page.reality.text} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {page.reality.items.map((r) => (
            <div key={r.title} className="rounded-2xl border border-ink-100 bg-white p-6">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sun-100 text-sun-700"><Icon name="alert" className="h-4 w-4" /></span>
              <h3 className="mt-4 font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How NuLekol answers each one. */}
      <section id="how" className="bleed scroll-mt-16 bg-ink-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow={C.sections.answer} title={page.answer.title} text={page.answer.text} />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {page.answer.blocks.map((b) => (
              <div key={b.title} className="rounded-2xl border border-ink-100 bg-white p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Icon name={b.icon} className="h-5 w-5" /></span>
                <h3 className="mt-5 text-xl font-semibold">{b.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-500">{b.text}</p>
                <ul className="mt-5 space-y-2.5 border-t border-ink-100 pt-5">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-ink-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Icon name="check" className="h-3 w-3" /></span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The year, step by step. */}
      <section className="py-24">
        <SectionHeading eyebrow={C.sections.timeline} title={page.timeline.title} text={page.timeline.text} />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {page.timeline.steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink-900 pt-5">
              <span className="text-sm font-semibold text-brand-700">{i + 1}. {s.when}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* What it replaces. */}
      <section className="border-t border-ink-100 py-24">
        <SectionHeading eyebrow={C.sections.replaces} title={page.replaces.title} />
        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-2xl border border-ink-100">
          <div className="grid grid-cols-2 bg-ink-50 text-sm font-semibold">
            <p className="px-5 py-3.5 text-ink-500">{C.replacesHead.before}</p>
            <p className="px-5 py-3.5 text-brand-700">{C.replacesHead.after}</p>
          </div>
          {page.replaces.rows.map((r) => (
            <div key={r.before} className="grid grid-cols-2 border-t border-ink-100 text-sm">
              <p className="flex gap-2 px-5 py-4 text-ink-500"><span className="text-ink-300">✕</span>{r.before}</p>
              <p className="flex gap-2 px-5 py-4 text-ink-800"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{r.after}</p>
            </div>
          ))}
        </div>
      </section>

      {/* For their learners, and trust. */}
      <section className="bleed bg-brand-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-brand-200">{C.sections.learners}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{page.learners.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100/90">{page.learners.text}</p>
            <ul className="mt-7 space-y-3">
              {page.learners.points.map((p) => (
                <li key={p} className="flex items-start gap-3"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" />{p}</li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-brand-200">{C.trust.title}</p>
            {C.trust.items.map((t) => (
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

      {/* Questions. */}
      <section className="grid gap-10 py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm font-semibold text-brand-700">{C.sections.faq}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{type.name}</h2>
          <p className="mt-3 text-ink-500">{type.description}</p>
        </div>
        <div className="divide-y divide-ink-100 border-y border-ink-100">
          {page.faq.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-500 transition group-open:rotate-45"><Icon name="plus" className="h-3.5 w-3.5" /></span>
              </summary>
              <p className="mt-3 pr-10 leading-relaxed text-ink-500">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Call to action. */}
      <section className="rounded-2xl bg-ink-950 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{page.cta.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink-300">{page.cta.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 font-semibold text-white hover:bg-brand-400">
            {C.startCta} <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <Link href="/#features" className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold hover:bg-white/10">{C.seeFeatures}</Link>
        </div>
        <p className="mx-auto mt-6 max-w-md text-sm text-ink-400">{C.startNote}</p>
      </section>

      {/* The other kinds of tutors. */}
      <section className="mb-16 py-16">
        <p className="text-center text-sm font-medium text-ink-500">{C.otherTypes}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {others.map((o) => (
            <Link key={o.slug} href={`/for/${o.slug}`} className="group flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-3 hover:border-brand-300 hover:bg-brand-50/40">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-700 group-hover:bg-white"><Icon name={o.icon} className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">{o.card.title}</span>
                <span className="block text-xs text-ink-500">{o.card.text}</span>
              </span>
              <Icon name="arrow" className="h-4 w-4 text-ink-300 group-hover:text-brand-700" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold text-brand-700">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-ink-500">{text}</p>}
    </div>
  );
}
