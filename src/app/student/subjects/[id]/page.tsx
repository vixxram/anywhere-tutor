import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { kidOverview } from "@/lib/data";
import { kidStyle } from "@/components/kid-tiles";
import { KID_TEXT, TIME_TEXT } from "@/content/homeschool";
import { formatMinutes } from "@/content/homeschool/timing";

export const metadata = { title: "Lessons" };

/** A subject's lessons as a path of big numbered stops. */
export default async function KidSubject({ params }: PageProps<"/student/subjects/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("student");
  if (!Number.isInteger(id) || !canAccess(user, { courseId: id })) notFound();
  const s = (await kidOverview(user.id)).subjects.find((x) => x.course_id === id);
  if (!s) notFound();
  const st = kidStyle(s.subject);
  const nextId = s.lessons.find((l) => !l.done)?.id;
  return (
    <div className="space-y-6">
      <Link href="/student/subjects" className="text-sm font-bold text-ink-500 hover:text-ink-800">← {KID_TEXT.mySubjects}</Link>
      <section className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${st.gradient} p-6 text-white shadow-md`}>
        <span className="absolute -right-2 -top-4 text-[110px] leading-none opacity-25" aria-hidden>{st.emoji}</span>
        <h1 className="text-3xl font-extrabold">{st.emoji} {st.name}</h1>
        <p className="mt-1 font-semibold text-white/90">{s.grade ? `Grade ${s.grade} · ` : ""}{KID_TEXT.lessonsDone(s.lessons.filter((l) => l.done).length, s.lessons.length)}</p>
      </section>
      <ol className="relative space-y-4 pl-2">
        <span className="absolute bottom-6 left-[34px] top-6 w-1 rounded bg-ink-100" aria-hidden />
        {s.lessons.map((l, i) => {
          const isNext = l.id === nextId;
          const newTerm = l.term != null && l.term !== s.lessons[i - 1]?.term;
          return (
            <li key={l.id} className="relative">
              {newTerm && (
                <p className={`relative z-10 mb-3 ml-1 inline-flex items-baseline gap-2 rounded-full bg-white px-4 py-1.5 shadow-sm ring-1 ring-ink-100 ${i > 0 ? "mt-4" : ""}`}>
                  <span className={`font-extrabold ${st.text}`}>{KID_TEXT.term(l.term!)}</span>
                  <span className="text-sm text-ink-500">{KID_TEXT.termMonths[l.term!]}</span>
                </p>
              )}
              <Link href={`/student/topics/${l.id}`} className={`flex items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 transition hover:shadow-md ${isNext ? `ring-2 ${st.ring}` : "ring-ink-100"}`}>
                <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl font-extrabold ${
                  l.done ? "bg-emerald-400 text-white" : isNext ? `bg-gradient-to-br ${st.gradient} text-white shadow-md` : "bg-ink-100 text-ink-500"}`}>
                  {l.done ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold">{l.title}</span>
                  <span className="line-clamp-1 text-sm text-ink-500">{l.summary}</span>
                  <span className="mt-1 flex flex-wrap gap-x-4 text-sm font-semibold">
                    {!l.done && <span className="text-sky-700">{TIME_TEXT.kid(formatMinutes(l.time.child))}</span>}
                    {l.best != null && <span className="text-amber-600">⭐ {l.best} / {l.total}</span>}
                  </span>
                </span>
                {isNext && <span className={`hidden rounded-full bg-gradient-to-r ${st.gradient} px-5 py-2 font-extrabold text-white sm:block`}>{KID_TEXT.start}</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
