import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/audience";
import { PaperCode } from "@/components/acca/bits";
import { SampleQuiz } from "@/components/acca/quiz";
import { sample } from "@/components/acca/showcase";
import { Icon } from "@/components/icons";
import { examTotals } from "@/content/acca";
import { paperInfo } from "@/content/acca/info";
import { ACCA_PUBLIC, ACCA_SIGNUP } from "@/content/acca/text";
import { EXAM_FIELDS, EXAMS } from "@/content/exams/info";
import { EXAMS_PUBLIC as T } from "@/content/exams/text";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: T.metaTitle, description: T.meta, alternates: { canonical: "/exams" } };

export default async function ExamsLanding() {
  const user = await currentUser();
  const start = user?.role === "student" ? { href: "/student/exams", label: T.open } : ACCA_SIGNUP.open ? { href: "/signup?as=exams", label: T.cta } : { href: "#exams", label: T.see };
  const n = examTotals();
  const cta = <Link href={start.href} className="inline-flex min-h-13 items-center gap-2 rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{start.label} <Icon name="arrow" className="h-4 w-4" /></Link>;
  return (
    <div className="-my-10">
      <section className="bleed bg-blue-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)] lg:items-center lg:py-20">
          <div>
            <p className="font-semibold text-sun-300">{T.tag}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{T.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">{T.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">{cta}<a href="#exams" className="inline-flex min-h-13 items-center rounded-lg border border-white/30 px-6 font-semibold hover:bg-white/10">{T.see}</a></div>
            <dl className="mt-10 grid grid-cols-2 gap-5 sm:flex sm:gap-10">
              {(["papers", "lessons", "questions", "episodes"] as const).filter((k) => n[k] > 0).map((k) => (
                <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm text-blue-100">{T.facts[k]}</dt><dd className="text-3xl font-bold tabular-nums">{n[k].toLocaleString("en-GB")}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <p className="mb-3 text-center font-semibold">{ACCA_PUBLIC.tryTitle} <span className="font-normal text-blue-100">{ACCA_PUBLIC.tryText}</span></p>
            <SampleQuiz items={sample(["pmp.a2.1", "cams.a1.1", "cfa.a1.1", "nebosh.d2.1", "cisa.e1.1"])} end={start} />
          </div>
        </div>
      </section>

      <section id="exams" className="scroll-mt-16 py-14">
        <h2 className="text-3xl font-bold tracking-tight">{T.examsTitle}</h2>
        <p className="mt-2 text-ink-600">{T.examsText}</p>
        {EXAM_FIELDS.map((f) => (
          <div key={f.id} className="mt-8">
            <h3 className="font-bold">{f.name}</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {f.exams.map(paperInfo).map((e) => (
                <Link key={e.id} href={`/exams/${e.id}`} className="flex items-center gap-4 rounded-xl border border-ink-100 bg-white p-4 hover:border-blue-400">
                  <PaperCode code={e.code} level={e.level} className="h-14 w-16" />
                  <span><span className="block font-semibold leading-snug">{e.name}</span><span className="text-sm text-ink-500">{e.line}</span></span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-8 rounded-xl bg-blue-50 p-5">
          <p className="font-bold">{T.accaTitle}</p>
          <p className="mt-1 text-ink-700">{T.accaText} <Link href="/acca" className="font-semibold text-blue-700 underline">{T.accaLink}</Link></p>
        </div>
      </section>

      <section className="bleed bg-ink-50 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">{T.waysTitle}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {T.ways.map((w) => (
              <li key={w.t}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-800"><Icon name={w.icon} className="h-5 w-5" /></span>
                <h3 className="mt-3 text-lg font-bold">{w.t}</h3>
                <p className="mt-1 text-ink-600">{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14">
        <h2 className="mb-5 text-2xl font-bold">{T.faqTitle}</h2>
        <div className="max-w-3xl"><Faq items={T.faq} /></div>
        <div className="mt-8">{cta}</div>
        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-500">{EXAMS.map((e) => e.notice).join(" ")} {T.independent("these bodies")}</p>
      </section>
    </div>
  );
}
