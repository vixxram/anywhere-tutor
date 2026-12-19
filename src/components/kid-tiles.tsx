import Link from "next/link";
import type { KidSubject } from "@/lib/data";
import { KID_TEXT, SUBJECTS } from "@/content/homeschool";
import type { SubjectId } from "@/content/homeschool/types";

export function kidStyle(subject: string | null | undefined) {
  const s = SUBJECTS[(subject ?? "maths") as SubjectId] ?? SUBJECTS.maths;
  return { ...s.kid, emoji: s.emoji, name: s.name };
}

/** Big, bright subject tiles with how far the child has got. */
export function SubjectTiles({ subjects }: { subjects: KidSubject[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((s) => {
        const st = kidStyle(s.subject);
        const done = s.lessons.filter((l) => l.done).length;
        const pct = s.lessons.length ? Math.round((done / s.lessons.length) * 100) : 0;
        return (
          <Link key={s.course_id} href={`/student/subjects/${s.course_id}`}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${st.gradient} p-5 text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg`}>
            <span className="absolute -right-3 -top-3 text-7xl opacity-25 transition group-hover:scale-110" aria-hidden>{st.emoji}</span>
            <span className="text-3xl" aria-hidden>{st.emoji}</span>
            <p className="mt-2 text-xl font-extrabold">{st.name}</p>
            <p className="text-sm font-semibold text-white/85">{KID_TEXT.lessonsDone(done, s.lessons.length)}</p>
            <div className="mt-3 h-2.5 rounded-full bg-white/30"><div className="h-2.5 rounded-full bg-white" style={{ width: `${pct}%` }} /></div>
          </Link>
        );
      })}
    </div>
  );
}
