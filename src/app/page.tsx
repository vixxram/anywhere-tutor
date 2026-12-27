import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { FAQ } from "@/content/brand";
import { AUDIENCE_PAGES, HOME } from "@/content/audiences";
import { DOOR } from "@/content/school/text";
import { TUTOR_PAGES } from "@/content/tutor-pages";
import { Icon } from "@/components/icons";
import { ACCENT, AiSafety, Faq, SectionHeading, audienceHref } from "@/components/audience";
import { FreeYearBand } from "@/components/offer";
import { ProfLakazShowcase } from "@/components/steps/showcase";
import { AccaShowcase } from "@/components/acca/showcase";

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="-my-10">
      {/* Hero, then one short card per audience. */}
      <section className="bleed relative overflow-hidden bg-ink-950 text-white">
        <div className="pointer-events-none absolute left-[-10%] top-[-30%] h-[520px] w-[620px] rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-12 pt-14 sm:pt-16 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{HOME.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">{HOME.text}</p>
            <div className="mt-8 flex flex-wrap gap-3 font-semibold">
              <Link href={HOME.primary.href} className="inline-flex items-center gap-2 rounded-lg bg-sun-400 px-6 py-3.5 text-ink-950 hover:bg-sun-300">
                {HOME.primary.label} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href={HOME.secondary.href} className="rounded-lg border border-white/25 px-6 py-3.5 text-white hover:bg-white/10">{HOME.secondary.label}</Link>
              <Link href={HOME.third.href} className="rounded-lg border border-white/25 px-6 py-3.5 text-white hover:bg-white/10">{HOME.third.label}</Link>
            </div>
          </div>
          <StudentPreview />
        </div>
        <div id="who" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 pb-14">
          <h2 className="font-semibold">{HOME.chooseTitle}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_PAGES.map((p) => {
              const a = ACCENT[p.accent];
              return (
                <Link key={p.id} href={audienceHref(p)} className="group flex items-start gap-4 rounded-xl bg-white p-5 text-ink-900 transition hover:bg-ink-50 lg:flex-col lg:gap-3">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${a.chip}`}><Icon name={p.icon} className="h-5 w-5" /></span>
                  <span className="flex flex-1 flex-col">
                    <span className="font-bold">{p.card.title}</span>
                    <span className="mt-1 flex-1 text-sm leading-relaxed text-ink-500">{p.card.text}</span>
                    <span className={`mt-3 hidden items-center gap-1.5 text-sm font-semibold lg:inline-flex ${a.text}`}>{p.card.cta} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link href="/school" className="group mt-3 flex items-center gap-4 rounded-xl bg-emerald-300 px-5 py-3.5 text-sm text-ink-950 hover:bg-emerald-200">
            <span className="flex-1"><strong className="font-bold">{DOOR.title}</strong> {DOOR.text}</span>
            <span className="hidden font-semibold sm:inline">{DOOR.cta}</span>
            <Icon name="arrow" className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
          </Link>
          <FreeYearBand slim className="mt-3" />
        </div>
      </section>

      {/* Prof Lakaz, first after the hero (owner's ask). */}
      <ProfLakazShowcase compact />

      {/* The ACCA school, next to Prof Lakaz (owner's ask). */}
      <AccaShowcase />

      {/* Top features (owner's ask), and the kinds of courses. */}
      <section id="features" className="scroll-mt-20 py-16 sm:py-20">
        <SectionHeading eyebrow={HOME.top.eyebrow} title={HOME.top.title} />
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {HOME.top.items.map((f) => (
            <Link key={f.title} href={f.href} className="group flex items-start gap-4">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white ${f.gradient}`}><Icon name={f.icon} className="h-5 w-5" /></span>
              <span>
                <span className="block font-bold group-hover:text-brand-700">{f.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-500">{f.text}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-6 text-sm">
          <span className="mr-2 font-semibold">{HOME.kindsTitle}</span>
          {TUTOR_PAGES.map((t) => (
            <Link key={t.slug} href={`/for/${t.slug}`} className="inline-flex items-center gap-2 rounded-full border border-ink-200 px-4 py-2 font-medium text-ink-700 hover:border-brand-300 hover:text-brand-700">
              <Icon name={t.icon} className="h-4 w-4" /> {t.card.title}
            </Link>
          ))}
        </div>
      </section>

      {/* The lesson loop: who does what. */}
      <section id="how" className="bleed scroll-mt-16 bg-brand-900 py-14 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">{HOME.loopTitle}</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME.loop.map((s, i) => (
              <li key={s.title} className="flex gap-4 lg:flex-col lg:gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun-400 text-sm font-bold text-ink-950">{i + 1}</span>
                <div>
                  <p className="text-sm text-brand-200">{s.who}</p>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-100/80">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AI safety, for everyone. */}
      <AiSafety compact />

      {/* Questions. */}
      <section id="faq" className="grid scroll-mt-20 gap-6 pb-16 sm:pb-20 lg:grid-cols-[1fr_2fr] lg:gap-10">
        <h2 className="text-3xl font-bold tracking-tight">{HOME.faqTitle}</h2>
        <Faq items={FAQ} />
      </section>

      {/* Final call to action: one button per audience. */}
      <section className="mb-16 rounded-2xl bg-ink-950 px-6 py-12 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight">{HOME.finalTitle}</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {AUDIENCE_PAGES.filter((p) => p.id !== "centres").map((p) => (
            <Link key={p.id} href={p.hero.primary.href} className={`inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold ${ACCENT[p.accent].button}`}>
              <Icon name={p.icon} className="h-4 w-4" /> {p.hero.primary.label}
            </Link>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-400">{HOME.signedUp} <Link href="/login" className="font-semibold text-white hover:underline">{HOME.signIn}</Link></p>
      </section>
    </div>
  );
}

/** A static picture of a student's home, drawn in HTML. Left out on phones to keep the page short. */
function StudentPreview() {
  const card = "rounded-xl border border-ink-100 bg-white p-4";
  return (
    <div className="hidden space-y-3 rounded-2xl bg-ink-50 p-5 text-ink-900 shadow-2xl shadow-black/40 lg:block" aria-hidden="true">
      <p className="text-lg font-bold">Welcome back, Priya</p>
      <div className={card}>
        <p className="text-xs text-ink-500">Continue learning</p>
        <p className="mt-1 font-semibold">Contract law: offer and acceptance</p>
        <div className="mt-3 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 w-3/5 rounded-full bg-brand-500" /></div>
        <div className="mt-3 flex items-center justify-between text-xs text-ink-500"><span>6 of 10 questions</span><span className="rounded-md bg-brand-700 px-3 py-1 font-semibold text-white">Resume</span></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className={card}>
          <p className="text-xs text-ink-500">Next class</p>
          <p className="mt-1 font-semibold">Saturday class</p>
          <p className="text-xs text-ink-500">Today, 9:00</p>
        </div>
        <div className={card}>
          <p className="text-xs text-ink-500">Exam day</p>
          <p className="mt-1 text-2xl font-bold">84 <span className="text-sm font-medium text-ink-500">days to go</span></p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs font-semibold text-brand-800">
        <Icon name="check" className="h-4 w-4" /> Feedback approved by your tutor
      </div>
    </div>
  );
}
