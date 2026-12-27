import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { ActionButton, ActionForm, ActionLink } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { WorksheetPaper } from "@/components/maker/worksheet";
import { updateWorksheet } from "@/app/maker-actions";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { listClassrooms } from "@/lib/data";
import { getWorksheet } from "@/lib/maker";

export const metadata = { title: "Worksheet" };

export default async function TutorWorksheet({ params, searchParams }: PageProps<"/tutor/worksheets/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("tutor");
  const w = Number.isInteger(id) && id > 0 ? await getWorksheet(id) : null;
  if (!w || !canAccess(user, { courseId: w.course_id })) notFound();
  const answers = (await searchParams).view === "answers";
  const rooms = (await listClassrooms([w.course_id])).filter((r) => r.status === "active");
  const tab = (on: boolean) => `rounded-lg px-4 py-2 text-sm font-semibold ${on ? "bg-brand-700 text-white" : "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50"}`;
  const hidden = <input type="hidden" name="worksheet_id" value={w.id} />;
  return (
    <div className="space-y-6">
      <div className="print:hidden">
        <PageTitle eyebrow={w.course_title} title={w.title} back={{ href: `/tutor/make?course=${w.course_id}`, label: "Maker" }} actions={<PrintButton />} />
        <div className="flex flex-wrap gap-2">
          <Link href={`/tutor/worksheets/${id}`} className={tab(!answers)}>Learner copy</Link>
          <Link href={`/tutor/worksheets/${id}?view=answers`} className={tab(answers)}>Answer sheet</Link>
        </div>
      </div>
      <Card className="print:hidden">
        {w.status === "published" ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <p className="flex-1">Shared with {w.classroom_name ?? "the whole course"}. {w.show_answers ? "Learners can see the answers." : "Learners cannot see the answers."}</p>
            <ActionForm action={updateWorksheet}>{hidden}<ActionLink name="action" value="answers">{w.show_answers ? "Hide the answers" : "Let learners see the answers"}</ActionLink></ActionForm>
            <ActionForm action={updateWorksheet}>{hidden}<ActionLink name="action" value="hide">Stop sharing</ActionLink></ActionForm>
          </div>
        ) : (
          <ActionForm action={updateWorksheet} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            {hidden}<input type="hidden" name="action" value="share" />
            <label className="block text-sm font-medium">Share with
              <select name="classroom_id" className={FIELD}><option value="">The whole course</option>{rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select>
            </label>
            <label className="block text-sm font-medium">Homework due (optional)<input type="date" name="due_on" className={FIELD} /></label>
            <ActionButton pending="Sharing...">Share</ActionButton>
          </ActionForm>
        )}
        <div className="mt-4 flex gap-5 border-t border-ink-100 pt-3">
          <ActionForm action={updateWorksheet}>{hidden}<ActionLink name="action" value="copy">Edit a copy</ActionLink></ActionForm>
          <ActionForm action={updateWorksheet} confirm="Delete this worksheet?">{hidden}<input type="hidden" name="action" value="delete" /><ActionLink danger>Delete</ActionLink></ActionForm>
        </div>
      </Card>
      <WorksheetPaper title={w.title} subtitle={`${w.course_title}${w.topic_title ? ` · ${w.topic_title}` : ""}`} body={w.body} answers={answers} />
    </div>
  );
}
