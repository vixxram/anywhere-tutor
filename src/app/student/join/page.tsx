import { JoinCourseForm } from "@/components/join-course";
import { Card, PageTitle } from "@/components/ui";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Join a course" };

export default async function JoinPage() {
  await requireUser("student");
  return (
    <div className="max-w-xl">
      <PageTitle title="Join a course" back={{ href: "/student/more", label: "More" }} />
      <Card><p className="mb-3">Enter the code your tutor gave you.</p><JoinCourseForm /></Card>
    </div>
  );
}
