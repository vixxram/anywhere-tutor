import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { BRAND, FAQ, FEATURES, HIGHLIGHTS } from "@/content/brand";
import { SHOWCASE } from "@/content/landing";
import { AUDIENCE_PAGES, HOME, PROF_LAKAZ, audiencePage } from "@/content/audiences";
import { COURSE_TYPE_LIST, type CourseTypeId } from "@/content/course-types";
import { SUBJECTS } from "@/content/homeschool";
import { Icon } from "@/components/icons";
import { ACCENT, AiSafety, Faq, SectionHeading, audienceHref } from "@/components/audience";
import { FreeYearBand } from "@/components/offer";
import { ProfLakazShowcase } from "@/components/steps/showcase";
import { tutorPageFor } from "@/content/tutor-pages";

// Icon for each kind of course (visual only; the wording is in course-types.ts).
const TYPE_ICON: Record<CourseTypeId, string> = { bar_exam: "scale", school: "school", language: "globe", professional: "briefcase", homeschool: "home" };

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  const parents = audiencePage("parents");
  return (
    <div className="-my-10">
      {/* Hero: who it is for, then one card per audience. */}
      <section className="bleed relative overflow-hidden bg-ink-950 text-white">
        <div className="pointer-events-none absolute left-[-10%] top-[-30%] h-[520px] w-[620px] rounded-full bg-brand-600/30 blur-[120px]" />
        <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[420px] w-[520px] rounded-full bg-sun-500/15 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl px-6 pb-14 pt-20 text-center sm:pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-ink-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sun-400" /> {HOME.pill}
          </p>
          <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{HOME.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{HOME.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-semibold">
            <Link href="#prof-lakaz" className="inline-flex items-center gap-2 rounded-full bg-sun-400 px-5 py-2.5 text-ink-950 hover:bg-sun-300">
              <Icon name="target" className="h-4 w-4" /> {PROF_LAKAZ.jump}
            </Link>
            <Link href="#top-features" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-white hover:bg-white/10">
              <Icon name="star" className="h-4 w-4" /> {HOME.top.jump}
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-300">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-brand-300" />{h}</li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto max-w-6xl px-6 pb-12"><FreeYearBand /></div>
        <div id="who" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 pb-16">
          <p className="text-center text-sm font-semibold uppercase tracking-wide text-ink-400">{HOME.chooseTitle}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_PAGES.map((p) => {
              const a = ACCENT[p.accent];
              return (
                <Link key={p.id} href={audienceHref(p)} className="group flex flex-col rounded-2xl bg-white p-6 text-left text-ink-900 shadow-xl shadow-black/20 transition hover:-translate-y-0.5">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white ${a.band}`}><Icon name={p.icon} className="h-6 w-6" /></span>
                  <span className="mt-4 text-lg font-bold">{p.card.title}</span>
                  <span className="mt-1 text-sm leading-relaxed text-ink-500">{p.card.text}</span>
                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-ink-100 pt-4">
                    {p.card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-ink-700"><Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} />{pt}</li>
                    ))}
                  </ul>
                  <span className={`mt-5 inline-flex items-center gap-1.5 text-sm font-semibold ${a.text}`}>{p.card.cta} <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-0.5" /></span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <ProductPreview />
        </div>
      </section>

      {/* Prof Lakaz, first after the hero (owner's ask). */}
      <ProfLakazShowcase />

      {/* Top features, highlighted (owner's ask). */}
      <section id="top-features" className="scroll-mt-20 py-24">
        <SectionHeading eyebrow={HOME.top.eyebrow} title={HOME.top.title} text={HOME.top.text} />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME.top.items.map((f) => (
            <Link key={f.title} href={f.href} className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${f.gradient}`} />
              <div className="flex items-center justify-between">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${f.gradient}`}><Icon name={f.icon} className="h-6 w-6" /></span>
                {f.isNew && <span className="rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-sun-700">{HOME.top.newBadge}</span>}
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-ink-400">{f.tag}</p>
              <h3 className="mt-1 text-lg font-bold leading-snug">{f.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{f.text}</p>
              <Icon name="arrow" className="mt-4 h-4 w-4 text-ink-300 transition group-hover:translate-x-1 group-hover:text-ink-700" />
            </Link>
          ))}
        </div>
      </section>

      {/* Parents: the home school programme, on a warm band. */}
      <section className="bleed bg-gradient-to-br from-sun-50 via-white to-orange-50 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-sun-100 px-3 py-1 text-sm font-semibold text-sun-700"><Icon name="home" className="h-4 w-4" /> {HOME.parentsBand.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{HOME.parentsBand.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{HOME.parentsBand.text}</p>
            <ul className="mt-6 space-y-3">
              {HOME.parentsBand.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sun-100 text-sun-700"><Icon name="check" className="h-3 w-3" /></span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup?as=home" className="inline-flex items-center gap-2 rounded-lg bg-sun-500 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-400">
                {HOME.parentsBand.cta} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href={audienceHref(parents)} className="rounded-lg border border-ink-200 bg-white px-6 py-3.5 font-semibold text-ink-800 hover:bg-ink-50">{HOME.parentsBand.more}</Link>
            </div>
          </div>
          <KidTablet />
        </div>
      </section>

      {/* One family account: all the children, both parents. */}
      <section className="py-20">
        <div className="grid items-center gap-10 rounded-3xl bg-ink-950 p-8 text-white sm:p-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold text-sun-300">{HOME.familyAccount.eyebrow}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{HOME.familyAccount.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-300">{HOME.familyAccount.text}</p>
            <Link href="/signup?as=home" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sun-500 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-400">
              {HOME.familyAccount.cta} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3">
            {HOME.familyAccount.points.map((p) => (
              <div key={p.title} className="flex gap-4 rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sun-400 to-orange-500 text-ink-950"><Icon name={p.icon} className="h-5 w-5" /></span>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-300">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating showcase rows: tutors, students, feedback. */}
      <section id="how" className="scroll-mt-20 space-y-24 pb-24 pt-8">
        {SHOWCASE.map((row, i) => (
          <div key={row.id} className="grid items-center gap-12 lg:grid-cols-2">
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="text-sm font-semibold text-brand-700">{row.eyebrow}</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{row.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-500">{row.text}</p>
              <ul className="mt-6 space-y-3">
                {row.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-ink-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Icon name="check" className="h-3 w-3" /></span>
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={row.link.href} className="mt-7 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
                {row.link.label} <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}><ShowcasePanel id={row.id} /></div>
          </div>
        ))}
      </section>

      {/* The lesson loop: who does what. */}
      <section className="bleed bg-brand-900 py-24 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{HOME.loopTitle}</h2>
            <p className="mt-4 text-lg text-brand-100/90">{HOME.loopText}</p>
          </div>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOME.loop.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl bg-white/[0.07] p-6 ring-1 ring-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun-400 text-sm font-bold text-ink-950">{i + 1}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-200">{s.who}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-100/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* AI safety, for everyone. */}
      <AiSafety />

      {/* Kinds of courses. */}
      <section className="py-24">
        <SectionHeading eyebrow={HOME.kindsEyebrow} title={HOME.kindsTitle} />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_TYPE_LIST.map((t) => {
            const page = tutorPageFor(t.id);
            const href = page ? `/for/${page.slug}` : t.id === "homeschool" ? audienceHref(parents) : "/tutors";
            return (
              <Link key={t.id} href={href} className="group flex flex-col gap-3 rounded-xl border border-ink-100 p-5 transition hover:border-brand-300 hover:bg-brand-50/40 hover:shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-700 group-hover:bg-white group-hover:text-brand-700"><Icon name={TYPE_ICON[t.id]} className="h-5 w-5" /></span>
                <span>
                  <span className="block text-sm font-semibold">{page?.card.title ?? t.name}</span>
                  <span className="block text-xs text-ink-500">{page?.card.text ?? t.audience}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Everything included. */}
      <section id="features" className="bleed scroll-mt-16 bg-ink-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow={HOME.featuresEyebrow} title={HOME.featuresTitle} text={HOME.featuresText} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white p-7">
                <Icon name={f.icon} className="h-6 w-6 text-brand-600" />
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions. */}
      <section id="faq" className="grid scroll-mt-20 gap-10 py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm font-semibold text-brand-700">{HOME.faqEyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">{HOME.faqTitle}</h2>
          <p className="mt-3 text-ink-500">{HOME.faqText}</p>
        </div>
        <Faq items={FAQ} />
      </section>

      {/* Final call to action: one button per audience. */}
      <section className="mb-16 rounded-2xl bg-ink-950 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{HOME.finalTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink-300">{HOME.finalText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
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

/** A tablet showing the children's home school view, drawn in HTML. */
function KidTablet() {
  const subjects = (["maths", "english", "french", "science"] as const).map((id) => SUBJECTS[id]);
  return (
    <div className="mx-auto w-full max-w-md rounded-[2rem] bg-ink-900 p-3 shadow-2xl shadow-sun-700/20" aria-hidden="true">
      <div className="rounded-[1.5rem] bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-bold">Hi Maya!</p>
            <p className="text-xs text-ink-500">Ready to learn something new today?</p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-sun-100 px-3 py-1 text-sm font-bold text-sun-700"><Icon name="star" className="h-4 w-4" /> 42</span>
        </div>
        <div className="mt-4 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 p-4 text-white">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/80">Keep going</p>
          <p className="mt-1 font-bold">Fractions and decimals</p>
          <div className="mt-3 h-2 rounded-full bg-white/30"><div className="h-2 w-2/3 rounded-full bg-white" /></div>
        </div>
        <p className="mt-5 text-sm font-bold">My subjects</p>
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {subjects.map((s) => (
            <div key={s.name} className={`rounded-xl bg-gradient-to-br p-3 text-white ${s.kid.gradient}`}>
              <span className="text-2xl">{s.emoji}</span>
              <p className="mt-1 text-sm font-bold">{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** A static picture of a student's home, in a browser frame, drawn in HTML. */
function ProductPreview() {
  return (
    <div className="overflow-hidden rounded-t-2xl border border-b-0 border-white/10 bg-white text-ink-900 shadow-2xl shadow-black/40" aria-hidden="true">
      <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-ink-200" /><span className="h-2.5 w-2.5 rounded-full bg-ink-200" /><span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
        <span className="mx-auto rounded-md bg-white px-10 py-0.5 text-[11px] text-ink-400">{BRAND.domain}</span>
      </div>
      <div className="grid sm:grid-cols-[180px_1fr]">
        <div className="hidden space-y-1 border-r border-ink-100 p-4 text-xs sm:block">
          {["Home", "Study plan", "Classes", "Materials", "Quizzes", "Mock exams", "Progress"].map((l, i) => (
            <p key={l} className={`rounded-md px-2.5 py-1.5 font-medium ${i === 0 ? "bg-brand-50 text-brand-800" : "text-ink-500"}`}>{l}</p>
          ))}
        </div>
        <div className="grid gap-4 bg-ink-50 p-5 text-left lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            <p className="text-lg font-bold">Welcome back, Priya</p>
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Continue learning</p>
              <p className="mt-1 font-semibold">Contract law: offer and acceptance</p>
              <div className="mt-3 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 w-3/5 rounded-full bg-brand-500" /></div>
              <div className="mt-3 flex items-center justify-between text-xs text-ink-500"><span>6 of 10 questions</span><span className="rounded-md bg-brand-700 px-3 py-1 font-semibold text-white">Resume</span></div>
            </div>
            <div className="rounded-xl border border-ink-100 bg-white p-4 text-sm">
              {[["Chapter 4: Algebra", 80], ["Essay writing", 35]].map(([t, p]) => (
                <div key={t} className="py-1.5">
                  <div className="flex justify-between text-xs"><span className="font-medium">{t}</span><span className="text-ink-400">{p}%</span></div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${p}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden space-y-4 lg:block">
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Next class</p>
              <p className="mt-1 font-semibold">Saturday class</p>
              <p className="text-xs text-ink-500">Today, 9:00</p>
              <p className="mt-3 rounded-md bg-brand-700 py-1.5 text-center text-xs font-semibold text-white">Join live class</p>
            </div>
            <div className="rounded-xl border border-ink-100 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Exam day</p>
              <p className="mt-1 text-2xl font-bold">84 <span className="text-sm font-medium text-ink-500">days to go</span></p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-brand-200 bg-brand-50 p-3 text-xs font-semibold text-brand-800">
              <Icon name="check" className="h-4 w-4" /> Feedback approved by your tutor
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** The small illustration beside each showcase row. */
function ShowcasePanel({ id }: { id: string }) {
  const frame = "rounded-2xl border border-ink-100 bg-ink-50 p-6 sm:p-8";
  const card = "rounded-xl border border-ink-100 bg-white p-4 shadow-sm";
  if (id === "teach") {
    return (
      <div className={frame} aria-hidden="true">
        <div className={card}>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">This week</p>
          {[["Mon", "Evening group", "18:00"], ["Wed", "Revision class", "18:30"], ["Sat", "Saturday class", "09:00"]].map(([d, n, t]) => (
            <div key={n} className="mt-3 flex items-center gap-3 text-sm">
              <span className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-brand-50 text-[11px] font-bold text-brand-800">{d}</span>
              <span className="flex-1 font-medium">{n}</span>
              <span className="text-ink-500">{t}</span>
            </div>
          ))}
        </div>
        <div className={`${card} mt-4 flex items-center gap-3 text-sm`}>
          <Icon name="file" className="h-5 w-5 text-ink-400" />
          <span className="flex-1 font-medium">Week 6 handout.pdf</span>
          <span className="rounded-full bg-ink-100 px-2 py-0.5 text-xs text-ink-600">View only</span>
        </div>
      </div>
    );
  }
  if (id === "learn") {
    return (
      <div className={frame} aria-hidden="true">
        <div className={card}>
          <div className="flex items-center justify-between">
            <p className="font-semibold">Mock exam 2</p>
            <span className="flex items-center gap-1 rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-semibold text-sun-700"><Icon name="clock" className="h-3.5 w-3.5" />1:42:10</span>
          </div>
          <p className="mt-1 text-sm text-ink-500">Answer 3 of 5 questions</p>
        </div>
        <div className={`${card} mt-4`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Your progress</p>
          <div className="mt-3 flex items-end gap-2">
            {[40, 55, 48, 62, 70, 78].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i === 5 ? "bg-brand-500" : "bg-brand-200"}`} style={{ height: `${h}px` }} />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={frame} aria-hidden="true">
      <div className={card}>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Answer from Priya</span>
          <span className="rounded-full bg-sun-100 px-2.5 py-0.5 text-xs font-medium text-sun-700">Ready for tutor review</span>
        </div>
        <p className="mt-3 text-sm text-ink-500">First marking: <span className="font-semibold text-ink-900">62 / 100</span></p>
        <div className="mt-3 space-y-1.5">
          <div className="h-2 w-full rounded bg-ink-100" /><div className="h-2 w-5/6 rounded bg-ink-100" /><div className="h-2 w-2/3 rounded bg-ink-100" />
        </div>
      </div>
      <div className={`${card} mt-4 flex items-center justify-between`}>
        <span className="text-sm font-medium">Your mark: 65 / 100</span>
        <span className="rounded-lg bg-brand-700 px-3 py-1.5 text-xs font-semibold text-white">Approve and release</span>
      </div>
    </div>
  );
}
