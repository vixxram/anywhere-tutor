import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { submitAnswer } from "@/app/actions";
import { getQuestion, getTopic } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";

export default async function QuestionPage({ params }: PageProps<"/student/questions/[id]">) {
  const { id } = await params;
  const user = await requireUser("student");
  if (!canAccess(user, { questionId: Number(id) })) notFound();
  const q = await getQuestion(Number(id), { forTutor: false });
  if (!q) notFound();
  const t = await getTopic(q.topic_id, { forTutor: false });
  const ct = courseType(t?.topic.course_type);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Practice" title="Answer the question" back={{ href: `/student/topics/${q.topic_id}`, label: `Back to ${ct.terms.topic}` }} />
      <Card>
        <LevelBadge level={q.level} label={ct.levels[q.level]} />
        <p className="mt-3">{q.prompt}</p>
        {q.level === "exam" && (
          <p className="mt-3 text-sm text-stone-500">
            {ct.examGuidance}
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
          <SubmitButton pending="Submitting...">Submit to your {ct.terms.tutor}</SubmitButton>
          <span className="text-xs text-stone-500">AI drafts a first marking; your {ct.terms.tutor} reviews it before you get feedback.</span>
        </div>
      </form>
    </div>
  );
}
