import Link from "next/link";
import type { CourseRow } from "@/lib/data";
import { courseType } from "@/content/course-types";

/** The course chosen with ?course=, or the first one. */
export function pickCourse(courses: CourseRow[], param: string | string[] | undefined): CourseRow | null {
  const id = Number(Array.isArray(param) ? param[0] : param);
  return courses.find((c) => c.id === id) ?? courses[0] ?? null;
}

/** Tabs to switch course on a tutor page. Hidden when there is only one course. */
export function CoursePicker({ courses, current, path }: { courses: CourseRow[]; current: CourseRow | null; path: string }) {
  if (courses.length < 2) return null;
  return (
    <nav className="-mt-2 mb-2 flex flex-wrap gap-2" aria-label="Course">
      {courses.map((c) => (
        <Link
          key={c.id}
          href={`${path}?course=${c.id}`}
          aria-current={c.id === current?.id ? "page" : undefined}
          className={`rounded-full border px-3 py-1 text-sm ${c.id === current?.id ? "border-indigo-700 bg-indigo-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"}`}
        >
          {c.title} <span className="opacity-70">· {courseType(c.course_type).name}</span>
        </Link>
      ))}
    </nav>
  );
}
