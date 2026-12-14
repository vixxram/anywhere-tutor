import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { CourseForm } from "@/components/course-form";
import { getCourse, listTutors } from "@/lib/data";

export default async function EditCourse({ params }: PageProps<"/owner/courses/[id]">) {
  const { id } = await params;
  const [course, tutors] = await Promise.all([getCourse(Number(id)), listTutors()]);
  if (!course) notFound();
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Owner" title={course.title} back={{ href: "/owner", label: "Business overview" }} />
      <Card><CourseForm course={course} tutors={tutors} /></Card>
    </div>
  );
}
