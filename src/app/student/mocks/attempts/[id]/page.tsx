import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, PageTitle, StatusBadge } from "@/components/ui";
import { getAttempt, getMockPaper, listAttemptSubmissions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { MockExam } from "./mock-exam";

function msUntil(iso: string) {
  return new Date(iso).getTime() - Date.now();
}

export default async function MockAttemptPage({ params }: PageProps<"/student/mocks/attempts/[id]">) {
  const { id } = await params;
  const user = await requireUser("student");
  const attempt = await getAttempt(Number(id), user.id);
  if (!attempt) notFound();
  // forTutor: a mock can include questions the tutor kept out of open practice.
  const data = await getMockPaper(attempt.paper_id, { forTutor: true });
  if (!data) notFound();
  const { paper, questions } = data;

  if (!attempt.submitted_at) {
    return (
      <div className="space-y-6">
        <PageTitle eyebrow="Mock exam" title={paper.title} />
        <MockExam
          attemptId={attempt.id}
          remainingMs={msUntil(attempt.deadline_at)}
          answersRequired={paper.answers_required}
          instructions={paper.instructions}
          questions={questions.map((q) => ({ id: q.id, prompt: q.prompt, topic: q.topic_title }))}
        />
      </div>
    );
  }

  const subs = await listAttemptSubmissions(attempt.id, user.id);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Mock exam submitted" title={paper.title} back={{ href: "/student/mocks", label: "Mock exams" }} />
      <Card>
        <p className="text-sm">
          Submitted {new Date(attempt.submitted_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}.
          {attempt.late ? " This paper was handed in after the time allowed, and your tutor can see that." : ""}
        </p>
        <p className="mt-2 text-sm text-stone-600">Your tutor marks each answer. Feedback and marks appear below once released.</p>
      </Card>
      {subs.length === 0 ? (
        <p className="text-sm text-stone-500">No answers were written in this attempt.</p>
      ) : (
        <Card className="divide-y divide-stone-100 p-0">
          {subs.map((s) => (
            <Link key={s.id} href={`/student/submissions/${s.id}`} className="flex items-center gap-4 px-5 py-3 hover:bg-stone-50">
              <span className="line-clamp-1 flex-1 text-sm">{s.prompt}</span>
              {s.status === "released" && s.final_mark != null && <span className="text-sm font-medium">{s.final_mark}/100</span>}
              <StatusBadge status={s.status} studentView />
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
