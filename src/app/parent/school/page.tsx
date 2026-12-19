import Link from "next/link";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { AddHomeChildForm, ChildPasswordForm, SubjectPicker, type StageOption } from "@/components/home-school";
import { addHomeSubjects, learnTogether } from "@/app/homeschool-actions";
import { familySubmissions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { managedChildren } from "@/lib/scope";
import { ageFrom, familyCourses, mustLearnWithParent, syncChildLessons } from "@/lib/homeschool";
import { lessonsFor, STAGES, stageForGrade, YEAR_PLANS } from "@/content/homeschool/index";
import { HOME_SCHOOL_RULES, HOME_SCHOOL_TEXT, SUBJECTS } from "@/content/homeschool";
import { connection } from "next/server";

export const metadata = { title: "Home school" };

export default async function HomeSchoolPage() {
  const user = await requireUser("parent");
  await connection();
  const children = managedChildren(user.id);
  // New lessons in the programme reach children who started before they were written.
  for (const c of children) syncChildLessons(c.id);
  const courses = familyCourses(user.id);
  const toCheck = (await familySubmissions(user.id)).filter((s) => s.status !== "released").length;
  const stages: StageOption[] = STAGES.map((s) => ({
    grades: s.grades,
    name: s.name,
    ages: s.ages,
    subjects: s.subjects.map((x) => ({ id: x.id, name: SUBJECTS[x.id].name, lessons: Object.fromEntries(s.grades.map((g) => [g, lessonsFor(g, x.id).length])) })),
  }));

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`Welcome, ${user.name}`} title={HOME_SCHOOL_TEXT.title} />
      <p className="-mt-4 max-w-3xl text-ink-600">{HOME_SCHOOL_TEXT.intro}</p>

      {toCheck > 0 && (
        <Link href="/parent/school/review" className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-5 py-4 text-sm font-semibold text-sun-900 hover:bg-sun-100">
          <Icon name="clipboard" className="h-5 w-5" />
          {toCheck} written {toCheck === 1 ? "answer" : "answers"} to check
          <Icon name="arrow" className="ml-auto h-4 w-4" />
        </Link>
      )}

      <section className="space-y-4">
        <SectionTitle title="Your children" />
        {children.length === 0 && <p className="text-sm text-ink-500">{HOME_SCHOOL_TEXT.noChildren}</p>}
        {children.map((c) => {
          const mine = courses.filter((x) => x.student_id === c.id);
          const grade = mine.length ? Math.max(...mine.map((x) => x.grade)) : HOME_SCHOOL_RULES.minGrade;
          const stage = stageForGrade(grade);
          const option = stages.find((s) => s.grades.includes(grade));
          const age = ageFrom(c.birth_date);
          const withParent = mustLearnWithParent(c.birth_date);
          return (
            <Card key={c.id} className="space-y-4">
              <div className="flex flex-wrap items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-800">{c.name.slice(0, 1)}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold">{c.name}</p>
                  <p className="text-sm text-ink-500">
                    {age !== null ? `${age} years old · ` : ""}Grade {grade}{stage ? ` · ${stage.name}` : ""} · {withParent ? HOME_SCHOOL_TEXT.childWithParent : `${HOME_SCHOOL_TEXT.childSignInAlone} as “${c.email}”`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/parent/progress?child=${c.id}`} className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">Progress</Link>
                  <form action={learnTogether}>
                    <input type="hidden" name="child_id" value={c.id} />
                    <SubmitButton pending="Opening...">{HOME_SCHOOL_TEXT.learnTogether}</SubmitButton>
                  </form>
                </div>
              </div>
              {mine.length === 0 ? (
                <p className="text-sm text-ink-500">{HOME_SCHOOL_TEXT.noSubjects}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {mine.map((x) => (
                    <Link key={x.id} href={`/parent/school/plan?grade=${x.grade}#${x.subject}`} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold hover:opacity-80 ${SUBJECTS[x.subject]?.colour ?? "bg-ink-50"}`}>
                      <Icon name={SUBJECTS[x.subject]?.icon ?? "book"} className="h-3.5 w-3.5" />
                      {SUBJECTS[x.subject]?.name ?? x.title} · Grade {x.grade}
                    </Link>
                  ))}
                </div>
              )}
              <details className="rounded-lg border border-ink-100">
                <summary className="cursor-pointer px-4 py-2 text-sm font-semibold text-brand-700">{HOME_SCHOOL_TEXT.addSubjects}</summary>
                <form action={addHomeSubjects} className="space-y-3 border-t border-ink-100 p-4">
                  <input type="hidden" name="child_id" value={c.id} />
                  <input type="hidden" name="grade" value={grade} />
                  <SubjectPicker stage={option} grade={grade} taken={mine.filter((x) => x.grade === grade).map((x) => x.subject)} />
                  <SubmitButton pending="Adding...">Add subjects</SubmitButton>
                </form>
              </details>
              {!withParent && (
                <details className="rounded-lg border border-ink-100">
                  <summary className="cursor-pointer px-4 py-2 text-sm font-semibold text-ink-600">Child&apos;s password</summary>
                  <div className="border-t border-ink-100 p-4"><ChildPasswordForm childId={c.id} /></div>
                </details>
              )}
            </Card>
          );
        })}
      </section>

      <section>
        <SectionTitle title={HOME_SCHOOL_TEXT.addChild} />
        <Card>
          <p className="mb-4 text-sm text-ink-500">{HOME_SCHOOL_TEXT.addChildHelp}</p>
          <AddHomeChildForm stages={stages} />
        </Card>
      </section>

      <section>
        <SectionTitle title="The programme" />
        <div className="grid gap-4 md:grid-cols-2">
          {STAGES.map((s) => (
            <Card key={s.id}>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Ages {s.ages} · Grade {s.grades.join(", ")}</p>
              <p className="mt-1 font-semibold">{s.name}</p>
              <p className="mt-1 text-sm text-ink-600">{s.intro}</p>
              <p className="mt-2 text-xs text-ink-500">Leads to: {s.milestone}</p>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                {s.grades.filter((g) => YEAR_PLANS[g]).map((g) => (
                  <li key={g}>
                    <Link href={`/parent/school/plan?grade=${g}`} className="inline-block rounded-lg border border-ink-200 px-3 py-1.5 font-semibold text-brand-700 hover:bg-brand-50">
                      {HOME_SCHOOL_TEXT.yearPlanLink(g)}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-ink-500">{s.subjects.map((x) => SUBJECTS[x.id].name).join(" · ")}</p>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-500">{HOME_SCHOOL_TEXT.legalNote}</p>
      </section>
    </div>
  );
}
