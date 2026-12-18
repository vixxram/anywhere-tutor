import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle, StatusBadge } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { approveAndRelease, deleteComment, generateFeedback, runMarkingAction, saveComment, startReview } from "@/app/actions";
import { getQuestion, getSubmission, listComments } from "@/lib/data";
import { CommentBankField } from "@/components/comment-bank";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import type { Marking } from "@/lib/types";

const ISSUE: Record<string, string> = {
  found: "bg-emerald-100 text-emerald-800",
  partial: "bg-amber-100 text-amber-800",
  missed: "bg-red-100 text-red-800",
};

export default async function ReviewPage({ params }: PageProps<"/tutor/submissions/[id]">) {
  const { id } = await params;
  const user = await requireUser("tutor");
  if (!canAccess(user, { submissionId: Number(id) })) notFound();
  const s = await getSubmission(Number(id));
  if (!s) notFound();
  const ct = courseType(s.course_type);
  const q = await getQuestion(s.question_id, { forTutor: true });
  if (!q) notFound();
  const marking = s.ai_marking ? (JSON.parse(s.ai_marking) as Marking) : null;
  const comments = await listComments(user.id);
  const unknownCites = marking?.citation_check?.filter((c) => !c.inLibrary) ?? [];

  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${s.topic_title} · ${s.student_name}`} title="Review answer" back={{ href: "/tutor", label: "Today" }} />
      <div className="flex items-center gap-3">
        <StatusBadge status={s.status} />
        {s.review_started_at && s.status !== "released" && <span className="text-xs text-slate-500">Review timer running</span>}
        {s.tutor_seconds != null && <span className="text-xs text-slate-500">Took {(s.tutor_seconds / 60).toFixed(1)} min</span>}
        {s.mock_title && <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-800">Mock exam: {s.mock_title}</span>}
        {s.final_mark != null && <span className="text-xs font-medium text-slate-700">Mark: {s.final_mark}/100</span>}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <h2 className="mb-2 font-semibold">Question</h2>
            <p className="text-sm">{q.prompt}</p>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer text-indigo-700">Model answer outline</summary>
              <div className="mt-2 whitespace-pre-wrap text-slate-700">{q.outline}</div>
            </details>
          </Card>
          <Card>
            <h2 className="mb-2 font-semibold">Student answer</h2>
            <div className="whitespace-pre-wrap text-sm leading-relaxed">{s.answer}</div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">First marking</h2>
              <form action={runMarkingAction}>
                <input type="hidden" name="id" value={s.id} />
                <SubmitButton pending="Marking..." variant="secondary">{marking ? "Re-run" : "Run first marking"}</SubmitButton>
              </form>
            </div>
            {!marking && <p className="text-sm text-slate-500">Not marked yet. It runs automatically after submission, or start it here.</p>}
            {marking && (
              <div className="space-y-4 text-sm">
                {marking.demo && <p className="rounded bg-amber-50 p-2 text-xs text-amber-900">Sample only: first marking is not switched on yet.</p>}
                {unknownCites.length > 0 && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-900">
                    <p className="font-medium">Citation check: not in the course library</p>
                    <ul className="mt-1 list-disc pl-5">
                      {unknownCites.map((c) => (
                        <li key={c.text}>{c.text}: check it exists and is good law.</li>
                      ))}
                    </ul>
                  </div>
                )}
                <p>
                  <span className="font-medium">Provisional grade:</span> {marking.provisional_grade}
                </p>
                <p className="text-slate-700">{marking.summary}</p>
                <ul className="space-y-2">
                  {marking.issues.map((i, n) => (
                    <li key={n} className="flex gap-2">
                      <span className={`h-fit shrink-0 rounded px-1.5 py-0.5 text-xs font-medium ${ISSUE[i.status]}`}>{i.status}</span>
                      <span>
                        <span className="font-medium">{i.issue}</span>
                        <span className="block text-slate-600">{i.comment}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {marking.authorities.length > 0 && (
                  <div>
                    <p className="font-medium">{ct.sourcesLabel} cited</p>
                    <ul className="mt-1 space-y-1">
                      {marking.authorities.map((a, n) => (
                        <li key={n}>
                          {a.used_well ? "✓" : "✗"} <span className="italic">{a.name}</span>: <span className="text-slate-600">{a.comment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </Card>

          {s.status !== "released" && marking && (
            <Card>
              <h2 className="mb-1 font-semibold">Your notes</h2>
              {!s.review_started_at ? (
                <form action={startReview} className="mt-2">
                  <input type="hidden" name="id" value={s.id} />
                  <p className="mb-3 text-sm text-slate-600">Start the review to time how long marking takes.</p>
                  <SubmitButton pending="Starting...">Start review</SubmitButton>
                </form>
              ) : (
                <form action={generateFeedback} className="space-y-3">
                  <input type="hidden" name="id" value={s.id} />
                  <p className="text-sm text-slate-600">A few words is enough. They are written up as formal feedback and a corrected answer for you to check.</p>
                  <CommentBankField
                    comments={comments}
                    name="tutor_notes"
                    required
                    rows={4}
                    defaultValue={s.tutor_notes ?? ""}
                    placeholder="e.g. Good on counsel. Missed caution entirely, Hunt is key. R v Smith doesn't exist. No clear conclusion."
                    className="w-full rounded-lg border border-slate-300 p-2 text-sm"
                  />
                  <SubmitButton pending="Drafting feedback...">{s.feedback ? "Redraft feedback" : "Draft formal feedback"}</SubmitButton>
                </form>
              )}
            </Card>
          )}
        </div>
      </div>

      {s.status === "feedback_drafted" && (
        <Card>
          <h2 className="mb-1 font-semibold">Check, edit and release</h2>
          <p className="mb-4 text-sm text-slate-600">Nothing reaches the {ct.terms.learner} until you release it. Markdown is supported.</p>
          <form action={approveAndRelease} className="space-y-4">
            <input type="hidden" name="id" value={s.id} />
            <label className="block text-sm font-medium">
              Feedback to the {ct.terms.learner}
              <span className="mt-1 block font-normal">
                <CommentBankField comments={comments} name="feedback" required rows={14} defaultValue={s.feedback ?? ""} className="w-full rounded-lg border border-slate-300 p-3" />
              </span>
            </label>
            <label className="block text-sm font-medium">
              Corrected answer
              <textarea name="corrected_answer" required rows={18} defaultValue={s.corrected_answer ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 p-3 font-normal" />
            </label>
            <label className="block text-sm font-medium">
              Mark out of 100 <span className="font-normal text-slate-500">(optional; {ct.markHint} Shown to the {ct.terms.learner} and used in progress tracking.)</span>
              <input name="final_mark" type="number" min={0} max={100} step={1} defaultValue={s.final_mark ?? ""} className="mt-1 block w-32 rounded-lg border border-slate-300 p-2 font-normal" />
            </label>
            <SubmitButton pending="Releasing...">Approve and release to {ct.terms.learner}</SubmitButton>
          </form>
        </Card>
      )}

      {s.status !== "released" && (
        <details className="rounded-xl border border-ink-100 bg-white">
          <summary className="cursor-pointer px-5 py-3 text-sm font-semibold">Comment bank ({comments.length})</summary>
          <div className="space-y-3 border-t border-ink-100 px-5 py-4 text-sm">
            <p className="text-ink-600">Comments you write often. Tap one above your notes or feedback to add it.</p>
            <form action={saveComment} className="flex gap-2">
              <input name="body" required maxLength={1000} placeholder="e.g. State the rule before applying it to the facts." className="flex-1 rounded-lg border border-ink-200 p-2" />
              <SubmitButton pending="Saving..." variant="secondary">Save comment</SubmitButton>
            </form>
            {comments.length > 0 && (
              <ul className="divide-y divide-ink-100">
                {comments.map((c) => (
                  <li key={c.id} className="flex items-start gap-3 py-2">
                    <span className="flex-1">{c.body}</span>
                    <form action={deleteComment}>
                      <input type="hidden" name="comment_id" value={c.id} />
                      <button className="text-xs text-red-700 underline">Delete</button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>
      )}

      {s.status === "released" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="mb-3 font-semibold">Released feedback</h2>
            <Markdown>{s.feedback ?? ""}</Markdown>
          </Card>
          <Card>
            <h2 className="mb-3 font-semibold">Corrected answer</h2>
            <div className="text-sm">
              <Markdown>{s.corrected_answer ?? ""}</Markdown>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
