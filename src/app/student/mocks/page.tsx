import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { startMockAttempt } from "@/app/actions";
import { listAttempts, listMockPapers } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";

export default async function StudentMocks() {
  const user = await requireUser("student");
  const [papers, attempts] = await Promise.all([listMockPapers({ forTutor: false, courseIds: courseIdsFor(user) }), listAttempts(user.id)]);
  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Exam practice" title="Mock exams" />
      <p className="-mt-4 max-w-3xl text-sm text-stone-600">
        Sit a full paper under exam conditions. The timer starts when you click Start and keeps running if you close the page. Your tutor marks each answer.
      </p>
      {papers.length === 0 ? (
        <p className="text-sm text-stone-500">No mock papers yet. Your tutor will publish them here.</p>
      ) : (
        <div className="space-y-3">
          {papers.map((p) => {
            const open = attempts.find((a) => a.paper_id === p.id && !a.submitted_at);
            const done = attempts.filter((a) => a.paper_id === p.id && a.submitted_at).length;
            return (
              <Card key={p.id} className="flex flex-wrap items-center gap-4">
                <div className="flex-1">
                  <p className="text-xs text-stone-500">{p.course_title}</p>
                  <h2 className="font-semibold">{p.title}</h2>
                  <p className="text-sm text-stone-600">
                    Answer {p.answers_required} of {p.question_count} questions · {p.duration_minutes} minutes
                    {done > 0 && ` · sat ${done} time${done > 1 ? "s" : ""}`}
                  </p>
                </div>
                {open ? (
                  <Link href={`/student/mocks/attempts/${open.id}`} className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800">
                    Continue
                  </Link>
                ) : (
                  <form action={startMockAttempt}>
                    <input type="hidden" name="paper_id" value={p.id} />
                    <SubmitButton pending="Starting...">{done > 0 ? "Sit again" : "Start"}</SubmitButton>
                  </form>
                )}
              </Card>
            );
          })}
        </div>
      )}
      {attempts.some((a) => a.submitted_at) && (
        <div>
          <h2 className="mb-3 text-lg font-semibold">Your papers</h2>
          <Card className="divide-y divide-stone-100 p-0">
            {attempts
              .filter((a) => a.submitted_at)
              .map((a) => (
                <Link key={a.id} href={`/student/mocks/attempts/${a.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
                  <span className="flex-1 text-sm">{a.title}</span>
                  <span className="text-xs text-stone-500">{new Date(a.submitted_at!).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</span>
                  {a.late ? <span className="text-xs text-amber-700">Late</span> : null}
                </Link>
              ))}
          </Card>
        </div>
      )}
    </div>
  );
}
