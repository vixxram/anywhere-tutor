import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { ScanList } from "@/components/scans";
import { listScansForStudent } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { SCANNER_TEXT } from "@/content/scanner";

export default async function StudentScans() {
  const user = await requireUser("student");
  const scans = await listScansForStudent(user.id, courseIdsFor(user));
  const mine = scans.filter((s) => s.created_by === user.id);
  const fromTutor = scans.filter((s) => s.created_by !== user.id);
  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow="Your courses"
        title={SCANNER_TEXT.title}
        actions={<Link href="/student/scans/new" className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">New scan</Link>}
      />
      <Card>
        <p className="text-sm text-ink-600">
          Scan handwritten answers, exercises and notes with your phone. Share them with your tutor, and ask for feedback when you want it.
        </p>
      </Card>
      {fromTutor.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">From your tutor</h2>
          <Card className="p-0"><ScanList scans={fromTutor} hrefBase="/student/scans" learnerView /></Card>
        </section>
      )}
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">My scans</h2>
        {mine.length === 0 ? (
          <p className="text-sm text-ink-500">Nothing scanned yet.</p>
        ) : (
          <Card className="p-0"><ScanList scans={mine} hrefBase="/student/scans" learnerView /></Card>
        )}
      </section>
    </div>
  );
}
