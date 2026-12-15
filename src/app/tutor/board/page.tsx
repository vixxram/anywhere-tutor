import { PageTitle } from "@/components/ui";
import { Board } from "@/components/board";
import { listBoard, listClassrooms, listCourses } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Noticeboard" };

export default async function TutorBoard({ searchParams }: PageProps<"/tutor/board">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [posts, rooms] = await Promise.all([listBoard(course.id), listClassrooms([course.id])]);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Noticeboard" />
      <CoursePicker courses={courses} current={course} path="/tutor/board" />
      <p className="-mt-4 max-w-3xl text-sm text-slate-600">
        {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} ask questions here and everyone in the course (or classroom) can read the answers. You get a reminder for each new question. Post notices for announcements.
      </p>
      <Board user={user} courseId={course.id} posts={posts} classrooms={rooms.filter((r) => r.status === "active")} tutorWord={ct.terms.tutor} />
    </div>
  );
}
