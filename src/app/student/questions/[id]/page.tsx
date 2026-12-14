import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { submitAnswer } from "@/app/actions";
import { getQuestion } from "@/lib/data";

export default async function QuestionPage({ params }: PageProps<"/student/questions/[id]">) {
  const { id } = await params;
  const q = await getQuestion(Number(id), { forTutor: false });
  if (!q) notFound();
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Practice" title="Answer the question" back={{ href: `/student/topics/${q.topic_id}`, label: "Back to topic" }} />
      <Card>
        <LevelBadge level={q.level} />
        <p className="mt-3">{q.prompt}</p>
        {q.level === "exam" && (
          <p className="mt-3 text-sm text-stone-500">
            Exam conditions: answer as a practising lawyer. Identify the issues, state the law with authority, apply it to the facts, and conclude.
          </p>
        )}
      </Card>
      <form action={submitAnswer} className="space-y-3">
        <input type="hidden" name="question_id" value={q.id} />
        <textarea
          name="answer"
          required
          rows={16}
          className="w-full rounded-xl border border-stone-300 bg-white p-4 text-sm leading-relaxed"
          placeholder="Write your answer here."
        />
        <div className="flex items-center gap-3">
          <SubmitButton pending="Submitting...">Submit to your tutor</SubmitButton>
          <span className="text-xs text-stone-500">AI drafts a first marking; your tutor reviews it before you get feedback.</span>
        </div>
      </form>
    </div>
  );
}
