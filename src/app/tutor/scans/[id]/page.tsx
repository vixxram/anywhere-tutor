import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { CommentBankField } from "@/components/comment-bank";
import { ScanBadge, ScanPages } from "@/components/scans";
import { deleteScan, releaseScanFeedback, runScanReviewAction } from "@/app/scan-actions";
import { getScan, listComments, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canSeeScan } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { SCAN_KINDS } from "@/content/scanner";
import type { ScanReview } from "@/lib/ai";

export default async function TutorScan({ params }: PageProps<"/tutor/scans/[id]">) {
  const user = await requireUser("tutor");
  const id = Number((await params).id);
  if (!Number.isInteger(id) || !canSeeScan(user, id)) notFound();
  const s = await getScan(id);
  if (!s) notFound();
  const ct = courseType(s.course_type);
  const review = s.review ? (JSON.parse(s.review) as ScanReview) : null;
  const unknownCites = review?.citation_check?.filter((c) => !c.inLibrary) ?? [];
  const [topics, comments] = await Promise.all([s.topic_id ? Promise.resolve([]) : listTopics({ forTutor: true, courseIds: [s.course_id] }), listComments(user.id)]);
  const fromLearner = s.created_by === s.student_id;
  const waiting = s.feedback_status === "requested" && !review && !s.review_error;

  return (
    <div className="space-y-6">
      <PageTitle
        eyebrow={`${s.student_name} · ${SCAN_KINDS[s.kind].label}${s.topic_title ? ` · ${s.topic_title}` : ""}`}
        title={s.title}
        back={{ href: `/tutor/scans?course=${s.course_id}`, label: "Scanner" }}
      />
      <div className="flex flex-wrap items-center gap-3 text-sm text-ink-600">
        <ScanBadge status={s.feedback_status} />
        <span>{fromLearner ? `Scanned by ${s.student_name}` : `Scanned by ${s.creator_name} for ${s.student_name}`} on {s.created_at.slice(0, 10)}</span>
      </div>
      {s.message && <Card><p className="text-sm"><span className="font-medium">Note:</span> {s.message}</p></Card>}
      {s.question_prompt && (
        <Card>
          <h2 className="mb-1 font-semibold">Question</h2>
          <p className="text-sm">{s.question_prompt}</p>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <ScanPages scan={s} />

        <div className="space-y-6">
          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">First marking</h2>
              {s.feedback_status !== "released" && (
                <form action={runScanReviewAction} className="flex flex-wrap items-center gap-2">
                  <input type="hidden" name="scan_id" value={s.id} />
                  {!s.topic_id && (
                    <select name="topic_id" required defaultValue="" className="rounded-lg border border-ink-200 p-2 text-sm">
                      <option value="" disabled>Choose the {ct.terms.topic}...</option>
                      {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                    </select>
                  )}
                  <SubmitButton pending="Reading the pages..." variant="secondary">{review ? "Re-run" : "Run first marking"}</SubmitButton>
                </form>
              )}
            </div>
            {waiting && <p className="text-sm text-ink-500">Being prepared. Refresh in a minute, or run it now.</p>}
            {s.review_error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-800">The first marking failed: {s.review_error}</p>}
            {!review && !waiting && !s.review_error && <p className="text-sm text-ink-500">Not marked. Run the first marking to read the pages and check them against the {ct.terms.topic}&apos;s notes, or write your feedback yourself.</p>}
            {review && (
              <div className="space-y-4 text-sm">
                {review.demo && <p className="rounded bg-amber-50 p-2 text-xs text-amber-900">Sample only: first marking is not switched on yet.</p>}
                {unknownCites.length > 0 && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-900">
                    <p className="font-medium">Citation check: not in the course library</p>
                    <ul className="mt-1 list-disc pl-5">{unknownCites.map((c) => <li key={c.text}>{c.text}: check it exists and is good law.</li>)}</ul>
                  </div>
                )}
                {review.provisional_grade && <p><span className="font-medium">Provisional grade:</span> {review.provisional_grade}</p>}
                <p className="text-ink-700">{review.summary}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-emerald-800">Strengths</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5">{review.strengths.map((x, i) => <li key={i}>{x}</li>)}</ul>
                  </div>
                  <div>
                    <p className="font-medium text-amber-800">To improve</p>
                    <ul className="mt-1 list-disc space-y-1 pl-5">{review.improvements.map((x, i) => <li key={i}>{x}</li>)}</ul>
                  </div>
                </div>
                <details>
                  <summary className="cursor-pointer font-medium text-brand-700">What the pages say (typed out)</summary>
                  <div className="mt-2 rounded-lg bg-ink-50 p-3"><Markdown>{review.transcription}</Markdown></div>
                </details>
              </div>
            )}
          </Card>

          {s.feedback_status !== "released" ? (
            <Card>
              <h2 className="mb-1 font-semibold">Check, edit and send</h2>
              <p className="mb-3 text-sm text-ink-600">Nothing reaches {s.student_name} until you send it. Markdown is supported.</p>
              <form action={releaseScanFeedback} className="space-y-4">
                <input type="hidden" name="scan_id" value={s.id} />
                <CommentBankField comments={comments} name="feedback" required rows={14} defaultValue={review?.draft_feedback ?? ""} className="w-full rounded-lg border border-ink-200 p-3 text-sm" />
                {s.kind === "work" && (
                  <label className="block text-sm font-medium">
                    Mark <span className="font-normal text-ink-500">(optional. {ct.markHint})</span>
                    <input name="final_mark" type="number" min={0} max={100} step={1} className="mt-1 block w-32 rounded-lg border border-ink-200 p-2 font-normal" />
                  </label>
                )}
                <SubmitButton pending="Sending...">Send feedback to {s.student_name}</SubmitButton>
              </form>
            </Card>
          ) : (
            <Card>
              <h2 className="mb-2 font-semibold">Feedback sent {s.released_at?.slice(0, 10)}</h2>
              {s.final_mark != null && <p className="mb-2 text-sm font-semibold">Mark: {s.final_mark}/100</p>}
              <div className="text-sm"><Markdown>{s.feedback ?? ""}</Markdown></div>
            </Card>
          )}

          {(s.created_by === user.id || user.role === "owner") && (
            <form action={deleteScan}>
              <input type="hidden" name="scan_id" value={s.id} />
              <button className="text-sm text-red-700 underline">Delete this scan</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
