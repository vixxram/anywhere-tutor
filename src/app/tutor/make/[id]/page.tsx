import { notFound, redirect } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { Refresh } from "@/components/refresh";
import { MakerEditor } from "@/components/maker/editor";
import { deleteDraft } from "@/app/maker-actions";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { listClassrooms } from "@/lib/data";
import { getMakerDraft } from "@/lib/maker";
import { courseType } from "@/content/course-types";
import { makerKind, MAKER_TEXT } from "@/content/maker";

export const metadata = { title: "Check your draft" };

export default async function DraftPage({ params }: PageProps<"/tutor/make/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("tutor");
  const d = Number.isInteger(id) && id > 0 ? await getMakerDraft(id) : null;
  if (!d || !canAccess(user, { courseId: d.course_id })) notFound();
  if (d.status === "saved") redirect(`/tutor/make?course=${d.course_id}`);
  const ct = courseType(d.course_type);
  const back = { href: `/tutor/make?course=${d.course_id}`, label: "Maker" };

  if (d.status === "making" || d.status === "failed") {
    return (
      <div>
        <PageTitle eyebrow={d.source} title={d.status === "making" ? `Writing your ${makerKind(d.kind).label.toLowerCase()}…` : MAKER_TEXT.failed} back={back} />
        <Card>
          {d.status === "making" ? (
            <>
              <Refresh seconds={3} />
              <div className="flex items-center gap-4">
                <span className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" aria-hidden="true" />
                <p role="status" className="text-sm text-ink-700">{MAKER_TEXT.making}</p>
              </div>
            </>
          ) : (
            <p className="text-sm text-ink-700">{d.error} Go back and try again, or start from a blank page.</p>
          )}
          <form action={deleteDraft} className="mt-4">
            <input type="hidden" name="draft_id" value={d.id} />
            <button className="text-sm text-red-700 underline">{d.status === "making" ? "Stop and delete" : "Delete"}</button>
          </form>
        </Card>
      </div>
    );
  }

  const rooms = (await listClassrooms([d.course_id])).filter((r) => r.status === "active").map((r) => ({ id: r.id, name: r.name }));
  return (
    <div>
      <PageTitle eyebrow={`${ct.name} · ${d.course_title}${d.topic_title ? ` · ${d.topic_title}` : ""}`} title={`Check your ${makerKind(d.kind).label.toLowerCase()}`} back={back} />
      <p className="-mt-4 mb-6 text-sm text-ink-600">{d.source}. {MAKER_TEXT.check}</p>
      {d.flags.length > 0 && (
        <p className="mb-6 rounded-lg bg-sun-50 px-4 py-3 text-sm text-sun-700">{MAKER_TEXT.flags} <strong>{d.flags.map((f) => f.text).join(", ")}</strong></p>
      )}
      <MakerEditor draftId={d.id} kind={d.kind} title={d.title} body={d.body} rooms={rooms} learners={ct.terms.learners} />
      <form action={deleteDraft} className="mt-6">
        <input type="hidden" name="draft_id" value={d.id} />
        <button className="text-sm text-red-700 underline">Delete this draft</button>
      </form>
    </div>
  );
}
