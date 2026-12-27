import { notFound } from "next/navigation";
import { connection } from "next/server";
import { PageTitle } from "@/components/ui";
import { WatchVideo } from "@/components/videos/watch";
import { VIDEO_TEXT as T } from "@/content/videos";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { canWatch, getVideo, viewOf } from "@/lib/videos";

export const metadata = { title: T.title };

export default async function StudentVideo({ params }: PageProps<"/student/videos/[id]">) {
  const user = await requireUser("student");
  await connection();
  const id = Number((await params).id);
  const v = Number.isInteger(id) ? getVideo(id) : undefined;
  if (!v || !canWatch(user, v)) notFound();
  const seen = viewOf(user.id, id);
  const quiz = v.quiz_id && getDb().prepare("SELECT 1 FROM quizzes WHERE id = ? AND status = 'published'").get(v.quiz_id) ? v.quiz_id : null;
  const back = v.topic_id ? { href: `/student/topics/${v.topic_id}`, label: "Lesson" } : v.lesson_key?.startsWith("acca:") ? { href: `/student/exams/${v.lesson_key.split(":").slice(1).join("/")}`, label: "Lesson" } : { href: "/student/videos", label: T.title };
  return (
    <div className="mx-auto max-w-4xl">
      <PageTitle back={back} title={v.title} />
      <WatchVideo id={id} source={v.source} src={v.source === "file" ? "" : v.ref} title={v.title} start={seen.position} done={Boolean(seen.done_at)} quizId={quiz} />
      {v.description && <p className="mt-5 whitespace-pre-wrap text-ink-700">{v.description}</p>}
    </div>
  );
}
