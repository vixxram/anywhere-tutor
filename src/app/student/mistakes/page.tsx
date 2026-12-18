import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { retryMistakes } from "@/app/actions";
import { quizMistakes } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";

export const metadata = { title: "My mistakes" };

const PER_ROUND = 10;

export default async function Mistakes({ searchParams }: PageProps<"/student/mistakes">) {
  const user = await requireUser("student");
  const sp = await searchParams;
  const tried = Number(sp.tried) || 0;
  const fixed = Number(sp.fixed) || 0;
  const all = await quizMistakes(user.id, courseIdsFor(user));
  const round = all.slice(0, PER_ROUND);

  return (
    <div className="space-y-6">
      <PageTitle title="My mistakes" />
      <p className="-mt-4 max-w-2xl text-sm text-ink-600">
        Quiz questions you last got wrong. Answer them again: the ones you get right leave this list. Open “Show the answer” only after you have tried.
      </p>
      {tried > 0 && (
        <p className={`rounded-xl px-4 py-3 text-sm ${fixed === tried ? "bg-emerald-50 text-emerald-800" : "bg-sun-50 text-sun-700"}`}>
          You fixed {fixed} of {tried}. {fixed === tried ? "Great work!" : "The others are still here: read the explanation and try again."}
        </p>
      )}
      {all.length === 0 ? (
        <Card className="py-8 text-center">
          <p className="text-lg font-semibold">No mistakes to review</p>
          <p className="mt-1 text-sm text-ink-500">Take a quiz, and any question you miss will appear here.</p>
          <Link href="/student/quizzes" className="mt-4 inline-block rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">Go to quizzes</Link>
        </Card>
      ) : (
        <form action={retryMistakes} className="space-y-4">
          <p className="text-sm text-ink-500">{all.length} to fix{all.length > PER_ROUND ? `; here are ${PER_ROUND}` : ""}.</p>
          {round.map((q, n) => (
            <Card key={q.id}>
              <input type="hidden" name="question_id" value={q.id} />
              <fieldset>
                <legend className="text-sm font-medium"><span className="text-ink-500">{n + 1}.</span> {q.prompt}</legend>
                <p className="mt-0.5 text-xs text-ink-400">{q.quiz_title}</p>
                <div className="mt-2 space-y-1">
                  {q.options.map((o, i) => (
                    <label key={i} className="flex cursor-pointer items-center gap-2 rounded-lg border border-ink-200 px-3 py-2 text-sm has-[:checked]:border-brand-600 has-[:checked]:bg-brand-50">
                      <input type="radio" name={`q_${q.id}`} value={i} /> {o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <details className="mt-2 text-sm">
                <summary className="cursor-pointer text-brand-700">Show the answer</summary>
                <p className="mt-1"><span className="font-medium">Answer:</span> {q.options[q.correct]}</p>
                <p className="text-xs text-red-700">You chose: {q.options[q.chosen] ?? "–"}</p>
                {q.explanation && <p className="mt-1 text-ink-700">{q.explanation}</p>}
              </details>
            </Card>
          ))}
          <SubmitButton pending="Checking...">Check my answers</SubmitButton>
        </form>
      )}
    </div>
  );
}
