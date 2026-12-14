import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, LevelBadge, Markdown, PageTitle } from "@/components/ui";
import { StudyHelper } from "./study-helper";
import { getTopic } from "@/lib/data";

export default async function TopicPage({ params }: PageProps<"/student/topics/[id]">) {
  const { id } = await params;
  const data = await getTopic(Number(id), { forTutor: false });
  if (!data) notFound();
  const { topic, subtopics, authorities, questions } = data;
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={topic.course} title={topic.title} back={{ href: "/student", label: "Your course" }} />
      <p className="-mt-4 max-w-3xl text-stone-600">{topic.summary}</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Notes</h2>
          {subtopics.map((s) => (
            <details key={s.id} className="group rounded-xl border border-stone-200 bg-white shadow-sm">
              <summary className="cursor-pointer list-none px-5 py-3 font-medium">
                <span className="mr-2 text-stone-400">{s.position}.</span>
                {s.title}
              </summary>
              <div className="border-t border-stone-100 px-5 py-4 text-sm">
                <Markdown>{s.body}</Markdown>
              </div>
            </details>
          ))}

          <h2 className="pt-4 text-lg font-semibold">Practice questions</h2>
          {questions.map((q) => (
            <Link key={q.id} href={`/student/questions/${q.id}`} className="block">
              <Card className="hover:border-indigo-300">
                <LevelBadge level={q.level} />
                <p className="mt-2 text-sm">{q.prompt}</p>
              </Card>
            </Link>
          ))}
        </div>

        <aside className="space-y-6">
          <StudyHelper topicId={topic.id} />
          <Card>
            <h2 className="font-semibold">Authorities ({authorities.length})</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {authorities.map((a) => (
                <li key={a.id}>
                  <span className={a.kind === "case" ? "italic" : "font-medium"}>{a.name}</span>{" "}
                  <span className="text-stone-500">{a.citation}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
