import { PageTitle } from "@/components/ui";
import { Board } from "@/components/board";
import { listBoard, listCourses, studentClassrooms } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

export const metadata = { title: "Noticeboard" };

export default async function StudentBoard({ searchParams }: PageProps<"/student/board">) {
  const user = await requireUser("student");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle title="Noticeboard" />;
  const ct = courseType(course.course_type);
  const [posts, rooms] = await Promise.all([listBoard(course.id, { studentId: user.id }), studentClassrooms(user.id)]);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={course.title} title="Noticeboard" />
      <CoursePicker courses={courses} current={course} path="/student/board" />
      <p className="-mt-4 text-sm text-slate-600">Notices from your {ct.terms.tutor}, and questions from your class. Ask anything about the course; your {ct.terms.tutor} answers here so everyone benefits.</p>
      <Board user={user} courseId={course.id} posts={posts} classrooms={rooms.filter((r) => r.course_id === course.id)} tutorWord={ct.terms.tutor} />
    </div>
  );
}
