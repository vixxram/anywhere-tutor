import { SubmitButton } from "./submit-button";
import { saveCourse } from "@/app/owner-actions";
import { COURSE_TYPE_LIST } from "@/content/course-types";
import type { CourseRow } from "@/lib/data";
import { SyllabusSelect } from "./syllabus-picker";
import { SYLLABUS_TEXT } from "@/content/homeschool";

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export function CourseForm({ course, tutors }: { course?: CourseRow; tutors: { id: number; name: string; email: string }[] }) {
  return (
    <form action={saveCourse} className="space-y-4">
      {course && <input type="hidden" name="course_id" value={course.id} />}
      <label className="block text-sm font-medium">Course name<input name="title" required defaultValue={course?.title} placeholder="e.g. ACCA Financial Reporting, June 2027" className={field} /></label>
      <fieldset>
        <legend className="text-sm font-medium">Type of teaching</legend>
        <p className="text-xs text-slate-500">Sets the wording learners see, the question styles, how answers are first marked and what material may be used.</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {COURSE_TYPE_LIST.map((t) => (
            <label key={t.id} className="flex gap-2 rounded-lg border border-slate-200 p-3 text-sm has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50">
              <input type="radio" name="course_type" value={t.id} required defaultChecked={(course?.course_type ?? "bar_exam") === t.id} className="mt-1" />
              <span>
                <span className="font-medium">{t.name}</span>
                <span className="block text-xs text-slate-600">{t.description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Join code for learners
          <input name="signup_code" defaultValue={course?.signup_code ?? ""} placeholder="e.g. ACCA-FR-2027" className={`${field} font-mono`} />
          <span className="text-xs font-normal text-slate-500">Learners type this when they sign up. Letters, numbers and dashes.</span>
        </label>
        <label className="block text-sm font-medium">
          Tutor
          <select name="tutor_id" defaultValue={course?.tutor_id ?? ""} className={field}>
            <option value="">Any tutor (not assigned)</option>
            {tutors.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.email})</option>)}
          </select>
        </label>
      </div>
      {!course && (
        <label className="block text-sm font-medium">
          {SYLLABUS_TEXT.ownerOption}
          <SyllabusSelect allowNone className={field} />
          <span className="text-xs font-normal text-slate-500">A full school year of published lessons, Grades 6 to 13. The tutor can also add one later from Course content.</span>
        </label>
      )}
      {course && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="status" value="archived" defaultChecked={course.status === "archived"} /> Archived (hidden from tutors and closed to new learners)
        </label>
      )}
      <SubmitButton pending="Saving...">{course ? "Save course" : "Create course"}</SubmitButton>
    </form>
  );
}
