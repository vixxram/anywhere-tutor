import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { searchForStudent, type SearchHit } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";

export const metadata = { title: "Search" };

const KIND: Record<SearchHit["kind"], string> = {
  topic: "Topic", notes: "Notes", question: "Practice question", material: "Material", quiz: "Quiz", card: "Flashcard", my_note: "My notes",
};

export default async function Search({ searchParams }: PageProps<"/student/search">) {
  const user = await requireUser("student");
  const raw = (await searchParams).q;
  const q = String(Array.isArray(raw) ? raw[0] : raw ?? "").slice(0, 100);
  const hits = q ? await searchForStudent(user.id, courseIdsFor(user), q) : [];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageTitle title="Search your courses" />
      <form className="flex gap-2" role="search">
        <label className="relative flex-1">
          <span className="sr-only">Search</span>
          <Icon name="search" className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-ink-400" />
          <input name="q" type="search" defaultValue={q} autoFocus placeholder="Search notes, questions, materials, quizzes, flashcards…" className="w-full rounded-lg border border-ink-200 py-2 pl-10 pr-3 text-sm" />
        </label>
        <button className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">Search</button>
      </form>
      {q && q.trim().length < 2 && <p className="text-sm text-ink-500">Type at least 2 letters.</p>}
      {q.trim().length >= 2 && (
        <p className="text-sm text-ink-500">{hits.length === 0 ? `Nothing found for “${q}”.` : `${hits.length} result${hits.length === 1 ? "" : "s"} for “${q}”`}</p>
      )}
      {hits.length > 0 && (
        <Card className="divide-y divide-ink-100 p-0">
          {hits.map((h, i) => (
            <Link key={i} href={h.href} className="block px-5 py-3 hover:bg-ink-50">
              <p className="text-xs text-ink-400"><span className="font-semibold text-brand-700">{KIND[h.kind]}</span> · {h.context}</p>
              <p className="mt-0.5 font-medium">{h.title}</p>
              {h.snippet && <p className="mt-0.5 line-clamp-2 text-sm text-ink-600">{h.snippet}</p>}
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
