import Link from "next/link";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { reviewFlashcard } from "@/app/actions";
import { studyQueue } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { CARD_GRADES, cardMarkdown } from "@/content/learning";

export const metadata = { title: "Study flashcards" };

export default async function StudyCards({ searchParams }: PageProps<"/student/cards/study">) {
  const user = await requireUser("student");
  const raw = String((await searchParams).deck ?? "all");
  const deck = /^(all|[tc]\d+)$/.test(raw) ? raw : "all";
  const { due, fresh, queue } = await studyQueue(user.id, deck);
  const card = queue[0];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageTitle title="Flashcards" back={{ href: "/student/cards", label: "All decks" }} />
      {!card ? (
        <Card className="py-10 text-center">
          <p className="text-3xl">🎉</p>
          <p className="mt-2 text-lg font-semibold">Done for now</p>
          <p className="mt-1 text-sm text-ink-500">No more cards are due in this deck. Come back tomorrow to keep them fresh.</p>
          <Link href="/student/cards" className="mt-5 inline-block rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">Back to decks</Link>
        </Card>
      ) : (
        <>
          <p className="text-sm text-ink-500">
            {due.length} to review · {fresh.length} new{card.box === 0 && !due.some((d) => d.id === card.id) ? " · this card is new" : ""}
          </p>
          <details key={`${card.id}:${card.reviewed_at ?? "new"}:${due.length}`} className="group">
            <summary className="list-none">
              <Card className="flex min-h-56 cursor-pointer flex-col items-center justify-center gap-4 py-10 text-center hover:border-brand-200">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Question</p>
                <div className="text-lg font-medium"><Markdown>{cardMarkdown(card.front)}</Markdown></div>
                <span className="rounded-lg border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 group-open:hidden">Show answer</span>
              </Card>
            </summary>
            <Card className="mt-3 border-brand-200 bg-brand-50/40 py-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">Answer</p>
              <div className="mt-3"><Markdown>{cardMarkdown(card.back)}</Markdown></div>
            </Card>
            <form action={reviewFlashcard} className="mt-4 grid grid-cols-3 gap-3">
              <input type="hidden" name="card_id" value={card.id} />
              <input type="hidden" name="deck" value={deck} />
              {CARD_GRADES.map((g) => (
                <button key={g.id} name="grade" value={g.id} className={`rounded-xl px-3 py-3 text-white ${g.cls}`}>
                  <span className="block text-sm font-semibold">{g.label}</span>
                  <span className="block text-xs opacity-80">{g.hint}</span>
                </button>
              ))}
            </form>
          </details>
        </>
      )}
    </div>
  );
}
