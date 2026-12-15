import { Card, PageTitle } from "@/components/ui";
import { MaterialList } from "@/components/materials";
import { listMaterialsForStudent } from "@/lib/data";
import { requireUser } from "@/lib/auth";

export default async function StudentMaterials() {
  const user = await requireUser("student");
  const materials = await listMaterialsForStudent(user.id);
  const courses = [...new Map(materials.map((m) => [m.course_id, m.course_title])).entries()];
  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Your courses" title="Materials" />
      {materials.length === 0 && <Card><p className="text-sm text-slate-600">Your tutor hasn&apos;t shared any files yet.</p></Card>}
      {courses.map(([id, title]) => (
        <section key={id} className="space-y-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <Card className="py-1"><MaterialList materials={materials.filter((m) => m.course_id === id)} /></Card>
        </section>
      ))}
    </div>
  );
}
