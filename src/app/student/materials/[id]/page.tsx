import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { getMaterial } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { studentCanOpenMaterial } from "@/lib/scope";

// The online viewer. View-only files are shown here without a download button.

export default async function MaterialViewer({ params }: PageProps<"/student/materials/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("student");
  if (!Number.isInteger(id) || !studentCanOpenMaterial(user.id, id)) notFound();
  const m = await getMaterial(id);
  if (!m) notFound();
  const src = `/api/materials/${m.id}`;
  return (
    <div className="space-y-4">
      <PageTitle eyebrow={m.course_title} title={m.title} back={{ href: "/student/materials", label: "Materials" }} />
      {m.description && <p className="text-sm text-slate-600">{m.description}</p>}
      <Card className="p-2">
        {m.mime === "application/pdf" ? (
          <iframe src={`${src}#toolbar=0&navpanes=0`} title={m.title} className="h-[80vh] w-full rounded" />
        ) : m.mime.startsWith("image/") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={m.title} className="mx-auto max-h-[80vh]" draggable={false} />
        ) : m.mime.startsWith("audio/") ? (
          <audio src={src} controls controlsList="nodownload" className="w-full" />
        ) : m.mime.startsWith("video/") ? (
          <video src={src} controls controlsList="nodownload" className="max-h-[80vh] w-full" />
        ) : (
          <p className="p-4 text-sm text-slate-600">This file can&apos;t be shown in the browser.</p>
        )}
      </Card>
      {m.access === "download" ? (
        <a href={`${src}?download=1`} className="inline-block rounded-lg bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800">Download</a>
      ) : (
        <p className="text-xs text-slate-500">View only: your tutor has shared this to read online. Please don&apos;t copy or share it.</p>
      )}
    </div>
  );
}
