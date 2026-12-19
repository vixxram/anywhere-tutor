import { notFound } from "next/navigation";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { ScanBadge, ScanPages } from "@/components/scans";
import { deleteScan, requestScanFeedback, shareScan } from "@/app/scan-actions";
import { getScan, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canSeeScan } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { SCAN_KINDS, SCANNER_TEXT } from "@/content/scanner";

export default async function StudentScan({ params }: PageProps<"/student/scans/[id]">) {
  const user = await requireUser("student");
  const id = Number((await params).id);
  if (!Number.isInteger(id) || !canSeeScan(user, id)) notFound();
  const s = await getScan(id);
  if (!s) notFound();
  const ct = courseType(s.course_type);
  const mine = s.created_by === user.id;
  const topics = mine && s.feedback_status === "none" && !s.topic_id ? await listTopics({ forTutor: false, courseIds: [s.course_id] }) : [];

  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${s.course_title} · ${SCAN_KINDS[s.kind].label}${s.topic_title ? ` · ${s.topic_title}` : ""}`} title={s.title} back={{ href: "/student/scans", label: "Scanner" }} />

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="order-2 lg:order-1">
          <ScanPages scan={s} />
        </div>

        <div className="order-1 space-y-4 lg:order-2">
          {s.feedback_status === "released" && (
            <Card className="border-emerald-200">
              <h2 className="mb-2 font-semibold">Feedback from your {ct.terms.tutor}</h2>
              {s.final_mark != null && <p className="mb-2 text-sm font-semibold">Mark: {s.final_mark}/100</p>}
              <div className="text-sm"><Markdown>{s.feedback ?? ""}</Markdown></div>
            </Card>
          )}

          <Card>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-semibold">Status</h2>
              {s.feedback_status !== "none" && <ScanBadge status={s.feedback_status} learnerView />}
            </div>
            <p className="mt-2 text-sm text-ink-600">
              {!mine
                ? `Your ${ct.terms.tutor} scanned this for you.`
                : s.shared
                  ? `Shared with your ${ct.terms.tutor}.`
                  : "Only you can see this scan."}
              {(s.feedback_status === "requested" || s.feedback_status === "drafted") && ` Your ${ct.terms.tutor} is preparing feedback. You'll get a notification when it is ready.`}
            </p>
            {s.message && <p className="mt-2 rounded-lg bg-ink-50 p-2 text-sm text-ink-700">“{s.message}”</p>}
            {s.question_prompt && <p className="mt-2 text-xs text-ink-500">Answers: {s.question_prompt.slice(0, 200)}</p>}

            {mine && !s.shared && (
              <form action={shareScan} className="mt-4">
                <input type="hidden" name="scan_id" value={s.id} />
                <SubmitButton pending="Sharing..." variant="secondary">{SCANNER_TEXT.learnerShare}</SubmitButton>
              </form>
            )}
            {mine && s.feedback_status === "none" && (
              <form action={requestScanFeedback} className="mt-4 space-y-2">
                <input type="hidden" name="scan_id" value={s.id} />
                {!s.topic_id && (
                  <label className="block text-sm font-medium capitalize">
                    {ct.terms.topic}
                    <select name="topic_id" required defaultValue="" className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal">
                      <option value="" disabled>Choose...</option>
                      {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
                    </select>
                  </label>
                )}
                <p className="text-xs text-ink-500">{SCANNER_TEXT.askFeedbackHint(ct.terms.topic)}</p>
                <SubmitButton pending="Sending...">{SCANNER_TEXT.askFeedback}</SubmitButton>
              </form>
            )}
          </Card>

          {mine && (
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
