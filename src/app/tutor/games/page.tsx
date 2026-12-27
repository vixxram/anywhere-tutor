import Link from "next/link";
import { ActionButton, ActionForm } from "@/components/action-form";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { FIELD } from "@/components/field";
import { SubmitButton } from "@/components/submit-button";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { GAME_SECONDS, GAME_TEXT as T, LEAGUE_TEXT as L } from "@/content/games";
import { setLeague, startGame } from "@/app/game-actions";
import { requireUser } from "@/lib/auth";
import { listCourses, listQuizzes } from "@/lib/data";
import { getDb } from "@/lib/db";
import { leagueTable, pastGames } from "@/lib/games";
import { courseIdsFor } from "@/lib/scope";
import { formatWhen } from "@/lib/time";

export const metadata = { title: T.title };

export default async function TutorGames({ searchParams }: PageProps<"/tutor/games">) {
  const user = await requireUser("tutor");
  const q = await searchParams;
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, q.course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const [quizzes, past] = await Promise.all([listQuizzes({ courseIds: [course.id], forTutor: true }), pastGames([course.id])]);
  const ready = quizzes.filter((z) => z.question_count > 0);
  const rooms = getDb().prepare("SELECT id, name, league FROM classrooms WHERE course_id = ? AND status = 'active' ORDER BY name").all(course.id) as { id: number; name: string; league: number }[];
  const tables = await Promise.all(rooms.map((r) => (r.league ? leagueTable(r.id) : [])));
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={course.title} title={T.title} />
      <CoursePicker courses={courses} current={course} path="/tutor/games" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">{T.intro}</p>
      <Card>
        {ready.length === 0 ? (
          <p className="text-sm">{T.noQuiz} <Link href="/tutor/make" className="font-semibold text-brand-700 underline">{T.makeQuiz}</Link></p>
        ) : (
          <ActionForm action={startGame} className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium sm:col-span-2">{T.quiz}
              <select name="quiz_id" className={FIELD} defaultValue={String(q.quiz ?? ready[0].id)}>{ready.map((z) => <option key={z.id} value={z.id}>{z.title} ({z.question_count})</option>)}</select>
            </label>
            <label className="text-sm font-medium">{T.classroom}
              <select name="classroom_id" className={FIELD}>{rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}<option value="">{T.everyone}</option></select>
            </label>
            <label className="text-sm font-medium">{T.seconds}
              <select name="seconds" className={FIELD} defaultValue="20">{GAME_SECONDS.map((s) => <option key={s} value={s}>{s} seconds</option>)}</select>
            </label>
            <div><ActionButton pending={T.startPending}>{T.start}</ActionButton></div>
          </ActionForm>
        )}
      </Card>

      {rooms.length > 0 && (
        <section>
          <SectionTitle title={L.tutorTitle} />
          <p className="-mt-1 mb-3 max-w-3xl text-sm text-ink-600">{L.tutorHelp}</p>
          <div className="grid gap-4 lg:grid-cols-2">
            {rooms.map((r, i) => (
              <Card key={r.id}>
                <form action={setLeague} className="flex items-center gap-3">
                  <input type="hidden" name="classroom_id" value={r.id} />
                  {!r.league && <input type="hidden" name="on" value="1" />}
                  <h3 className="flex-1 font-semibold">{r.name}</h3>
                  <SubmitButton pending="Saving..." variant="secondary">{r.league ? L.offButton : L.on}</SubmitButton>
                </form>
                {r.league === 1 && (
                  <table className="mt-3 w-full text-sm">
                    <tbody>
                      {tables[i].map((p) => (
                        <tr key={p.userId} className="border-t border-ink-100"><td className="w-8 py-2 font-semibold">{p.points ? p.place : ""}</td><td>{p.name}<span className="block text-xs text-ink-500">{p.nickname}</span></td><td className="text-right font-semibold tabular-nums">{p.points}</td></tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <SectionTitle title={T.past} />
          <Card className="divide-y divide-ink-100 p-0">
            {past.map((g) => (
              <Link key={g.id} href={`/tutor/games/${g.id}?results=1`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
                <span className="flex-1 font-medium">{g.title}{g.classroom && <span className="font-normal text-ink-500"> · {g.classroom}</span>}</span>
                <span className="text-xs text-ink-500">{formatWhen(`${g.created_at.replace(" ", "T")}Z`)} · {T.players(g.players)}</span>
              </Link>
            ))}
          </Card>
        </section>
      )}
    </div>
  );
}
