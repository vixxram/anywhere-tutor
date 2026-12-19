import { SubmitButton } from "./submit-button";
import { Markdown } from "./ui";
import { EXAM_GRADE, EXAM_PROGRAMMES, lessonsFor, syllabusOptions, type SubjectId } from "@/content/homeschool/index";
import { SUBJECTS, SYLLABUS_TEXT } from "@/content/homeschool";

/** "Grade 10 Physics (SC)" for a ready-made syllabus, or the exam course's own label. */
export function syllabusLabel(grade: number, subject: string) {
  if (grade === EXAM_GRADE) return EXAM_PROGRAMMES[subject as SubjectId]?.label ?? subject;
  return `Grade ${grade} ${SUBJECTS[subject as SubjectId]?.name ?? subject} (${SYLLABUS_TEXT.stage(grade)})`;
}

/** A select of every ready-made syllabus, grouped by grade. Value is "grade:subject". */
export function SyllabusSelect({ name = "syllabus", allowNone = false, className = "" }: { name?: string; allowNone?: boolean; className?: string }) {
  const options = syllabusOptions();
  const grades = [...new Set(options.map((o) => o.grade))];
  return (
    <select name={name} required={!allowNone} defaultValue="" className={className}>
      <option value="" disabled={!allowNone}>{allowNone ? SYLLABUS_TEXT.none : "Choose…"}</option>
      {grades.map((g) => (
        <optgroup key={g} label={g === EXAM_GRADE ? SYLLABUS_TEXT.examGroup : `Grade ${g} · ${SYLLABUS_TEXT.stage(g)}`}>
          {options.filter((o) => o.grade === g).map((o) => (
            <option key={o.subject} value={`${o.grade}:${o.subject}`}>{syllabusLabel(o.grade, o.subject)} · {o.units} lessons</option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}

/** On a tutor's course content page: start from, or top up, a ready-made syllabus. */
export function SyllabusCard({ courseId, grade, subject, action }: {
  courseId: number;
  grade?: number | null;
  subject?: string | null;
  action: (fd: FormData) => Promise<void>;
}) {
  const following = grade != null && subject ? lessonsFor(grade, subject as SubjectId).length : 0;
  const guide = grade === EXAM_GRADE && subject ? (EXAM_PROGRAMMES[subject as SubjectId]?.guide ?? []) : [];
  return (
    <section className="rounded-xl border border-brand-100 bg-brand-50/50 p-5">
      <h2 className="font-semibold">{SYLLABUS_TEXT.title}</h2>
      {following ? (
        <>
          <p className="mt-1 text-sm text-ink-700">{SYLLABUS_TEXT.following(syllabusLabel(grade!, subject!), following)}</p>
          <p className="mt-1 text-xs text-ink-500">{SYLLABUS_TEXT.edited}</p>
          <form action={action} className="mt-3">
            <input type="hidden" name="course_id" value={courseId} />
            <input type="hidden" name="syllabus" value={`${grade}:${subject}`} />
            <SubmitButton pending="Checking..." variant="secondary">{SYLLABUS_TEXT.refresh}</SubmitButton>
          </form>
          {guide.length > 0 && (
            <div className="mt-4 border-t border-brand-100 pt-4">
              <h3 className="text-sm font-semibold">{SYLLABUS_TEXT.guideTitle}</h3>
              <p className="mt-1 text-xs text-ink-500">{SYLLABUS_TEXT.guideIntro}</p>
              <div className="mt-2 space-y-2">
                {guide.map((g) => (
                  <details key={g.title} className="rounded-lg border border-ink-100 bg-white px-4 py-2 text-sm">
                    <summary className="cursor-pointer font-medium">{g.title}</summary>
                    <div className="mt-2 overflow-x-auto [&_table]:w-full [&_td]:border-t [&_td]:border-ink-100 [&_td]:p-1.5 [&_td]:align-top [&_th]:p-1.5 [&_th]:text-left">
                      <Markdown>{g.body}</Markdown>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <p className="mt-1 max-w-3xl text-sm text-ink-700">{SYLLABUS_TEXT.intro}</p>
          <form action={action} className="mt-3 flex flex-wrap items-end gap-3">
            <input type="hidden" name="course_id" value={courseId} />
            <label className="text-sm font-medium">
              {SYLLABUS_TEXT.pick}
              <SyllabusSelect className="mt-1 block w-80 max-w-full rounded-lg border border-ink-200 bg-white p-2 text-sm font-normal" />
            </label>
            <SubmitButton pending="Adding lessons...">{SYLLABUS_TEXT.button}</SubmitButton>
          </form>
        </>
      )}
    </section>
  );
}
