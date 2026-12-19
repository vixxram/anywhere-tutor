import Link from "next/link";
import { kidOverview, studyStreak } from "@/lib/data";
import { SubjectTiles, kidStyle } from "@/components/kid-tiles";
import { KID_TEXT } from "@/content/homeschool";

/** The home screen for a home schooled child: one big next step, their subjects, stars. */
export async function KidHome({ userId, name }: { userId: number; name: string }) {
  const [o, streak] = await Promise.all([kidOverview(userId), studyStreak(userId)]);
  const first = name.split(" ")[0];
  const next = o.next;
  const st = kidStyle(next?.subject.subject);
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-500 via-sky-500 to-violet-500 p-6 text-white shadow-lg sm:p-8">
        <span className="absolute -bottom-6 -right-4 text-[120px] leading-none opacity-20" aria-hidden>🎒</span>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{KID_TEXT.hello(first)} 👋</h1>
        <p className="mt-1 text-lg text-white/90">{KID_TEXT.helloSub}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/student/stars" className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur hover:bg-white/30">⭐ {o.stars} {KID_TEXT.stars}</Link>
          <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur">🔥 {KID_TEXT.streak(streak.current)}</span>
          <span className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold backdrop-blur">✅ {KID_TEXT.lessonsDone(o.done, o.total)}</span>
        </div>
      </section>

      {next ? (
        <Link href={`/student/topics/${next.lesson.id}`} className={`flex items-center gap-4 rounded-3xl ${st.tint} p-5 ring-2 ${st.ring} transition hover:shadow-md sm:p-6`}>
          <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${st.gradient} text-3xl shadow`} aria-hidden>{st.emoji}</span>
          <span className="min-w-0 flex-1">
            <span className={`block text-xs font-bold uppercase tracking-wider ${st.text}`}>{KID_TEXT.continue} · {st.name}</span>
            <span className="block text-xl font-extrabold">{next.lesson.title}</span>
            <span className="line-clamp-1 text-sm text-ink-600">{next.lesson.summary}</span>
          </span>
          <span className={`hidden rounded-full bg-gradient-to-r ${st.gradient} px-6 py-3 font-extrabold text-white shadow sm:block`}>{KID_TEXT.start} →</span>
        </Link>
      ) : (
        <p className="rounded-3xl bg-emerald-50 p-6 text-center text-lg font-bold text-emerald-700">{KID_TEXT.allDone} 🏆</p>
      )}

      <section>
        <h2 className="mb-3 text-xl font-extrabold">{KID_TEXT.mySubjects}</h2>
        <SubjectTiles subjects={o.subjects} />
      </section>

      <Link href="/student/ask" className="flex items-center gap-4 rounded-3xl bg-gradient-to-r from-fuchsia-500 to-violet-600 p-5 text-white shadow-md hover:opacity-95">
        <span className="text-4xl" aria-hidden>💬</span>
        <span>
          <span className="block text-lg font-extrabold">{KID_TEXT.askTitle}</span>
          <span className="text-sm text-white/90">{KID_TEXT.askBlurb}</span>
        </span>
      </Link>
    </div>
  );
}
