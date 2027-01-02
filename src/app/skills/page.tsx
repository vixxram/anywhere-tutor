import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/audience";
import { SampleQuiz } from "@/components/acca/quiz";
import { sample } from "@/components/acca/showcase";
import { CourseGrid } from "@/components/skills/bits";
import { Icon } from "@/components/icons";
import { unitsOf } from "@/content/acca";
import { ACCA_PUBLIC, ACCA_SIGNUP } from "@/content/acca/text";
import { SKILLS } from "@/content/skills/info";
import { SKILLS_PUBLIC as T } from "@/content/skills/text";
import { currentUser } from "@/lib/auth";
import { certificatesOn } from "@/lib/skills";
import { connection } from "next/server";

export const metadata: Metadata = { title: T.metaTitle, description: T.meta, alternates: { canonical: "/skills" } };

export default async function SkillsLanding() {
  await connection();
  const user = await currentUser();
  const withCert = certificatesOn();
  const start = user?.role === "student" ? { href: "/student/skills", label: T.openMine } : ACCA_SIGNUP.open ? { href: "/signup?as=skills", label: T.cta } : { href: "#courses", label: T.see };
  const units = SKILLS.flatMap((s) => unitsOf(s.id));
  const n = { courses: SKILLS.length, lessons: units.length, questions: units.reduce((t, u) => t + u.questions.length, 0) };
  const cta = <Link href={start.href} className="inline-flex min-h-13 items-center gap-2 rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{start.label} <Icon name="arrow" className="h-4 w-4" /></Link>;
  return (
    <div className="-my-10">
      <section className="bleed bg-emerald-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)] lg:items-center lg:py-20">
          <div>
            <p className="font-semibold text-sun-300">{T.tag}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{T.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-100">{T.lead(withCert)}</p>
            <div className="mt-7 flex flex-wrap gap-3">{cta}<a href="#courses" className="inline-flex min-h-13 items-center rounded-lg border border-white/30 px-6 font-semibold hover:bg-white/10">{T.see}</a></div>
            <dl className="mt-10 flex gap-10">
              {(["courses", "lessons", "questions"] as const).map((k) => (
                <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm text-emerald-100">{T.facts[k]}</dt><dd className="text-3xl font-bold tabular-nums">{n[k].toLocaleString("en-GB")}</dd></div>
              ))}
            </dl>
          </div>
          <div>
            <p className="mb-3 text-center font-semibold">{ACCA_PUBLIC.tryTitle} <span className="font-normal text-emerald-100">{ACCA_PUBLIC.tryText}</span></p>
            <SampleQuiz items={sample(["ai.a3.1", "excel.a4.1", "service.a3.1", "cyber.a2.1", "lead.a3.1"])} end={start} />
          </div>
        </div>
      </section>

      <section id="courses" className="scroll-mt-16 py-14">
        <h2 className="text-3xl font-bold tracking-tight">{T.coursesTitle}</h2>
        <p className="mb-8 mt-2 text-ink-600">{T.coursesText}</p>
        <CourseGrid href={(id) => `/skills/${id}`} />
      </section>

      <section className="bleed bg-ink-50 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold tracking-tight">{T.waysTitle}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {T.ways(withCert).map((w) => (
              <li key={w.t}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><Icon name={w.icon} className="h-5 w-5" /></span>
                <h3 className="mt-3 text-lg font-bold">{w.t}</h3>
                <p className="mt-1 text-ink-600">{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14">
        <h2 className="mb-5 text-2xl font-bold">{T.faqTitle}</h2>
        <div className="max-w-3xl"><Faq items={T.faq(withCert)} /></div>
        <div className="mt-8 flex flex-wrap items-center gap-5">{cta}<Link href="/exams" className="font-semibold text-blue-700 underline">{T.examsLink}</Link></div>
      </section>
    </div>
  );
}
