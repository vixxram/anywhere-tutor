import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { submitQuiz } from "@/app/actions";
import { getQuiz, getQuizAttempt } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";

export const metadata = { title: "Quiz" };

export default async function StudentQuiz({ params, searchParams }: PageProps<"/student/quizzes/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("student");
  if (!Number.isInteger(id) || id <= 0 || !canAccess(user, { quizId: id })) notFound();
  const quiz = await getQuiz(id, { forTutor: false });
  if (!quiz) notFound();
  const attemptId = Number((await searchParams).attempt);
  const attempt = attemptId ? await getQuizAttempt(attemptId, user.id) : null;
  if (attempt && attempt.quiz_id !== id) notFound();

  if (attempt) {
    const pct = attempt.total ? Math.round((attempt.score / attempt.total) * 100) : 0;
    return (
      <div className="space-y-6">
        <PageTitle title={quiz.title} back={{ href: "/student/quizzes", label: "Quizzes" }} />
        <Card className={`text-center ${pct >= 50 ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
          <p className="text-4xl font-extrabold">{attempt.score} / {attempt.total}</p>
          <p className="mt-1 text-sm text-slate-600">{pct >= 80 ? "Excellent work!" : pct >= 50 ? "Good, keep going." : "Read the explanations below, then try again."}</p>
        </Card>
        <div className="space-y-3">
          {quiz.questions.map((q, n) => {
            const chosen = attempt.answers[q.id];
            const ok = chosen === q.correct;
            return (
              <Card key={q.id} className={ok ? "border-emerald-200" : "border-red-200"}>
                <p className="text-sm font-medium"><span className="text-slate-500">{n + 1}.</span> {q.prompt}</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {q.options.map((o, i) => (
                    <li key={i} className={`rounded-lg px-3 py-1.5 ${i === q.correct ? "bg-emerald-100 text-emerald-900" : i === chosen ? "bg-red-100 text-red-900" : "text-slate-600"}`}>
                      {o} {i === q.correct ? "✓" : i === chosen ? "✗ your answer" : ""}
                    </li>
                  ))}
                </ul>
                {chosen === undefined && <p className="mt-1 text-xs text-slate-500">Not answered.</p>}
                {q.explanation && <p className="mt-2 text-sm text-slate-700">{q.explanation}</p>}
              </Card>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/student/quizzes/${id}`} className="inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Try again</Link>
          {attempt.score < attempt.total && (
            <Link href="/student/mistakes" className="inline-block rounded-xl border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">Practise my mistakes</Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageTitle title={quiz.title} back={{ href: "/student/quizzes", label: "Quizzes" }} />
      {quiz.description && <p className="-mt-4 text-sm text-slate-600">{quiz.description}</p>}
      <form action={submitQuiz} className="space-y-4">
        <input type="hidden" name="quiz_id" value={id} />
        {quiz.questions.map((q, n) => (
          <Card key={q.id}>
            <fieldset>
              <legend className="text-sm font-medium"><span className="text-slate-500">{n + 1}.</span> {q.prompt}</legend>
              <div className="mt-2 space-y-1">
                {q.options.map((o, i) => (
                  <label key={i} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm has-[:checked]:border-indigo-600 has-[:checked]:bg-indigo-50">
                    <input type="radio" name={`q_${q.id}`} value={i} /> {o}
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>
        ))}
        <SubmitButton pending="Marking...">See my score</SubmitButton>
      </form>
    </div>
  );
}
