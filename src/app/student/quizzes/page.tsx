import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { listQuizzes } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";

export const metadata = { title: "Quizzes" };

export default async function StudentQuizzes() {
  const user = await requireUser("student");
  const quizzes = await listQuizzes({ courseIds: courseIdsFor(user), forTutor: false, userId: user.id });
  return (
    <div className="space-y-6">
      <PageTitle title="Quick quizzes" />
      <p className="-mt-4 text-sm text-slate-600">A few multiple choice questions from your tutor. You see your score and the right answers as soon as you finish, and you can try again.</p>
      {quizzes.length === 0 ? (
        <p className="text-sm text-slate-500">No quizzes yet.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {quizzes.map((q) => (
            <Link key={q.id} href={`/student/quizzes/${q.id}`} className="block">
              <Card className="h-full hover:border-indigo-300">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{q.topic_title ?? q.course_title}</p>
                <h2 className="mt-1 font-semibold">{q.title}</h2>
                {q.description && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{q.description}</p>}
                <p className="mt-2 text-xs text-slate-500">
                  {q.question_count} questions · {q.best_score != null ? <span className="font-medium text-emerald-700">best {q.best_score}/{q.best_total}</span> : "not tried yet"}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
