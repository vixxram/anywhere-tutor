import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { hasSteps, isHomeSchooled, kidOverview, studyStreak } from "@/lib/data";
import { kidStyle } from "@/components/kid-tiles";
import { stepsToday } from "@/lib/steps";
import { CHILD_TEXT } from "@/content/steps/text";
import { KID_TEXT } from "@/content/homeschool";

export const metadata = { title: "My stars" };

export default async function KidStars() {
  const user = await requireUser("student");
  if (!(await isHomeSchooled(user.id)) && !hasSteps(user.id)) redirect("/student/progress");
  const [o, streak, steps] = await Promise.all([kidOverview(user.id), studyStreak(user.id), stepsToday(user.id)]);
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-amber-300 via-orange-400 to-pink-500 p-8 text-center text-white shadow-lg">
        <p className="text-6xl" aria-hidden>⭐</p>
        <p className="mt-2 text-5xl font-extrabold">{o.stars + (steps?.stars ?? 0)}</p>
        <p className="text-lg font-bold">{KID_TEXT.stars}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-white/90">{o.total ? KID_TEXT.starsIntro : CHILD_TEXT.starsIntro}</p>
      </section>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-ink-100"><p className="text-4xl">🔥</p><p className="mt-1 text-xl font-extrabold">{KID_TEXT.streak(streak.current)}</p></div>
        <div className="rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-ink-100"><p className="text-4xl">✅</p><p className="mt-1 text-xl font-extrabold">{o.total ? KID_TEXT.lessonsDone(o.done, o.total) : CHILD_TEXT.sheets(steps?.sheets ?? 0)}</p></div>
      </div>
      <section className="space-y-3">
        {o.subjects.map((s) => {
          const st = kidStyle(s.subject);
          return (
            <div key={s.course_id} className={`rounded-3xl ${st.tint} p-5`}>
              <p className={`font-extrabold ${st.text}`}>{st.emoji} {st.name}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.lessons.map((l) => (
                  <span key={l.id} title={l.title} className={`flex h-11 w-11 items-center justify-center rounded-full text-lg ${l.done ? `bg-gradient-to-br ${st.gradient} text-white shadow` : "bg-white text-ink-300 ring-1 ring-ink-200"}`}>
                    {l.done ? "★" : "☆"}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
