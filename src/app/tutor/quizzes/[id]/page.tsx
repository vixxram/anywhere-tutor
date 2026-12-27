import Link from "next/link";
import { GAME_TEXT } from "@/content/games";
import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { deleteQuizQuestion, saveQuizQuestion, updateQuiz } from "@/app/actions";
import { getQuiz, listTopics, quizResults, type QuizQuestion } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Quiz" };

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorQuiz({ params }: PageProps<"/tutor/quizzes/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("tutor");
  if (!Number.isInteger(id) || id <= 0 || !canAccess(user, { quizId: id })) notFound();
  const quiz = await getQuiz(id, { forTutor: true });
  if (!quiz) notFound();
  const ct = courseType(quiz.course_type);
  const [results, topics] = await Promise.all([quizResults(id), listTopics({ forTutor: true, courseIds: [quiz.course_id] })]);
  const right = (q: QuizQuestion) => results.filter((r) => r.firstAnswers[q.id] === q.correct).length;

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${quiz.course_title}`} title={quiz.title} back={{ href: `/tutor/quizzes?course=${quiz.course_id}`, label: "Quizzes" }} />

      <Card className="flex flex-wrap items-center gap-3">
        <p className="flex-1 text-sm">
          {quiz.status === "published" ? (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs text-emerald-800">Published</span>
          ) : (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Draft: {ct.terms.learners} can&apos;t see it yet</span>
          )}
          <span className="ml-2 text-slate-600">{quiz.questions.length} questions</span>
        </p>
        {quiz.questions.length > 0 && <Link href={`/tutor/games?course=${quiz.course_id}&quiz=${id}`} className="text-sm font-semibold text-brand-700 underline">{GAME_TEXT.start}</Link>}
        <form action={updateQuiz} className="flex gap-2">
          <input type="hidden" name="quiz_id" value={id} />
          {quiz.status === "published" ? (
            <SubmitButton pending="..." variant="secondary">Unpublish</SubmitButton>
          ) : (
            <SubmitButton pending="Publishing...">Publish</SubmitButton>
          )}
          <input type="hidden" name="action" value={quiz.status === "published" ? "unpublish" : "publish"} />
        </form>
      </Card>

      {results.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Results ({results.length} {results.length === 1 ? ct.terms.learner : ct.terms.learners})</h2>
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="px-5 py-2">Name</th><th className="px-3 py-2">First try</th><th className="px-3 py-2">Best</th><th className="px-3 py-2">Tries</th><th className="px-3 py-2">Last</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {results.map((r) => (
                  <tr key={r.name + r.last}>
                    <td className="px-5 py-2 font-medium">{r.name}</td>
                    <td className="px-3 py-2">{r.first}/{r.total}</td>
                    <td className="px-3 py-2">{r.best}/{r.total}</td>
                    <td className="px-3 py-2">{r.tries}</td>
                    <td className="px-3 py-2 text-slate-500">{r.last.slice(0, 10)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Questions</h2>
        {quiz.questions.map((q, n) => (
          <details key={q.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer gap-3 px-5 py-3 text-sm">
              <span className="font-semibold text-slate-500">{n + 1}.</span>
              <span className="flex-1">{q.prompt}</span>
              {results.length > 0 && <span className="text-xs text-slate-500">{Math.round((right(q) / results.length) * 100)}% right first time</span>}
            </summary>
            <div className="space-y-3 border-t border-slate-100 px-5 py-4">
              <QuestionForm quizId={id} q={q} />
              <form action={deleteQuizQuestion}>
                <input type="hidden" name="quiz_id" value={id} />
                <input type="hidden" name="question_id" value={q.id} />
                <button className="text-xs text-red-700 underline">Delete question</button>
              </form>
            </div>
          </details>
        ))}
        <Card>
          <h3 className="mb-2 font-semibold">Add a question</h3>
          <QuestionForm quizId={id} />
        </Card>
      </section>

      <Card>
        <h2 className="font-semibold">Quiz details</h2>
        <form action={updateQuiz} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="quiz_id" value={id} />
          <input type="hidden" name="action" value="details" />
          <label className="block text-sm font-medium">Title<input name="title" required maxLength={200} defaultValue={quiz.title} className={field} /></label>
          <label className="block text-sm font-medium capitalize">{ct.terms.topic}
            <select name="topic_id" defaultValue={quiz.topic_id ?? ""} className={field}>
              <option value="">Whole course</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium sm:col-span-2">Description<input name="description" maxLength={1000} defaultValue={quiz.description} className={field} /></label>
          <div><SubmitButton pending="Saving..." variant="secondary">Save details</SubmitButton></div>
        </form>
        <form action={updateQuiz} className="mt-4 border-t border-slate-100 pt-3">
          <input type="hidden" name="quiz_id" value={id} />
          <input type="hidden" name="action" value="delete" />
          <button className="text-xs text-red-700 underline">Delete this quiz and its results</button>
        </form>
      </Card>
    </div>
  );
}

function QuestionForm({ quizId, q }: { quizId: number; q?: QuizQuestion }) {
  const options = [...(q?.options ?? [])];
  const boxes = Math.min(6, Math.max(4, options.length + 1));
  while (options.length < boxes) options.push("");
  return (
    <form action={saveQuizQuestion} className="space-y-3">
      <input type="hidden" name="quiz_id" value={quizId} />
      {q && <input type="hidden" name="question_id" value={q.id} />}
      <label className="block text-sm font-medium">Question<textarea name="prompt" required rows={2} maxLength={2000} defaultValue={q?.prompt} className={field} /></label>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Answers: tick the correct one, leave unused boxes empty</legend>
        {options.map((o, i) => (
          <label key={i} className="flex items-center gap-2">
            <input type="radio" name="correct" value={i} required defaultChecked={q ? q.correct === i : false} aria-label={`Answer ${i + 1} is correct`} />
            <input name="option" defaultValue={o} maxLength={500} placeholder={`Answer ${i + 1}`} className="w-full rounded-lg border border-slate-300 p-2 text-sm" />
          </label>
        ))}
      </fieldset>
      <label className="block text-sm font-medium">Explanation shown after answering (optional)<textarea name="explanation" rows={2} maxLength={2000} defaultValue={q?.explanation} className={field} /></label>
      <SubmitButton pending="Saving..." variant={q ? "secondary" : "primary"}>{q ? "Save question" : "Add question"}</SubmitButton>
    </form>
  );
}
