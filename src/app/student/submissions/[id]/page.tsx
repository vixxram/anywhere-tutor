import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle, StatusBadge } from "@/components/ui";
import { getSubmission } from "@/lib/data";
import { requireUser } from "@/lib/auth";

export default async function StudentSubmission({ params }: PageProps<"/student/submissions/[id]">) {
  const { id } = await params;
  const user = await requireUser("student");
  const s = await getSubmission(Number(id), { userId: user.id });
  if (!s) notFound();
  const released = s.status === "released";
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={s.topic_title} title="Your answer" back={{ href: "/student", label: "Your course" }} />
      <Card>
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm">{s.prompt}</p>
          <StatusBadge status={s.status} studentView />
        </div>
        {s.mock_title && <p className="mt-2 text-xs text-stone-500">Written in the mock exam: {s.mock_title}</p>}
        {released && s.final_mark != null && <p className="mt-3 text-lg font-semibold">Mark: {s.final_mark}/100</p>}
      </Card>
      {!released && (
        <p className="rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-600">
          Your tutor is reviewing this answer. You&apos;ll see the feedback and a corrected answer here once it&apos;s released.
        </p>
      )}
      {released && s.feedback && (
        <Card>
          <h2 className="mb-3 font-semibold">Feedback from your tutor</h2>
          <Markdown>{s.feedback}</Markdown>
        </Card>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Your answer</h2>
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{s.answer}</div>
        </Card>
        {released && s.corrected_answer && (
          <Card>
            <h2 className="mb-3 font-semibold">Corrected answer</h2>
            <div className="text-sm">
              <Markdown>{s.corrected_answer}</Markdown>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
