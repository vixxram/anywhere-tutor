import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { uploadNotesPdf } from "@/app/actions";
import { listImports, listTopics } from "@/lib/data";
import { aiConfigured } from "@/lib/ai";

export default async function TutorTopics() {
  const [topics, imports] = await Promise.all([listTopics({ forTutor: true }), listImports()]);
  const processing = imports.some((i) => i.status === "processing");
  return (
    <div className="space-y-8">
      <PageTitle eyebrow="Tutor" title="Course content" />

      <Card>
        <h2 className="font-semibold">Add notes from a PDF</h2>
        <p className="mt-1 text-sm text-stone-600">
          Upload one topic&apos;s notes (scanned PDFs work). AI splits them into sections, lists every case and statute, and drafts practice
          questions. Everything stays as a draft until you check it and publish.
        </p>
        {!aiConfigured() && <p className="mt-2 text-sm text-amber-800">Demo mode: imports need an Anthropic API key.</p>}
        <form action={uploadNotesPdf} className="mt-4 flex flex-wrap items-center gap-3">
          <input type="file" name="pdf" accept="application/pdf" required className="text-sm" />
          <SubmitButton pending="Uploading...">Upload PDF</SubmitButton>
        </form>
        {imports.length > 0 && (
          <ul className="mt-4 divide-y divide-stone-100 border-t border-stone-100 text-sm">
            {imports.map((i) => (
              <li key={i.id} className="flex items-center gap-3 py-2">
                <span className="flex-1">{i.filename}</span>
                {i.status === "processing" && <span className="text-stone-500">Processing (a few minutes)...</span>}
                {i.status === "failed" && <span className="text-red-700">Failed: {i.error}</span>}
                {i.status === "ready" && i.topic_id && (
                  <Link href={`/tutor/topics/${i.topic_id}`} className="text-indigo-700 underline">Review draft</Link>
                )}
              </li>
            ))}
          </ul>
        )}
        {processing && <p className="mt-2 text-xs text-stone-500">Refresh this page to check progress.</p>}
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Topics</h2>
        {topics.map((t) => (
          <Link key={t.id} href={`/tutor/topics/${t.id}`} className="block">
            <Card className="flex items-center gap-4 hover:border-indigo-300">
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">{t.course}</p>
                <p className="font-medium">{t.title}</p>
              </div>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${t.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-stone-100 text-stone-700"}`}>
                {t.status === "published" ? "Published" : "Draft"}
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
