import Link from "next/link";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { AddHomeChildForm, ChildPasswordForm, SubjectPicker, type StageOption } from "@/components/home-school";
import { addHomeSubjects, learnTogether } from "@/app/homeschool-actions";
import { createPartnerCode, removePartnerAction } from "@/app/actions";
import { familyOwner, familyPartners, parentName } from "@/lib/household";
import { partnerCodeOf } from "@/lib/family";
import { PARTNER_TEXT } from "@/content/family";
import { familySubmissions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { managedChildren } from "@/lib/scope";
import { ageFrom, familyCourses, mustLearnWithParent, syncChildLessons } from "@/lib/homeschool";
import { lessonsFor, STAGES, stageForGrade, YEAR_PLANS } from "@/content/homeschool/index";
import { HOME_SCHOOL_RULES, HOME_SCHOOL_TEXT, SUBJECTS, TIME_TEXT, TODAY_TEXT } from "@/content/homeschool";
import { formatMinutes, lessonTime, SCHOOL_WEEKS, sizeOf } from "@/content/homeschool/timing";
import { stepsPlan } from "@/lib/steps";
import { LEVELS } from "@/content/steps/levels";
import { connection } from "next/server";

export const metadata = { title: "Home school" };

export default async function HomeSchoolPage() {
  const user = await requireUser("parent");
  await connection();
  const children = managedChildren(user.id);
  // New lessons in the programme reach children who started before they were written.
  for (const c of children) syncChildLessons(c.id);
  const courses = familyCourses(user.id);
  const plans = new Map((await Promise.all(children.map((c) => stepsPlan(c.id)))).flatMap((p) => (p ? [[p.child_id, p] as const] : [])));
  const ownerId = familyOwner(user.id);
  const isOwner = ownerId === user.id;
  const partners = isOwner ? familyPartners(user.id) : [];
  const partnerCode = isOwner ? partnerCodeOf(user.id) : null;
  const ownerName = isOwner ? null : parentName(ownerId);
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
          const steps = plans.get(c.id);
          // Children on Prof Lakaz only: their own grade, and no lessons to offer below the programme.
          const below = !mine.length && steps ? steps.grade - 1 < HOME_SCHOOL_RULES.minGrade : false;
          const grade = mine.length ? Math.max(...mine.map((x) => x.grade)) : steps ? Math.max(HOME_SCHOOL_RULES.minGrade, steps.grade - 1) : HOME_SCHOOL_RULES.minGrade;
          const stage = stageForGrade(grade);
          const option = stages.find((s) => s.grades.includes(grade));
          const age = ageFrom(c.birth_date);
          const withParent = mustLearnWithParent(c.birth_date);
          // The usual time for this grade's lessons in the child's subjects, spread over the school year.
          const yearTimes = mine
            .filter((x) => x.grade === grade)
            .flatMap((x) => lessonsFor(x.grade, x.subject).map((l) => lessonTime(sizeOf(l.lesson, x.subject), { withParent })));
          const weekChild = Math.round(yearTimes.reduce((n, t) => n + t.child, 0) / SCHOOL_WEEKS / 5) * 5;
          const weekParent = Math.round(yearTimes.reduce((n, t) => n + t.parent, 0) / SCHOOL_WEEKS / 5) * 5;
          return (
            <Card key={c.id} className="space-y-4">
              <div className="flex flex-wrap items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-800">{c.name.slice(0, 1)}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-lg font-semibold">{c.name}</p>
                  <p className="text-sm text-ink-500">
                    {age !== null ? `${age} years old · ` : ""}{below ? LEVELS[steps!.grade].name : `Grade ${grade}`}{stage && !below ? ` · ${stage.name}` : ""} · {withParent ? HOME_SCHOOL_TEXT.childWithParent : `${HOME_SCHOOL_TEXT.childSignInAlone} as “${c.email}”`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/parent/today?child=${c.id}`} className="rounded-lg border border-sun-300 bg-sun-50 px-4 py-2 text-sm font-semibold text-sun-900 hover:bg-sun-100">{TODAY_TEXT.planLink}</Link>
                  <Link href={`/parent/progress?child=${c.id}`} className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">Progress</Link>
                  <form action={learnTogether}>
                    <input type="hidden" name="child_id" value={c.id} />
                    <SubmitButton pending="Opening...">{HOME_SCHOOL_TEXT.learnTogether}</SubmitButton>
                  </form>
                </div>
              </div>
              {mine.length === 0 ? (
                <p className="text-sm text-ink-500">{below ? HOME_SCHOOL_TEXT.belowProgramme(HOME_SCHOOL_RULES.minGrade) : HOME_SCHOOL_TEXT.noSubjects}</p>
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
              {weekChild > 0 && (
                <p className="flex gap-2 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-900">
                  <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{TIME_TEXT.weekly(c.name, formatMinutes(weekChild), formatMinutes(weekParent), SCHOOL_WEEKS)} {TIME_TEXT.weeklyExtra}</span>
                </p>
              )}
              <Link href={`/parent/prof-lakaz?child=${c.id}`} className="flex items-center gap-2 rounded-lg border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-900 hover:bg-brand-100">
                <Icon name="target" className="h-4 w-4" /> {steps ? HOME_SCHOOL_TEXT.stepsOpen : HOME_SCHOOL_TEXT.stepsStart}
                <Icon name="arrow" className="ml-auto h-4 w-4" />
              </Link>
              {!below && <details className="rounded-lg border border-ink-100">
                <summary className="cursor-pointer px-4 py-2 text-sm font-semibold text-brand-700">{HOME_SCHOOL_TEXT.addSubjects}</summary>
                <form action={addHomeSubjects} className="space-y-3 border-t border-ink-100 p-4">
                  <input type="hidden" name="child_id" value={c.id} />
                  <input type="hidden" name="grade" value={grade} />
                  <SubjectPicker stage={option} grade={grade} taken={mine.filter((x) => x.grade === grade).map((x) => x.subject)} />
                  <SubmitButton pending="Adding...">Add subjects</SubmitButton>
                </form>
              </details>}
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
          <p className="mb-4 text-sm"><Link href="/parent/prof-lakaz" className="font-semibold text-brand-700 underline">{HOME_SCHOOL_TEXT.stepsYounger(HOME_SCHOOL_RULES.minGrade)}</Link></p>
          <AddHomeChildForm stages={stages} />
        </Card>
      </section>

      <section>
        <SectionTitle title={PARTNER_TEXT.title} />
        <Card className="space-y-4">
          {isOwner ? (
            <>
              <p className="text-sm text-ink-600">{PARTNER_TEXT.intro}</p>
              {partners.length > 0 ? (
                <ul className="divide-y divide-ink-100 rounded-lg border border-ink-100">
                  {partners.map((p) => (
                    <li key={p.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun-100 font-bold text-sun-700">{p.name.slice(0, 1)}</span>
                      <span className="flex-1 font-medium">{p.name}</span>
                      <form action={removePartnerAction}>
                        <input type="hidden" name="partner_id" value={p.id} />
                        <button className="text-sm text-red-700 underline">{PARTNER_TEXT.remove}</button>
                      </form>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-ink-500">{PARTNER_TEXT.noPartner}</p>
              )}
              {partnerCode && (
                <p className="rounded-lg bg-sun-50 px-4 py-3 text-sm text-ink-800">
                  <span className="mr-2 font-mono text-base font-bold tracking-widest">{partnerCode}</span>
                  {PARTNER_TEXT.codeHelp(partnerCode)}
                </p>
              )}
              <form action={createPartnerCode}>
                <SubmitButton pending="Creating...">{partnerCode ? PARTNER_TEXT.newCode : PARTNER_TEXT.makeCode}</SubmitButton>
              </form>
            </>
          ) : (
            <p className="text-sm text-ink-600">{PARTNER_TEXT.sharedWith(ownerName ?? "")}</p>
          )}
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
