import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { isHomeSchooled, kidOverview } from "@/lib/data";
import { SubjectTiles } from "@/components/kid-tiles";
import { KID_TEXT } from "@/content/homeschool";

export const metadata = { title: "My subjects" };

export default async function KidSubjects() {
  const user = await requireUser("student");
  if (!(await isHomeSchooled(user.id))) redirect("/student/learn");
  const o = await kidOverview(user.id);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">{KID_TEXT.mySubjects} 📚</h1>
      <SubjectTiles subjects={o.subjects} />
    </div>
  );
}
