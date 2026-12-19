import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { submitAnswer } from "@/app/actions";
import { getQuestion, getTopic } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { AnswerBox } from "@/components/answer-box";
import { ANSWER_BOX_TEXT } from "@/content/learning";
import Link from "next/link";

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
          <p className="mt-3 text-sm text-slate-500">
            {ct.examGuidance}
          </p>
        )}
      </Card>
      <form action={submitAnswer} className="space-y-3">
        <input type="hidden" name="question_id" value={q.id} />
        <AnswerBox />
        <div className="flex items-center gap-3">
          <SubmitButton pending="Submitting...">Submit to your {ct.terms.tutor}</SubmitButton>
          <span className="text-xs text-slate-500">Your {ct.terms.tutor} reviews every answer before you get feedback.</span>
        </div>
        <Link href={`/student/scans/new?course=${t?.topic.course_id ?? ""}&topic=${q.topic_id}&question=${q.id}`} className="inline-block text-sm font-medium text-brand-700 underline">
          {ANSWER_BOX_TEXT.paper}
        </Link>
      </form>
    </div>
  );
}
