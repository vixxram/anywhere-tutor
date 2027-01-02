import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PaperCode } from "@/components/acca/bits";
import { SampleQuiz } from "@/components/acca/quiz";
import { sample } from "@/components/acca/showcase";
import { Icon } from "@/components/icons";
import { unitsOf } from "@/content/acca";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { isSkill, skillInfo } from "@/content/skills/info";
import { SKILLS_PUBLIC as P, SKILLS_TEXT as T } from "@/content/skills/text";
import { currentUser } from "@/lib/auth";
import { certificatesOn } from "@/lib/skills";

export async function generateMetadata({ params }: PageProps<"/skills/[course]">): Promise<Metadata> {
  const { course } = await params;
  if (!isSkill(course)) return {};
  const info = skillInfo(course);
  return { title: `${info.name}: ${T.name}`, description: `${info.line} ${info.audience}`, alternates: { canonical: `/skills/${course}` } };
}

export default async function CourseLanding({ params }: PageProps<"/skills/[course]">) {
  const { course } = await params;
  if (!isSkill(course)) notFound();
  await connection();
  const info = skillInfo(course);
  const units = unitsOf(course);
  const user = await currentUser();
  const withCert = certificatesOn();
  const start = user?.role === "student" ? { href: `/student/skills/${course}`, label: T.start } : ACCA_SIGNUP.open ? { href: `/signup?as=skills&paper=${course}`, label: T.start } : null;
  const facts = [
    [T.lessons, `${T.lessonCount(units.length)} · ${T.hours(info.hours)}`],
    [T.test.title, T.test.facts],
    [T.forWho, info.audience],
    ...(info.law ? [[T.law, info.law]] : []),
  ];
  return (
    <div>
      <Link href="/skills" className="text-sm font-medium text-ink-500 hover:text-ink-900">← {T.name}</Link>
      <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)]">
        <div>
          <PaperCode code={info.code} level="course" className="h-14 w-18 text-xl" />
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{info.name}</h1>
          <p className="mt-3 text-lg text-ink-600">{info.line}</p>
          {start ? <Link href={start.href} className="mt-6 inline-flex min-h-13 items-center rounded-lg bg-blue-700 px-6 font-semibold text-white hover:bg-blue-800">{start.label}</Link> : <p className="mt-4 text-sm text-ink-600">{ACCA_SIGNUP.paused.text}</p>}
          <h2 className="mt-8 font-bold">{T.outcomes}</h2>
          <ul className="mt-2 space-y-1.5">{info.outcomes.map((o) => <li key={o} className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />{o}</li>)}</ul>
          <dl className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
            {facts.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]"><dt className="text-sm text-ink-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <p className="mt-3 text-sm text-ink-600">{P.ways(withCert)[3].d}</p>
        </div>
        <div className="self-start rounded-3xl bg-ink-50 p-3 sm:p-5">
          <h2 className="mb-3 font-semibold">{P.samples}</h2>
          <SampleQuiz items={sample([0, 2, 3, 5, 7].filter((i) => units[i]).map((i) => units[i].questions[0].key))} end={start ?? { href: "/skills", label: T.name }} />
        </div>
      </div>
      <section className="mt-14">
        <h2 className="text-2xl font-bold">{P.syllabus}</h2>
        <p className="mt-2 text-ink-600">{P.contents(units.length, units.reduce((n, u) => n + u.questions.length, 0))}</p>
        <ol className="mt-4 divide-y divide-ink-100 border-y border-ink-100">
          {units.map((u, i) => <li key={u.id} className="flex gap-4 py-4"><span className="w-6 shrink-0 font-bold tabular-nums text-emerald-800">{i + 1}</span><span><span className="block font-semibold">{u.title}</span><span className="text-ink-600">{u.summary}</span></span></li>)}
        </ol>
      </section>
      {info.law && <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-600">{T.lawWarn}</p>}
    </div>
  );
}
