import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { addFlashcards, updateFlashcard } from "@/app/actions";
import { flashcardCounts, listCourses, listFlashcards, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Flashcards" };

const field = "mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal";

export default async function TutorCards({ searchParams }: PageProps<"/tutor/cards">) {
  const user = await requireUser("tutor");
  const sp = await searchParams;
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, sp.course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [topics, counts] = await Promise.all([listTopics({ forTutor: true, courseIds: [course.id] }), flashcardCounts(course.id)]);
  const topicId = Number(sp.topic) || 0;
  const topic = topics.find((t) => t.id === topicId) ?? null;
  const cards = await listFlashcards(course.id, topic?.id ?? null);
  const decks = [{ id: 0, title: "General (whole course)" }, ...topics.map((t) => ({ id: t.id, title: t.title }))];

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Flashcards" />
      <CoursePicker courses={courses} current={course} path="/tutor/cards" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">
        Write a question on the front and the answer on the back. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} review them with spaced repetition:
        cards they know come back less often, cards they miss come back the same day. Cards show as soon as you add them, on published {ct.terms.topics}.
      </p>

      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <nav aria-label="Decks">
          <Card className="divide-y divide-ink-100 p-0">
            {decks.map((dk) => (
              <Link
                key={dk.id}
                href={`/tutor/cards?course=${course.id}${dk.id ? `&topic=${dk.id}` : ""}`}
                aria-current={dk.id === (topic?.id ?? 0) ? "page" : undefined}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-ink-50 ${dk.id === (topic?.id ?? 0) ? "bg-brand-50 font-semibold text-brand-800" : ""}`}
              >
                <span className="flex-1">{dk.title}</span>
                <span className="text-xs text-ink-500">{counts.get(dk.id) ?? 0}</span>
              </Link>
            ))}
          </Card>
        </nav>

        <div className="min-w-0 space-y-6">
          <Card>
            <h2 className="font-semibold">Add cards to “{topic?.title ?? "General"}”</h2>
            <form action={addFlashcards} className="mt-3 space-y-3">
              <input type="hidden" name="course_id" value={course.id} />
              <input type="hidden" name="topic_id" value={topic?.id ?? ""} />
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-medium">Front (question)<textarea name="front" rows={2} maxLength={1000} className={field} /></label>
                <label className="block text-sm font-medium">Back (answer)<textarea name="back" rows={2} maxLength={3000} className={field} /></label>
              </div>
              <details className="text-sm">
                <summary className="cursor-pointer font-medium text-brand-700">Add many at once</summary>
                <label className="mt-2 block text-sm">
                  One card per line: front | back. You can also paste two columns from a spreadsheet.
                  <textarea name="bulk" rows={6} className={`${field} font-mono`} placeholder={"Capital of Mauritius | Port Louis\nPhotosynthesis needs | Light, water and carbon dioxide"} />
                </label>
              </details>
              <SubmitButton pending="Adding...">Add cards</SubmitButton>
            </form>
          </Card>

          {cards.length === 0 ? (
            <p className="text-sm text-ink-500">No cards here yet.</p>
          ) : (
            <section className="space-y-2">
              <h2 className="text-base font-semibold">{cards.length} cards</h2>
              {cards.map((c) => (
                <details key={c.id} className="rounded-xl border border-ink-100 bg-white">
                  <summary className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-3 text-sm">
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{c.front}</span>
                      <span className="block truncate text-ink-500">{c.back}</span>
                    </span>
                    {c.seen > 0 && <span className="text-xs text-ink-500">known by {c.known} of {c.seen}</span>}
                  </summary>
                  <div className="border-t border-ink-100 px-5 py-4">
                    <form action={updateFlashcard} className="grid gap-3 sm:grid-cols-2">
                      <input type="hidden" name="card_id" value={c.id} />
                      <label className="block text-sm font-medium">Front<textarea name="front" rows={2} required maxLength={1000} defaultValue={c.front} className={field} /></label>
                      <label className="block text-sm font-medium">Back<textarea name="back" rows={2} required maxLength={3000} defaultValue={c.back} className={field} /></label>
                      <div className="flex items-center gap-4">
                        <SubmitButton pending="Saving..." variant="secondary">Save card</SubmitButton>
                        <button name="action" value="delete" formNoValidate className="text-xs text-red-700 underline">Delete card</button>
                      </div>
                    </form>
                  </div>
                </details>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
