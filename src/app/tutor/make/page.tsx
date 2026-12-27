import Link from "next/link";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { MakeForm } from "@/components/maker/make-form";
import { requireUser } from "@/lib/auth";
import { aiConfigured } from "@/lib/ai";
import { courseIdsFor } from "@/lib/scope";
import { listCourses, listTopics } from "@/lib/data";
import { listWorksheets, openMakerDrafts } from "@/lib/maker";
import { courseType } from "@/content/course-types";
import { bodyCount, makerKind, MAKER_TEXT } from "@/content/maker";

export const metadata = { title: "Maker" };

const STATUS = {
  making: { label: "Being written", cls: "bg-ink-100 text-ink-700" },
  ready: { label: "Ready to check", cls: "bg-sun-100 text-sun-700" },
  failed: { label: "Did not work", cls: "bg-red-100 text-red-800" },
  saved: { label: "Saved", cls: "bg-emerald-100 text-emerald-800" },
};

export default async function MakerPage({ searchParams }: PageProps<"/tutor/make">) {
  const user = await requireUser("tutor");
  const sp = await searchParams;
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, sp.course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [topics, drafts, sheets] = await Promise.all([listTopics({ forTutor: true, courseIds: [course.id] }), openMakerDrafts([course.id]), listWorksheets([course.id])]);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title={MAKER_TEXT.title} />
      <CoursePicker courses={courses} current={course} path="/tutor/make" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">{MAKER_TEXT.intro}</p>

      {drafts.length > 0 && (
        <section>
          <SectionTitle title="Your drafts" />
          <Card className="divide-y divide-ink-100 p-0">
            {drafts.map((d) => (
              <Link key={d.id} href={`/tutor/make/${d.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
                <span className="min-w-0 flex-1">
                  <span className="font-medium">{d.title}</span>
                  <span className="block truncate text-xs text-ink-500">{makerKind(d.kind).label} · {d.source}</span>
                </span>
                {d.status === "ready" && <span className="text-xs text-ink-500">{bodyCount(d.kind, d.body)} {makerKind(d.kind).unit}</span>}
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS[d.status].cls}`}>{STATUS[d.status].label}</span>
              </Link>
            ))}
          </Card>
        </section>
      )}

      <MakeForm
        courseId={course.id}
        topics={topics.map((t) => ({ id: t.id, title: t.title }))}
        topicWord={ct.terms.topic}
        initialTopic={Number(sp.topic) || null}
        initialKind={sp.kind === "cards" || sp.kind === "worksheet" ? sp.kind : "quiz"}
        on={aiConfigured()}
      />

      <section>
        <SectionTitle title={`Worksheets (${sheets.length})`} />
        {sheets.length === 0 ? (
          <p className="text-sm text-ink-500">Worksheets you save appear here, ready to print or share. Quizzes and flashcards go to their own pages.</p>
        ) : (
          <Card className="divide-y divide-ink-100 p-0">
            {sheets.map((w) => (
              <Link key={w.id} href={`/tutor/worksheets/${w.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
                <span className="min-w-0 flex-1 font-medium">{w.title}{w.topic_title && <span className="font-normal text-ink-500"> · {w.topic_title}</span>}</span>
                <span className="text-xs text-ink-500">{bodyCount("worksheet", w.body)} questions</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${w.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-ink-100 text-ink-700"}`}>
                  {w.status === "published" ? (w.classroom_name ? `Shared with ${w.classroom_name}` : "Shared with the course") : "Only you"}
                </span>
              </Link>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}
