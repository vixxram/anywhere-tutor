import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { setMockStatus, updateMockPaper } from "@/app/actions";
import { getMockPaper, listAllQuestions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";

const field = "mt-1 w-full rounded-lg border border-stone-300 p-2 text-sm font-normal";

export default async function TutorMockPaper({ params }: PageProps<"/tutor/mocks/[id]">) {
  const { id } = await params;
  const user = await requireUser("tutor");
  if (!canAccess(user, { paperId: Number(id) })) notFound();
  const data = await getMockPaper(Number(id), { forTutor: true });
  if (!data) notFound();
  const all = await listAllQuestions(data.paper.course_id);
  const { paper, questions } = data;
  const selected = new Set(questions.map((q) => q.id));
  // Selected questions first, in paper order, then the rest.
  const ordered = [...questions, ...all.filter((q) => !selected.has(q.id))];
  const published = paper.status === "published";

  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Mock exam" title={paper.title} back={{ href: `/tutor/mocks?course=${paper.course_id}`, label: "Mock exams" }} />

      <Card className="flex flex-wrap items-center gap-4">
        <div className="flex-1 text-sm">
          <p className="font-medium">{published ? "Published: students can sit this paper." : "Draft: students cannot see this paper yet."}</p>
          <p className="text-stone-600">
            {questions.length} questions · answer {paper.answers_required} · {paper.duration_minutes} minutes
          </p>
        </div>
        <form action={setMockStatus}>
          <input type="hidden" name="paper_id" value={paper.id} />
          <input type="hidden" name="status" value={published ? "draft" : "published"} />
          <SubmitButton pending="Saving..." variant={published ? "secondary" : "primary"}>{published ? "Unpublish" : "Publish paper"}</SubmitButton>
        </form>
      </Card>

      <form action={updateMockPaper} className="space-y-6">
        <input type="hidden" name="paper_id" value={paper.id} />
        <Card className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-medium sm:col-span-2">Title<input name="title" defaultValue={paper.title} required className={field} /></label>
          <label className="block text-sm font-medium">Time allowed (minutes)<input name="duration_minutes" type="number" min={5} max={600} defaultValue={paper.duration_minutes} required className={field} /></label>
          <label className="block text-sm font-medium">Questions to answer<input name="answers_required" type="number" min={1} max={20} defaultValue={paper.answers_required} required className={field} /></label>
          <label className="block text-sm font-medium sm:col-span-2">Instructions to candidates<textarea name="instructions" rows={3} defaultValue={paper.instructions} className={field} /></label>
        </Card>

        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Questions on this paper</h2>
          <p className="text-sm text-stone-600">
            Tick the questions to include. Exam-level questions work best. Questions stay hidden from practice until you approve them, so you can keep mock-only questions as drafts.
          </p>
          {ordered.length === 0 ? (
            <p className="text-sm text-stone-500">No questions yet. Add some in Content first.</p>
          ) : (
            <Card className="divide-y divide-stone-100 p-0">
              {ordered.map((q) => (
                <label key={q.id} className="flex cursor-pointer items-start gap-3 px-5 py-3 hover:bg-stone-50">
                  <input type="checkbox" name="question_ids" value={q.id} defaultChecked={selected.has(q.id)} className="mt-1" />
                  <span className="flex-1">
                    <span className="flex items-center gap-2">
                      <LevelBadge level={q.level} />
                      <span className="text-xs text-stone-500">{q.topic_title}</span>
                      {q.status !== "approved" && <span className="text-xs text-amber-700">draft (mock only)</span>}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-sm">{q.prompt}</span>
                  </span>
                </label>
              ))}
            </Card>
          )}
        </section>
        <SubmitButton pending="Saving...">Save paper</SubmitButton>
      </form>
    </div>
  );
}
