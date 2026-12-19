import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { saveExamDate } from "@/app/actions";
import { adoptReadySyllabus, setSyllabusHomework, createMockFromImport, createTopic, uploadNotes, uploadPastPaper, uploadSyllabus } from "@/app/actions";
import { SyllabusCard } from "@/components/syllabus-picker";
import { listClassrooms, listCourses, listImports, listTopics } from "@/lib/data";
import { aiConfigured } from "@/lib/ai";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { CoursePicker, pickCourse } from "@/components/course-picker";
import { courseType } from "@/content/course-types";

export default async function TutorTopics({ searchParams }: PageProps<"/tutor/topics">) {
  const user = await requireUser("tutor");
  const courses = await listCourses(courseIdsFor(user));
  const course = pickCourse(courses, (await searchParams).course);
  if (!course) return <PageTitle eyebrow="Tutor" title="No course yet: ask the owner to create one" />;
  const ct = courseType(course.course_type);
  const [topics, imports, rooms] = await Promise.all([listTopics({ forTutor: true, courseIds: [course.id] }), listImports([course.id]), listClassrooms([course.id])]);
  const processing = imports.some((i) => i.status === "processing");
  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${course.title}`} title="Course content" />
      <CoursePicker courses={courses} current={course} path="/tutor/topics" />
      <form action={saveExamDate} className="-mt-2 flex flex-wrap items-end gap-3 text-sm">
        <input type="hidden" name="course_id" value={course.id} />
        <label className="font-medium">Exam date
          <input name="exam_on" type="date" defaultValue={course.exam_on ?? ""} className="ml-2 rounded-lg border border-slate-300 p-1.5 font-normal" />
        </label>
        <SubmitButton pending="..." variant="secondary">Save</SubmitButton>
        <span className="text-slate-500">{ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)}&apos; study plans count down to this date (each can change their own).</span>
      </form>

      <SyllabusCard
        courseId={course.id}
        grade={course.grade}
        subject={course.subject}
        action={adoptReadySyllabus}
        setHomework={setSyllabusHomework}
        classrooms={rooms.filter((r) => r.status === "active").map((r) => ({ id: r.id, name: r.name }))}
      />

      {!aiConfigured() && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">Building content from uploads is not switched on yet. Ask the site owner to finish setting it up.</p>}
      <div className="grid gap-4 lg:grid-cols-3">
        <UploadCard
          title="Add notes"
          action={uploadNotes}
          courseId={course.id}
          button="Upload notes"
          text={`A PDF, or photos of your handwritten or printed pages taken with your phone, in page order. They are typed up into a draft ${ct.terms.topic} with sections, ${ct.sourcesLabel.toLowerCase()} and practice questions.`}
        />
        <UploadCard
          title="Start from the syllabus"
          action={uploadSyllabus}
          courseId={course.id}
          button="Upload syllabus"
          text={`A PDF or photos of the syllabus. You get one draft ${ct.terms.topic} per unit, with the learning outcomes as section headings, ready for your notes.`}
        />
        <UploadCard
          title="Add a past exam paper"
          action={uploadPastPaper}
          courseId={course.id}
          button="Upload past paper"
          text={`A PDF or photos. Each question is copied word for word, filed under the ${ct.terms.topic} it tests, with a draft a model answer outline. You can turn the paper into a timed mock.`}
        />
      </div>
      <p className="-mt-4 text-xs text-slate-500">Everything built from uploads stays a draft until you check it and publish. Up to 30 files and 25 MB at a time; photos are straightened and resized automatically.</p>

      {imports.length > 0 && (
        <Card>
          <h2 className="font-semibold">Uploads</h2>
          <ul className="mt-2 divide-y divide-slate-100 text-sm">
            {imports.map((i) => (
              <li key={i.id} className="flex flex-wrap items-center gap-3 py-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{i.kind === "past_paper" ? "Past paper" : i.kind === "syllabus" ? "Syllabus" : "Notes"}</span>
                <span className="flex-1">
                  {i.filename}
                  {i.summary && <span className="block text-xs text-slate-500">{i.summary}</span>}
                </span>
                {i.status === "processing" && <span className="text-slate-500">Processing (a few minutes)...</span>}
                {i.status === "failed" && <span className="text-red-700">Failed: {i.error}</span>}
                {i.status === "ready" && i.kind === "notes" && i.topic_id && (
                  <Link href={`/tutor/topics/${i.topic_id}`} className="text-indigo-700 underline">Review draft</Link>
                )}
                {i.status === "ready" && i.kind === "syllabus" && <span className="text-slate-600">Drafts added below</span>}
                {i.status === "ready" && i.kind === "past_paper" && (
                  <>
                    {i.topic_id && <Link href={`/tutor/topics/${i.topic_id}`} className="text-indigo-700 underline">Sort questions</Link>}
                    <form action={createMockFromImport}>
                      <input type="hidden" name="import_id" value={i.id} />
                      <button className="text-indigo-700 underline">Make a mock from it</button>
                    </form>
                  </>
                )}
              </li>
            ))}
          </ul>
          {processing && <p className="mt-2 text-xs text-slate-500">Refresh this page to check progress.</p>}
        </Card>
      )}

      <div className="space-y-3">
        <h2 className="text-lg font-semibold capitalize">{ct.terms.topics}</h2>
        {topics.map((t) => (
          <Link key={t.id} href={`/tutor/topics/${t.id}`} className="block">
            <Card className="flex items-center gap-4 hover:border-indigo-300">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.course}</p>
                <p className="font-medium">{t.title}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${t.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>
                {t.status === "published" ? "Published" : "Draft"}
              </span>
            </Card>
          </Link>
        ))}
        <details className="rounded-xl border border-dashed border-slate-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Write a new {ct.terms.topic} by hand</summary>
          <form action={createTopic} className="grid gap-3 border-t border-slate-100 px-5 py-4 sm:grid-cols-2">
            <input type="hidden" name="course_id" value={course.id} />
            <label className="block text-sm font-medium">Title<input name="title" required className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal" /></label>
            <label className="block text-sm font-medium">Subject or paper<input name="subject" required className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal" /></label>
            <label className="block text-sm font-medium sm:col-span-2">Summary<textarea name="summary" rows={2} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal" /></label>
            <div><SubmitButton pending="Creating..." variant="secondary">Create</SubmitButton></div>
          </form>
        </details>
      </div>
    </div>
  );
}

function UploadCard({ title, text, action, courseId, button }: { title: string; text: string; action: (fd: FormData) => Promise<void>; courseId: number; button: string }) {
  return (
    <Card className="flex flex-col">
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 flex-1 text-sm text-slate-600">{text}</p>
      <form action={action} className="mt-4 space-y-3">
        <input type="hidden" name="course_id" value={courseId} />
        <input type="file" name="files" multiple required accept="application/pdf,image/jpeg,image/png,image/webp,image/*" className="block w-full text-sm" />
        <SubmitButton pending="Uploading...">{button}</SubmitButton>
      </form>
    </Card>
  );
}
