import Link from "next/link";
import { notFound } from "next/navigation";
import { beginCourse, beginFinalTest, getCertificate } from "@/app/skills-actions";
import { Bar, PaperCode, Tile } from "@/components/acca/bits";
import { ActionButton, ActionForm } from "@/components/action-form";
import { Icon } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { Card } from "@/components/ui";
import { isSkill, skillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { certificatesOn, courseState, myCourses } from "@/lib/skills";

export async function generateMetadata({ params }: PageProps<"/student/skills/[course]">) {
  const { course } = await params;
  return { title: isSkill(course) ? skillInfo(course).name : T.homeTitle };
}

export default async function CoursePage({ params }: PageProps<"/student/skills/[course]">) {
  const user = await requireUser("student");
  const { course } = await params;
  if (!isSkill(course)) notFound();
  const info = skillInfo(course);
  const [s, mine] = await Promise.all([courseState(user.id, course), myCourses(user.id)]);
  const started = mine.includes(course);
  const on = certificatesOn();
  const go = (mode: string) => `/student/skills/practice?course=${course}&mode=${mode}`;
  const nextUp = s.progress.units.find((u) => u.right < u.total) ?? s.progress.units[0];
  return (
    <div className="space-y-8">
      <div>
        <Link href="/student/skills" className="text-sm font-medium text-ink-500 hover:text-ink-900">← {T.homeTitle}</Link>
        <div className="mt-3 flex items-center gap-4">
          <PaperCode code={info.code} level="course" className="h-14 w-16 text-lg" />
          <div><h1 className="text-2xl font-bold leading-tight tracking-tight">{info.name}</h1><p className="text-ink-600">{info.line}</p></div>
        </div>
      </div>
      {!started ? (
        <Card>
          <p className="font-semibold">{T.outcomes}</p>
          <ul className="mt-2 space-y-1.5">{info.outcomes.map((o) => <li key={o} className="flex gap-2"><Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />{o}</li>)}</ul>
          <form action={beginCourse} className="mt-5"><input type="hidden" name="course" value={course} /><SubmitButton pending={T.starting} className="min-h-13 w-full sm:w-auto sm:px-8">{T.start}</SubmitButton></form>
        </Card>
      ) : (
        <Card>
          <p className="mb-2 text-sm text-ink-600">{T.known(s.progress.right, s.progress.total)}</p>
          <Bar value={s.progress.right} total={s.progress.total} level="course" />
          <Link href={`/student/skills/${course}/${nextUp.id}`} className="mt-5 flex min-h-13 items-center justify-center rounded-xl bg-blue-700 px-8 font-bold text-white hover:bg-blue-800 sm:inline-flex">{T.go}: {nextUp.title}</Link>
        </Card>
      )}
      {started && (
        <div className="grid gap-3 sm:grid-cols-3">
          <Tile href={go("mix")} icon="bolt" title={T.quick} text={T.questions(s.progress.total)} />
          <Tile href={go(s.progress.due ? "due" : "mix")} icon="refresh" title={T.due} text={String(s.progress.due)} />
          <Tile href={go("weak")} icon="target" title={T.mistakes} text={String(s.progress.wrong)} />
        </div>
      )}
      <section>
        <h2 className="mb-3 font-semibold">{T.lessons}</h2>
        <Card className="divide-y divide-ink-100 p-0">
          {s.progress.units.map((u, i) => (
            <div key={u.id} className="flex items-center hover:bg-ink-50">
              <Link href={`/student/skills/${course}/${u.id}`} className="flex min-h-18 min-w-0 flex-1 items-center gap-4 py-3 pl-4 pr-2">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums ${u.right === u.total ? "bg-emerald-600 text-white" : "bg-ink-100 text-ink-700"}`}>{u.right === u.total ? "✓" : i + 1}</span>
                <span className="min-w-0 flex-1"><span className="block font-medium leading-snug">{u.title}</span><span className="text-sm text-ink-500">{started ? T.known(u.right, u.total) : u.summary}</span></span>
                {started && <span className="hidden w-28 sm:block"><Bar value={u.right} total={u.total} level="course" /></span>}
              </Link>
              {started && <Link href={`${go("unit")}&unit=${u.id}`} aria-label={`${T.practise}: ${u.title}`} title={T.practise} className="mr-3 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-800 hover:bg-blue-100"><Icon name="bolt" className="h-5 w-5" /></Link>}
            </div>
          ))}
        </Card>
      </section>
      {started && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="flex items-center gap-2 font-semibold"><Icon name="clock" className="h-5 w-5 text-blue-800" />{T.test.title}</h2>
            <p className="mt-1 text-sm text-ink-600">{T.test.facts}</p>
            {s.best && <p className={`mt-3 font-semibold ${s.passed ? "text-emerald-700" : "text-ink-800"}`}>{T.test.best(s.best.pc)}{s.passed ? ` · ${T.done}` : ""}</p>}
            {s.best && <Link href={`/student/skills/test/${s.best.id}`} className="text-sm font-semibold text-blue-700 underline">{T.test.result}</Link>}
            {s.openTest ? (
              <Link href={`/student/skills/test/${s.openTest}`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-6 font-bold text-white hover:bg-blue-800">{T.test.resume}</Link>
            ) : s.need > 0 ? (
              <p className="mt-4 rounded-lg bg-ink-50 p-3 text-sm"><strong className="block">{T.test.locked(s.need)}</strong>{T.test.lockedWhy}</p>
            ) : (
              <form action={beginFinalTest} className="mt-4">
                <input type="hidden" name="course" value={course} />
                <ul className="mb-3 list-disc space-y-1 pl-5 text-sm text-ink-600">{T.test.rules.map((r) => <li key={r}>{r}</li>)}</ul>
                <SubmitButton pending={T.starting} variant={s.passed ? "secondary" : "primary"} className="min-h-12 w-full">{s.best ? T.test.again : T.test.start}</SubmitButton>
              </form>
            )}
          </Card>
          <Card>
            <h2 className="flex items-center gap-2 font-semibold"><Icon name="star" className="h-5 w-5 text-sun-600" />{on || s.certificate ? T.cert.title : T.test.result}</h2>
            {s.certificate ? (
              <>
                <p className="mt-1 text-sm text-ink-600">{T.cert.number}: <span className="font-mono">{s.certificate.code}</span></p>
                <Link href={`/student/skills/${course}/certificate`} className="mt-4 flex min-h-12 items-center justify-center rounded-xl bg-emerald-700 px-6 font-bold text-white hover:bg-emerald-800">{T.cert.view}</Link>
              </>
            ) : !s.passed ? (
              <p className="mt-1 text-sm text-ink-600">{on ? T.cert.needPass : T.notYet}</p>
            ) : on ? (
              <ActionForm action={getCertificate} className="mt-1">
                <input type="hidden" name="course" value={course} />
                <p className="font-semibold text-emerald-700">{T.cert.ready}</p>
                <p className="mt-2 rounded-lg bg-ink-50 p-3 text-lg font-bold">{user.name}</p>
                <p className="mt-2 text-sm text-ink-600">{T.cert.nameHint}</p>
                <ActionButton pending={T.cert.claiming} className="mt-4 min-h-12 w-full">{T.cert.claim}</ActionButton>
              </ActionForm>
            ) : (
              <><p className="mt-1 font-semibold text-emerald-700">{T.test.pass}</p><p className="mt-2 text-sm text-ink-600">{T.cert.soon}</p></>
            )}
          </Card>
        </div>
      )}
      <Card>
        <dl className="space-y-3">
          <div><dt className="text-sm text-ink-500">{T.forWho}</dt><dd className="font-medium">{info.audience}</dd></div>
          <div><dt className="text-sm text-ink-500">{T.lessons}</dt><dd className="font-medium">{T.lessonCount(s.progress.units.length)} · {T.hours(info.hours)}</dd></div>
          {info.law && <div><dt className="text-sm text-ink-500">{T.law}</dt><dd className="font-medium">{info.law}</dd><dd className="mt-1 text-sm text-ink-600">{T.lawWarn}</dd></div>}
        </dl>
      </Card>
    </div>
  );
}
