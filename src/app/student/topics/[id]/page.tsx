import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, LevelBadge, Markdown, PageTitle } from "@/components/ui";
import { StudyHelper } from "./study-helper";
import { getTopic, listMaterialsForStudent } from "@/lib/data";
import { MaterialList } from "@/components/materials";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { FEATURES_ON } from "@/content/features";

export default async function TopicPage({ params }: PageProps<"/student/topics/[id]">) {
  const { id } = await params;
  const user = await requireUser("student");
  if (!canAccess(user, { topicId: Number(id) })) notFound();
  const data = await getTopic(Number(id), { forTutor: false });
  if (!data) notFound();
  const ct = courseType(data.topic.course_type);
  const { topic, subtopics, authorities, questions, recordings } = data;
  const materials = await listMaterialsForStudent(user.id, { topicId: topic.id });
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={topic.course} title={topic.title} back={{ href: "/student", label: data.topic.course_title }} />
      <p className="-mt-4 max-w-3xl text-slate-600">{topic.summary}</p>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Notes</h2>
          {subtopics.map((s) => (
            <details key={s.id} className="group rounded-xl border border-slate-200 bg-white shadow-sm">
              <summary className="cursor-pointer list-none px-5 py-3 font-medium">
                <span className="mr-2 text-slate-400">{s.position}.</span>
                {s.title}
              </summary>
              <div className="border-t border-slate-100 px-5 py-4 text-sm">
                <Markdown>{s.body}</Markdown>
              </div>
            </details>
          ))}

          {materials.length > 0 && (
            <>
              <h2 className="pt-4 text-lg font-semibold">Materials</h2>
              <Card className="py-1"><MaterialList materials={materials} /></Card>
            </>
          )}

          {FEATURES_ON.recordings && recordings.length > 0 && (
            <>
              <h2 className="pt-4 text-lg font-semibold">Class recordings</h2>
              {recordings.map((r) => (
                <details key={r.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3">
                    <span className="flex-1 font-medium">{r.title}</span>
                    {r.recorded_on && <span className="text-xs text-slate-500">{r.recorded_on}</span>}
                    {r.video_url && (
                      <a href={r.video_url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-700 underline">
                        Watch
                      </a>
                    )}
                  </summary>
                  {r.transcript && (
                    <div className="max-h-96 overflow-y-auto whitespace-pre-wrap border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">{r.transcript}</div>
                  )}
                </details>
              ))}
            </>
          )}

          <h2 className="pt-4 text-lg font-semibold">Practice questions</h2>
          {questions.map((q) => (
            <Link key={q.id} href={`/student/questions/${q.id}`} className="block">
              <Card className="hover:border-indigo-300">
                <LevelBadge level={q.level} label={ct.levels[q.level]} />
                <p className="mt-2 text-sm">{q.prompt}</p>
              </Card>
            </Link>
          ))}
        </div>

        <aside className="space-y-6">
          <StudyHelper topicId={topic.id} tutorWord={ct.terms.tutor} />
          <Card>
            <h2 className="font-semibold">{ct.sourcesLabel} ({authorities.length})</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {authorities.map((a) => (
                <li key={a.id}>
                  <span className={a.kind === "case" ? "italic" : "font-medium"}>{a.name}</span>{" "}
                  <span className="text-slate-500">{a.citation}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
