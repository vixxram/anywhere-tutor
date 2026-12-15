import Link from "next/link";
import type { MaterialRow } from "@/lib/data";

export function formatBytes(n: number): string {
  return n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;
}

export function materialKind(mime: string): string {
  if (mime === "application/pdf") return "PDF";
  if (mime.startsWith("image/")) return "Image";
  if (mime.startsWith("audio/")) return "Audio";
  if (mime.startsWith("video/")) return "Video";
  if (mime.includes("wordprocessing")) return "Word";
  if (mime.includes("presentation")) return "PowerPoint";
  if (mime.includes("spreadsheet")) return "Excel";
  return "File";
}

/** A student's list of materials: view-only ones open in the viewer, the rest can be downloaded. */
export function MaterialList({ materials }: { materials: MaterialRow[] }) {
  return (
    <ul className="divide-y divide-slate-100">
      {materials.map((m) => (
        <li key={m.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
          <div className="min-w-0 flex-1">
            <p className="font-medium">{m.title}</p>
            <p className="text-xs text-slate-500">
              {materialKind(m.mime)} · {formatBytes(m.size_bytes)}
              {m.topic_title ? ` · ${m.topic_title}` : ""}
              {m.classroom_name ? ` · ${m.classroom_name}` : ""}
            </p>
            {m.description && <p className="mt-1 text-slate-600">{m.description}</p>}
          </div>
          {m.access === "view" ? (
            <Link href={`/student/materials/${m.id}`} className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-medium hover:border-indigo-300">View online</Link>
          ) : (
            <>
              {(m.mime === "application/pdf" || m.mime.startsWith("image/") || m.mime.startsWith("audio/") || m.mime.startsWith("video/")) && (
                <Link href={`/student/materials/${m.id}`} className="text-indigo-700 underline">View</Link>
              )}
              <a href={`/api/materials/${m.id}?download=1`} className="rounded-lg bg-indigo-700 px-3 py-1.5 font-medium text-white hover:bg-indigo-800">Download</a>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
