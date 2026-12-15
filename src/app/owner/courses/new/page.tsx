import { Card, PageTitle } from "@/components/ui";
import { CourseForm } from "@/components/course-form";
import { listTutors } from "@/lib/data";

export default async function NewCourse() {
  const tutors = await listTutors();
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Owner" title="New course" back={{ href: "/owner", label: "Business overview" }} />
      <Card><CourseForm tutors={tutors} /></Card>
      <p className="text-sm text-slate-600">The tutor sets the fee plan, adds content and builds mock exams from the tutor view.</p>
    </div>
  );
}
