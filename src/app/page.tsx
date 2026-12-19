import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { AUDIENCES, BRAND, FAQ, FEATURES, HIGHLIGHTS, HOW_IT_WORKS } from "@/content/brand";
import { BEFORE_AFTER, FINAL_CTA, HERO, SHOWCASE, TUTOR_BENEFITS, TUTOR_PITCH } from "@/content/landing";
import { COURSE_TYPE_LIST, type CourseTypeId } from "@/content/course-types";
import { HOME_SCHOOL_TEXT } from "@/content/homeschool";
import { Icon } from "@/components/icons";
import { tutorPageFor } from "@/content/tutor-pages";

// Icon for each kind of course (visual only; the wording is in course-types.ts).
const TYPE_ICON: Record<CourseTypeId, string> = { bar_exam: "scale", school: "school", language: "globe", professional: "briefcase", homeschool: "home" };

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="-my-10">
      {/* Hero: dark, centred, one clear action, the product right under it. */}
      <section className="bleed relative overflow-hidden bg-ink-950 text-white">
        <div className="pointer-events-none absolute left-1/2 top-[-30%] h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-brand-600/25 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-20 text-center sm:pt-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-ink-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sun-400" /> {HERO.pill}
          </p>
          <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{BRAND.headline}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-300">{BRAND.description}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 font-semibold text-white hover:bg-brand-400">
              {HERO.studentCta} <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="#tutors" className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white hover:bg-white/10">{HERO.tutorCta}</Link>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink-300">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-brand-300" />{h}</li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto max-w-5xl px-6">
          <ProductPreview />
        </div>
      </section>

      {/* Kinds of courses, as a quiet strip. */}
      <section className="mx-auto max-w-5xl py-14">
        <p className="text-center text-sm font-medium text-ink-500">One platform for every kind of tutor</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_TYPE_LIST.map((t) => {
            const page = tutorPageFor(t.id);
            return (
              <Link key={t.id} href={page ? `/for/${page.slug}` : "#tutors"} className="group flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-3 transition hover:border-brand-300 hover:bg-brand-50/40 hover:shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-700 group-hover:bg-white group-hover:text-brand-700"><Icon name={TYPE_ICON[t.id]} className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">{page?.card.title ?? t.name}</span>
                  <span className="block text-xs text-ink-500">{page?.card.text ?? t.audience}</span>
                </span>
                <Icon name="arrow" className="h-4 w-4 shrink-0 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-700" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Home schooling, for parents. */}
      <section className="mx-auto mb-14 max-w-5xl">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm"><Icon name="home" className="h-6 w-6" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{HOME_SCHOOL_TEXT.landingEyebrow}</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight">{HOME_SCHOOL_TEXT.landingTitle}</h2>
            <p className="mt-1 text-sm text-ink-600">{HOME_SCHOOL_TEXT.landingText}</p>
          </div>
          <Link href="/signup?as=home" className="shrink-0 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800">{HOME_SCHOOL_TEXT.landingCta}</Link>
        </div>
      </section>

      {/* Alternating showcase rows. */}
      <section id="how" className="scroll-mt-20 space-y-24 border-t border-ink-100 py-24">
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
            </div>
            <div className={i % 2 ? "lg:order-1" : ""}><ShowcasePanel id={row.id} /></div>
          </div>
        ))}
      </section>

      {/* Why tutors choose NuLekol: the benefits, then a before-and-after week. */}
      <section id="tutors" className="scroll-mt-20 border-t border-ink-100 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-700">{TUTOR_BENEFITS.eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{TUTOR_BENEFITS.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-500">{TUTOR_BENEFITS.text}</p>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {TUTOR_BENEFITS.items.map((b) => (
            <div key={b.title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Icon name={b.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{b.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-ink-100">
          <div className="grid grid-cols-[1fr_1fr] bg-ink-50 text-sm font-semibold sm:grid-cols-[0.8fr_1fr_1fr]">
            <p className="hidden px-5 py-3.5 sm:block">{BEFORE_AFTER.title}</p>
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

      {/* Everything included. */}
      <section id="features" className="bleed scroll-mt-16 bg-ink-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Everything included" title="A complete online school" text="From the first class to the final mock exam, tutors and students have what they need." />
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

      {/* How a course runs, step by step. */}
      <section className="py-24">
        <SectionHeading eyebrow="How it works" title="Your tutor stays in charge" text="Marking is faster for tutors, and students still get feedback from the person who teaches them." />
        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="border-t-2 border-ink-900 pt-5">
              <span className="text-sm font-semibold text-brand-700">Step {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* For tutors, on a dark band. */}
      <section id="start" className="bleed scroll-mt-16 bg-brand-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-brand-200">{AUDIENCES.tutors.title}</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{TUTOR_PITCH.title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-100/90">{TUTOR_PITCH.text}</p>
            <Link href="/signup" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 font-semibold text-brand-900 hover:bg-brand-50">
              {AUDIENCES.tutors.cta} <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <ul className="space-y-3">
            {TUTOR_PITCH.points.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl bg-white/[0.07] px-5 py-4 ring-1 ring-white/10">
                <Icon name="check" className="h-5 w-5 shrink-0 text-sun-300" />{p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions: heading on the left, answers on the right. */}
      <section id="faq" className="grid scroll-mt-20 gap-10 py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm font-semibold text-brand-700">Questions</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Frequently asked</h2>
          <p className="mt-3 text-ink-500">{AUDIENCES.students.text}</p>
        </div>
        <div className="divide-y divide-ink-100 border-y border-ink-100">
          {FAQ.map((f) => (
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

      {/* Final call to action. */}
      <section className="mb-16 rounded-2xl bg-ink-950 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{FINAL_CTA.title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-ink-300">{FINAL_CTA.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3.5 font-semibold text-white hover:bg-brand-400">
            {AUDIENCES.students.cta} <Icon name="arrow" className="h-4 w-4" />
          </Link>
          <Link href="/login" className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold hover:bg-white/10">Sign in</Link>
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
