import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { parentDraftFeedback, parentRelease } from "@/app/homeschool-actions";
import { getQuestion, getSubmission } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { parentTeachesSubmission } from "@/lib/scope";
import type { Marking } from "@/lib/types";

export const metadata = { title: "Check an answer" };

const ISSUE: Record<string, string> = {
  found: "bg-emerald-100 text-emerald-800",
  partial: "bg-amber-100 text-amber-800",
  missed: "bg-red-100 text-red-800",
};
const ISSUE_WORD: Record<string, string> = { found: "got it", partial: "partly", missed: "missed" };

/**
 * The parent checks their child's written answer. The first marking is only for the
 * parent; the child sees nothing until the parent releases their own feedback.
 */
export default async function ParentReview({ params }: PageProps<"/parent/school/review/[id]">) {
  const { id } = await params;
  const user = await requireUser("parent");
  if (!parentTeachesSubmission(user.id, Number(id))) notFound();
  const s = await getSubmission(Number(id));
  if (!s) notFound();
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) notFound();
  const marking = s.ai_marking ? (JSON.parse(s.ai_marking) as Marking) : null;
  const released = s.status === "released";

  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${s.student_name} · ${s.topic_title}`} title="Check the answer" back={{ href: "/parent/school/review", label: "Answers to check" }} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <h2 className="mb-2 font-semibold">Question</h2>
            <p className="text-sm">{q.prompt}</p>
            <details className="mt-3 text-sm" open>
              <summary className="cursor-pointer font-medium text-brand-700">What a good answer includes</summary>
              <div className="mt-2 whitespace-pre-wrap text-ink-700">{q.outline}</div>
            </details>
          </Card>
          <Card>
            <h2 className="mb-2 font-semibold">{s.student_name}&apos;s answer</h2>
            <div className="whitespace-pre-wrap text-sm leading-relaxed">{s.answer}</div>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <h2 className="mb-1 font-semibold">First marking</h2>
            <p className="mb-3 text-xs text-ink-500">A suggestion to help you. Only you see it.</p>
            {!marking ? (
              <p className="text-sm text-ink-500">Not ready yet. Refresh in a minute.</p>
            ) : (
              <div className="space-y-3 text-sm">
                {marking.demo && <p className="rounded bg-amber-50 p-2 text-xs text-amber-900">Sample only: first marking is not switched on yet.</p>}
                <p><span className="font-medium">Suggested grade:</span> {marking.provisional_grade}</p>
                <p className="text-ink-700">{marking.summary}</p>
                <ul className="space-y-2">
                  {marking.issues.map((i, n) => (
                    <li key={n} className="flex gap-2">
                      <span className={`h-fit shrink-0 rounded px-1.5 py-0.5 text-xs font-medium ${ISSUE[i.status]}`}>{ISSUE_WORD[i.status]}</span>
                      <span><span className="font-medium">{i.issue}</span><span className="block text-ink-600">{i.comment}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
          {!released && marking && (
            <Card>
              <h2 className="mb-1 font-semibold">Your notes</h2>
              <form action={parentDraftFeedback} className="space-y-3">
                <input type="hidden" name="id" value={s.id} />
                <p className="text-sm text-ink-600">A few words is enough, e.g. “Good method, careless with the sign in step 2, practise more of these.” They are written up as kind feedback for you to check.</p>
                <textarea name="notes" required rows={4} maxLength={5000} defaultValue={s.tutor_notes ?? ""} className="w-full rounded-lg border border-ink-200 p-2 text-sm" />
                <SubmitButton pending="Writing it up..." variant="secondary">{s.feedback ? "Write it up again" : "Write it up for me"}</SubmitButton>
              </form>
            </Card>
          )}
        </div>
      </div>

      {released ? (
        <Card>
          <h2 className="mb-2 font-semibold">Feedback you sent{s.final_mark != null ? ` · ${s.final_mark}/100` : ""}</h2>
          <Markdown>{s.feedback ?? ""}</Markdown>
        </Card>
      ) : (
        <Card>
          <h2 className="mb-1 font-semibold">Your feedback</h2>
          <p className="mb-4 text-sm text-ink-600">Write it yourself, or edit the write-up. {s.student_name} sees nothing until you send it.</p>
          <form action={parentRelease} className="space-y-4">
            <input type="hidden" name="id" value={s.id} />
            <textarea name="feedback" required rows={10} defaultValue={s.feedback ?? ""} className="w-full rounded-lg border border-ink-200 p-3 text-sm" />
            <details className="text-sm">
              <summary className="cursor-pointer font-medium text-brand-700">Model answer to show (optional)</summary>
              <textarea name="corrected_answer" rows={10} defaultValue={s.corrected_answer ?? ""} className="mt-2 w-full rounded-lg border border-ink-200 p-3" />
            </details>
            <label className="block text-sm font-medium">
              Mark out of 100 <span className="font-normal text-ink-500">(optional)</span>
              <input name="final_mark" type="number" min={0} max={100} step={1} defaultValue={s.final_mark ?? ""} className="mt-1 block w-32 rounded-lg border border-ink-200 p-2 font-normal" />
            </label>
            <SubmitButton pending="Sending...">Send to {s.student_name}</SubmitButton>
          </form>
        </Card>
      )}
    </div>
  );
}
