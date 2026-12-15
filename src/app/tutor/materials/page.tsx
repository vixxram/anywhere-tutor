import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { updateMaterial, uploadMaterial } from "@/app/actions";
import { listClassrooms, listCourses, listMaterialsForTutor, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";
import { formatBytes, materialKind } from "@/components/materials";

const field = "mt-1 w-full rounded-lg border border-stone-300 p-2 text-sm font-normal";

export default async function TutorMaterials({ searchParams }: PageProps<"/tutor/materials">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [materials, rooms, topics] = await Promise.all([
    listMaterialsForTutor([course.id]),
    listClassrooms([course.id]),
    listTopics({ forTutor: true, courseIds: [course.id] }),
  ]);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Materials" />
      <CoursePicker courses={courses} current={course} path="/tutor/materials" />

      <Card>
        <h2 className="font-semibold">Share a file</h2>
        <p className="mt-1 text-sm text-stone-600">
          Handouts, slides, worksheets, past papers, audio. Choose <strong>view only</strong> to let {ct.terms.learners} read it online without a download button,
          or <strong>downloadable</strong> to let them keep a copy. Word, PowerPoint and Excel files can only be downloadable.
        </p>
        <form action={uploadMaterial} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="course_id" value={course.id} />
          <label className="block text-sm font-medium sm:col-span-2">File (up to 25 MB)<input type="file" name="file" required className="mt-1 block w-full text-sm" /></label>
          <label className="block text-sm font-medium">Title<input name="title" placeholder="Leave empty to use the file name" className={field} /></label>
          <label className="block text-sm font-medium">Access
            <select name="access" defaultValue="view" className={field}>
              <option value="view">View only, online</option>
              <option value="download">Downloadable</option>
            </select>
          </label>
          <label className="block text-sm font-medium">Who sees it
            <select name="classroom_id" defaultValue="" className={field}>
              <option value="">Whole course</option>
              {rooms.filter((r) => r.status === "active").map((r) => <option key={r.id} value={r.id}>Only {r.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium capitalize">{ct.terms.topic} (optional)
            <select name="topic_id" defaultValue="" className={field}>
              <option value="">None</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium sm:col-span-2">Note for {ct.terms.learners} (optional)<input name="description" className={field} /></label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="publish" defaultChecked /> Publish now</label>
          <div className="sm:col-span-2"><SubmitButton pending="Uploading...">Upload</SubmitButton></div>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Shared files ({materials.length})</h2>
        {materials.length === 0 ? (
          <p className="text-sm text-stone-500">Nothing shared yet.</p>
        ) : (
          <Card className="divide-y divide-stone-100 p-0">
            {materials.map((m) => (
              <div key={m.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <a href={`/api/materials/${m.id}`} target="_blank" rel="noreferrer" className="font-medium hover:underline">{m.title}</a>
                  <p className="text-xs text-stone-500">
                    {materialKind(m.mime)} · {formatBytes(m.size_bytes)} · {m.classroom_name ? `only ${m.classroom_name}` : "whole course"}
                    {m.topic_title ? ` · ${m.topic_title}` : ""}
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${m.access === "view" ? "bg-sky-100 text-sky-800" : "bg-violet-100 text-violet-800"}`}>
                  {m.access === "view" ? "View only" : "Downloadable"}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${m.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-stone-100 text-stone-700"}`}>
                  {m.status === "published" ? "Published" : "Draft"}
                </span>
                <form action={updateMaterial} className="flex gap-2">
                  <input type="hidden" name="material_id" value={m.id} />
                  <button name="action" value={m.status === "published" ? "unpublish" : "publish"} className="text-indigo-700 underline">{m.status === "published" ? "Unpublish" : "Publish"}</button>
                  <button name="action" value={m.access === "view" ? "download" : "view"} className="text-indigo-700 underline">{m.access === "view" ? "Allow download" : "Make view only"}</button>
                  <button name="action" value="delete" className="text-red-700 underline">Delete</button>
                </form>
              </div>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}
