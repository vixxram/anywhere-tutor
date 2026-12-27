import Link from "next/link";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { AddVideo } from "@/components/videos/add-form";
import { Card, PageTitle } from "@/components/ui";
import { clockText, VIDEO_TEXT as T } from "@/content/videos";
import { requireUser } from "@/lib/auth";
import { listCourses, listQuizzes, listTopics } from "@/lib/data";
import { readyMadeLessons } from "@/lib/lesson-list";
import { courseIdsFor } from "@/lib/scope";
import { tutorVideos } from "@/lib/videos";

export const metadata = { title: T.title };

export default async function TutorVideos({ searchParams }: PageProps<"/tutor/videos">) {
  const user = await requireUser("tutor");
  const q = await searchParams;
  // The owner also adds videos to the ready-made lessons that every family or ACCA learner sees.
  const shared = user.role === "owner" && q.shared === "1";
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, q.course);
  if (!course && !shared) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const [videos, topics, quizzes] = await Promise.all([
    tutorVideos(shared ? null : course!.id),
    shared ? [] : listTopics({ forTutor: true, courseIds: [course!.id] }),
    shared ? [] : listQuizzes({ courseIds: [course!.id], forTutor: true }),
  ]);
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={shared ? T.shared : course!.title} title={T.title} actions={user.role === "owner" && <Link href={shared ? "/tutor/videos" : "/tutor/videos?shared=1"} className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-ink-50">{shared ? "My courses" : T.shared}</Link>} />
      {!shared && <CoursePicker courses={courses} current={course!} path="/tutor/videos" />}
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">{shared ? T.sharedHelp : T.tutorIntro}</p>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card><h2 className="mb-4 font-semibold">{T.add}</h2><AddVideo courseId={shared ? undefined : course!.id} topics={topics.map((t) => ({ id: t.id, title: t.title }))} quizzes={quizzes.map((z) => ({ id: z.id, title: z.title }))} lessons={shared ? readyMadeLessons() : undefined} topicId={Number(q.topic) || undefined} /></Card>
        <div>
          {videos.length === 0 ? <p className="text-sm text-ink-500">{T.none}</p> : (
            <Card className="divide-y divide-ink-100 p-0">
              {videos.map((v) => (
                <Link key={v.id} href={`/tutor/videos/${v.id}`} className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-ink-50">
                  <span aria-hidden className="flex h-10 w-14 shrink-0 items-center justify-center rounded bg-brand-900 text-white">▶</span>
                  <span className="min-w-0 flex-1"><span className="block font-medium">{v.title}</span><span className="block text-xs text-ink-500">{[v.topic_title ?? v.lesson_key, v.duration ? clockText(v.duration) : null, `${v.finished} finished, ${v.started} started`].filter(Boolean).join(" · ")}</span></span>
                  <span className={`rounded-full px-2 py-0.5 text-xs ${v.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{v.status === "published" ? T.published : T.draft}</span>
                </Link>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
