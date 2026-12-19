import Link from "next/link";
import type { ScanRow } from "@/lib/data";
import { SCAN_FEEDBACK, SCAN_KINDS } from "@/content/scanner";
import { formatBytes } from "./materials";

export function ScanBadge({ status, learnerView = false }: { status: ScanRow["feedback_status"]; learnerView?: boolean }) {
  const s = SCAN_FEEDBACK[status];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>{learnerView ? s.learner : s.tutor}</span>;
}

/** A list of scans, each linking to its page. */
export function ScanList({ scans, hrefBase, learnerView = false, showLearner = false }: { scans: ScanRow[]; hrefBase: string; learnerView?: boolean; showLearner?: boolean }) {
  return (
    <ul className="divide-y divide-ink-100">
      {scans.map((s) => (
        <li key={s.id}>
          <Link href={`${hrefBase}/${s.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/scans/${s.id}?page=1`} alt="" loading="lazy" className="h-14 w-11 shrink-0 rounded border border-ink-100 bg-white object-cover" />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium text-ink-900">{s.title}</span>
              <span className="block text-xs text-ink-500">
                {showLearner ? `${s.student_name} · ` : ""}
                {SCAN_KINDS[s.kind].label} · {s.page_count} {s.page_count === 1 ? "page" : "pages"}
                {s.topic_title ? ` · ${s.topic_title}` : ""} · {s.created_at.slice(0, 10)}
                {learnerView && s.created_by !== s.student_id ? " · from your tutor" : ""}
                {learnerView && s.created_by === s.student_id && !s.shared ? " · only you" : ""}
              </span>
            </span>
            {(s.feedback_status !== "none" || !learnerView) && <ScanBadge status={s.feedback_status} learnerView={learnerView} />}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The pages of a scan, with links to open or save the PDF. */
export function ScanPages({ scan }: { scan: ScanRow }) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <a href={`/api/scans/${scan.id}`} target="_blank" rel="noreferrer" className="font-semibold text-brand-700 underline">Open PDF</a>
        <a href={`/api/scans/${scan.id}?download=1`} className="font-semibold text-brand-700 underline">Download PDF</a>
        <span className="text-ink-500">{scan.page_count} {scan.page_count === 1 ? "page" : "pages"} · {formatBytes(scan.pdf_bytes)}</span>
      </div>
      <ol className="space-y-4">
        {Array.from({ length: scan.page_count }, (_, i) => (
          <li key={i} className="rounded-lg border border-ink-100 bg-ink-50 p-2">
            <p className="mb-1 text-xs font-semibold text-ink-500">Page {i + 1}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/scans/${scan.id}?page=${i + 1}`} alt={`Page ${i + 1} of ${scan.title}`} loading="lazy" className="mx-auto w-full max-w-3xl rounded bg-white shadow-sm" />
          </li>
        ))}
      </ol>
    </section>
  );
}
