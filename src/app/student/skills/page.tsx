import Link from "next/link";
import { Bar, PaperCode } from "@/components/acca/bits";
import { CourseGrid } from "@/components/skills/bits";
import { Icon } from "@/components/icons";
import { Card, SectionTitle } from "@/components/ui";
import { skillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { courseState, myCourses } from "@/lib/skills";

export const metadata = { title: T.homeTitle };

export default async function SkillsHome() {
  const user = await requireUser("student");
  const mine = await myCourses(user.id);
  const states = await Promise.all(mine.map((c) => courseState(user.id, c)));
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-emerald-900 p-6 text-white sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{T.homeTitle}</h1>
        <p className="mt-2 max-w-xl text-emerald-100">{T.homeLead}</p>
      </section>
      {states.length > 0 && (
        <section>
          <SectionTitle title={T.mine} />
          <div className="grid gap-3 lg:grid-cols-2">
            {states.map((s) => {
              const info = skillInfo(s.course);
              return (
                <Card key={s.course} className="p-0">
                  <Link href={`/student/skills/${s.course}`} className="flex items-center gap-4 rounded-xl p-4 hover:bg-ink-50">
                    <PaperCode code={info.code} level="course" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{info.name}</p>
                      <p className="mb-2 text-sm text-ink-500">{s.passed ? `${T.done} · ${s.best?.pc}%` : T.known(s.progress.right, s.progress.total)}</p>
                      <Bar value={s.progress.right} total={s.progress.total} level="course" />
                    </div>
                    {s.passed ? <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white"><Icon name="check" className="h-5 w-5" /></span> : <Icon name="arrow" className="h-5 w-5 shrink-0 text-ink-400" />}
                  </Link>
                </Card>
              );
            })}
          </div>
        </section>
      )}
      <section>
        <SectionTitle title={states.length ? T.more : T.all} />
        <CourseGrid mine={mine} />
      </section>
    </div>
  );
}
