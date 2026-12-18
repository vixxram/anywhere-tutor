import Link from "next/link";
import { Card, PageTitle, ProgressBar } from "@/components/ui";
import { Icon } from "@/components/icons";
import { studentDecks } from "@/lib/data";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Flashcards" };

export default async function StudentCards() {
  const user = await requireUser("student");
  const decks = await studentDecks(user.id);
  const due = decks.reduce((n, d) => n + d.due, 0);
  const courses = [...new Map(decks.map((d) => [d.course_id, d.course_title])).entries()];

  return (
    <div className="space-y-8">
      <PageTitle title="Flashcards" actions={due > 0 ? <StudyLink deck="all" label={`Review all ${due} due`} /> : undefined} />
      <p className="-mt-4 max-w-2xl text-sm text-ink-600">
        Look at the front, try to remember the answer, then turn the card over. Cards you know come back after a few days, then weeks. Cards you miss come back today.
      </p>
      {decks.length === 0 && <p className="text-sm text-ink-500">Your tutor hasn&apos;t added any flashcards yet.</p>}
      {courses.map(([courseId, title]) => (
        <section key={courseId} className="space-y-3">
          <h2 className="text-base font-semibold">{title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {decks.filter((d) => d.course_id === courseId).map((d) => (
              <Card key={d.key} className="flex flex-col">
                <div className="flex items-start gap-3">
                  <span className="rounded-lg bg-brand-50 p-2 text-brand-700"><Icon name="cards" className="h-5 w-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{d.title}</p>
                    <p className="text-xs text-ink-500">{d.total} cards · {d.known} known</p>
                  </div>
                </div>
                <ProgressBar value={(d.known / d.total) * 100} className="mt-4" />
                <div className="mt-4 flex items-center gap-3 text-xs">
                  {d.due > 0 && <span className="rounded-full bg-sun-100 px-2 py-0.5 font-medium text-sun-700">{d.due} due</span>}
                  {d.fresh > 0 && <span className="rounded-full bg-brand-50 px-2 py-0.5 font-medium text-brand-800">{d.fresh} new</span>}
                  <span className="flex-1" />
                  {d.due + d.fresh > 0 ? <StudyLink deck={d.key} label="Study" /> : <span className="text-ink-500">All done for today</span>}
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function StudyLink({ deck, label }: { deck: string; label: string }) {
  return (
    <Link href={`/student/cards/study?deck=${deck}`} className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-800">
      {label} <Icon name="arrow" className="h-4 w-4" />
    </Link>
  );
}
