import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { AUDIENCES, BRAND, FAQ, FEATURES, HIGHLIGHTS, HOW_IT_WORKS } from "@/content/brand";
import { COURSE_TYPE_LIST, type CourseTypeId } from "@/content/course-types";
import { Icon } from "@/components/icons";

// Colour and icon for each kind of course (visual only; the wording is in course-types.ts).
const TYPE_STYLE: Record<CourseTypeId, { icon: string; tile: string; chip: string }> = {
  bar_exam: { icon: "scale", tile: "from-indigo-500 to-violet-600", chip: "text-indigo-700 bg-indigo-50" },
  school: { icon: "school", tile: "from-sky-500 to-cyan-500", chip: "text-sky-700 bg-sky-50" },
  language: { icon: "globe", tile: "from-emerald-500 to-teal-500", chip: "text-emerald-700 bg-emerald-50" },
  professional: { icon: "briefcase", tile: "from-orange-500 to-rose-500", chip: "text-orange-700 bg-orange-50" },
};
const FEATURE_TINTS = [
  "bg-indigo-100 text-indigo-700",
  "bg-fuchsia-100 text-fuchsia-700",
  "bg-sky-100 text-sky-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-rose-100 text-rose-700",
  "bg-violet-100 text-violet-700",
  "bg-teal-100 text-teal-700",
];
const STEP_TINTS = ["bg-indigo-600", "bg-fuchsia-600", "bg-orange-500", "bg-emerald-600"];

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="-mt-2 space-y-24 pb-4">
      {/* Hero */}
      <section className="brand-gradient relative overflow-hidden rounded-3xl px-6 py-14 text-white shadow-xl shadow-indigo-900/20 sm:px-12 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm font-medium ring-1 ring-white/25">
              <Icon name="star" className="h-4 w-4" /> {BRAND.tagline}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{BRAND.headline}</h1>
            <p className="mt-5 max-w-xl text-lg text-indigo-50">{BRAND.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg hover:bg-indigo-50">
                {AUDIENCES.students.cta} <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/login" className="rounded-full px-6 py-3 font-semibold text-white ring-1 ring-white/60 hover:bg-white/10">Sign in</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-indigo-50">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-amber-200" />{h}</li>
              ))}
            </ul>
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* Kinds of courses */}
      <section>
        <SectionHeading eyebrow="One platform, many schools" title="Built for every kind of tutor" text="Each course runs with the wording, question styles and marking of its own kind of teaching." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_TYPE_LIST.map((t) => {
            const st = TYPE_STYLE[t.id];
            return (
              <div key={t.id} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow ${st.tile}`}>
                  <Icon name={st.icon} className="h-6 w-6" />
                </span>
                <p className={`mt-5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.chip}`}>{t.audience}</p>
                <h3 className="mt-2 text-lg font-bold">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{t.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section>
        <SectionHeading eyebrow="Everything in one place" title="A complete online school" text="From the first class to the final mock exam, tutors and students have what they need." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${FEATURE_TINTS[i % FEATURE_TINTS.length]}`}>
                <Icon name={f.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="rounded-3xl bg-white px-6 py-14 shadow-sm ring-1 ring-slate-200 sm:px-12">
        <SectionHeading eyebrow="How it works" title="Your tutor stays in charge" text="Marking is faster for tutors, and students still get feedback from the person who teaches them." />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="relative">
              <span className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white shadow ${STEP_TINTS[i]}`}>{i + 1}</span>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Audiences */}
      <section className="grid gap-6 lg:grid-cols-2">
        <AudienceCard tone="from-sky-500 to-indigo-600" icon="school" {...AUDIENCES.students} href="/signup" />
        <AudienceCard tone="from-fuchsia-600 to-orange-500" icon="briefcase" {...AUDIENCES.tutors} href="/signup" />
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Frequently asked" />
        <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-6 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {f.q}
                <span className="ml-4 text-xl text-indigo-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final call to action */}
      <section className="brand-gradient rounded-3xl px-6 py-12 text-center text-white shadow-xl shadow-fuchsia-900/20">
        <h2 className="text-3xl font-extrabold tracking-tight">Ready to start learning?</h2>
        <p className="mx-auto mt-3 max-w-xl text-indigo-50">Ask your tutor for your course code, then create your account in a minute.</p>
        <Link href="/signup" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow-lg hover:bg-indigo-50">
          {AUDIENCES.students.cta} <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="brand-text text-sm font-bold uppercase tracking-widest">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-lg text-slate-600">{text}</p>}
    </div>
  );
}

function AudienceCard({ title, text, cta, href, tone, icon }: { title: string; text: string; cta: string; href: string; tone: string; icon: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-8 text-white shadow-lg ${tone}`}>
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <Icon name={icon} className="h-9 w-9" />
      <h3 className="mt-4 text-2xl font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-white/90">{text}</p>
      <Link href={href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-100">
        {cta} <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </div>
  );
}

/** A small, static picture of a student's home in NuLekol, drawn in HTML. */
function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-md" aria-hidden="true">
      <div className="rotate-1 rounded-2xl bg-white p-5 text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">Your learning</p>
            <p className="font-bold">Good evening, Priya</p>
          </div>
          <span className="brand-gradient flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white">P</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[["3", "Feedback ready", "bg-emerald-50 text-emerald-700"], ["72", "Average mark", "bg-indigo-50 text-indigo-700"], ["2", "Mocks to sit", "bg-orange-50 text-orange-700"]].map(([v, l, c]) => (
            <div key={l} className={`rounded-xl p-2 ${c}`}>
              <p className="text-xl font-extrabold">{v}</p>
              <p className="text-[11px] font-medium">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-indigo-50 p-3">
          <Icon name="video" className="h-5 w-5 text-indigo-600" />
          <div className="flex-1 text-sm"><p className="font-semibold">Saturday class</p><p className="text-xs text-slate-500">Today, 9:00</p></div>
          <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">Join</span>
        </div>
        <div className="mt-3 space-y-2">
          {[["Chapter 4: Algebra", 80, "bg-sky-500"], ["Contract law: offer", 55, "bg-fuchsia-500"], ["Essay writing", 35, "bg-orange-500"]].map(([t, p, c]) => (
            <div key={t as string}>
              <div className="flex justify-between text-xs"><span className="font-medium">{t}</span><span className="text-slate-500">{p}%</span></div>
              <div className="mt-1 h-2 rounded-full bg-slate-100"><div className={`h-2 rounded-full ${c}`} style={{ width: `${p}%` }} /></div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-6 -left-6 -rotate-3 rounded-xl bg-white px-4 py-3 text-sm text-slate-900 shadow-xl">
        <p className="flex items-center gap-2 font-semibold"><Icon name="check" className="h-4 w-4 text-emerald-600" />Feedback approved</p>
        <p className="text-xs text-slate-500">by your tutor, 2 min ago</p>
      </div>
    </div>
  );
}
