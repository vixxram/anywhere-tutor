import Link from "next/link";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cardsDueCount, listCourses, listQuizzes, listTopics, studentHomework } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { STUDENT_LEARN } from "@/content/navigation";
import { LEARN_TEXT } from "@/content/today";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Learn" };

/** Every study tool one tap away, with a count where there is something waiting. */
export default async function Learn() {
  const user = await requireUser("student");
  const courseIds = courseIdsFor(user);
  const [courses, topics, homework, cardsDue, quizzes] = await Promise.all([
    listCourses(courseIds), listTopics({ forTutor: false, courseIds }), studentHomework(user.id), cardsDueCount(user.id),
    listQuizzes({ courseIds, forTutor: false, userId: user.id }),
  ]);
  const badge: Record<string, number> = {
    "/student/homework": homework.filter((h) => !h.done).length,
    "/student/cards": cardsDue,
    "/student/quizzes": quizzes.filter((q) => q.best_score == null).length,
  };
  return (
    <div className="space-y-8">
      <PageTitle title={LEARN_TEXT.title} />
      <p className="-mt-6 text-sm text-ink-500">{LEARN_TEXT.intro}</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STUDENT_LEARN.map((t) => (
          <Link key={t.href} href={t.href} className="group">
            <Card className="flex h-full items-start gap-3 group-hover:border-brand-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name={t.icon} className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{t.label}</span>
                <span className="block text-sm text-ink-500">{t.blurb}</span>
              </span>
              {badge[t.href] ? <span className="rounded-full bg-sun-500 px-2 py-0.5 text-xs font-bold text-white">{badge[t.href]}</span> : null}
            </Card>
          </Link>
        ))}
      </div>
      {courses.map((c) => {
        const ct = courseType(c.course_type);
        const list = topics.filter((t) => t.course_id === c.id);
        if (list.length === 0) return null;
        return (
          <section key={c.id}>
            <SectionTitle title={`${c.title} · ${ct.terms.topics}`} />
            <Card className="divide-y divide-ink-100 p-0">
              {list.map((t) => (
                <Link key={t.id} href={`/student/topics/${t.id}`} className="flex items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
                  <span className="flex-1 font-medium">{t.title}</span>
                  <span className="text-ink-300">›</span>
                </Link>
              ))}
            </Card>
          </section>
        );
      })}
    </div>
  );
}
