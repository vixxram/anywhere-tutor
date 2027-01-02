import Link from "next/link";
import { beginCourse } from "@/app/skills-actions";
import { PaperCode } from "@/components/acca/bits";
import { SubmitButton } from "@/components/submit-button";
import { SKILL_GROUPS, SKILLS, type SkillId, type SkillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";

/** Every course, by group. `mine` are shown as started; `href` makes each card a link (the public pages). */
export function CourseGrid({ mine = [], href }: { mine?: SkillId[]; href?: (id: SkillId) => string }) {
  return (
    <div className="space-y-8">
      {SKILL_GROUPS.map((g) => (
        <section key={g.id}>
          <h3 className="font-bold">{g.name}</h3>
          <p className="text-sm text-ink-500">{g.note}</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {SKILLS.filter((s) => s.group === g.id).map((s) => href ? (
              <Link key={s.id} href={href(s.id)} className="flex items-center gap-4 rounded-xl border border-ink-100 bg-white p-4 hover:border-emerald-500"><CourseLine info={s} /></Link>
            ) : (
              <div key={s.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-ink-100 bg-white p-4">
                <div className="flex min-w-0 flex-1 basis-56 items-center gap-4"><CourseLine info={s} /></div>
                {mine.includes(s.id) ? (
                  <Link href={`/student/skills/${s.id}`} className="inline-flex min-h-11 items-center rounded-lg px-4 font-semibold text-blue-700 ring-1 ring-ink-200 hover:bg-ink-50">{T.open}</Link>
                ) : (
                  <form action={beginCourse}><input type="hidden" name="course" value={s.id} /><SubmitButton pending={T.starting} variant="secondary" className="min-h-11">{T.start}</SubmitButton></form>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function CourseLine({ info }: { info: SkillInfo }) {
  return (
    <>
      <PaperCode code={info.code} level="course" className="h-14 w-16" />
      <span className="min-w-0"><span className="block font-semibold leading-snug">{info.name}</span><span className="block text-sm text-ink-500">{info.line}</span><span className="mt-1 block text-xs font-medium text-ink-500">{T.hours(info.hours)}</span></span>
    </>
  );
}
