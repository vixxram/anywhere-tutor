import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { WorksheetPaper } from "@/components/maker/worksheet";
import { requireUser } from "@/lib/auth";
import { learnerWorksheet } from "@/lib/maker";

export const metadata = { title: "Worksheet" };

export default async function StudentWorksheet({ params, searchParams }: PageProps<"/student/worksheets/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("student");
  const w = Number.isInteger(id) && id > 0 ? await learnerWorksheet(user.id, id) : null;
  if (!w) notFound();
  const answers = Boolean(w.show_answers) && (await searchParams).view === "answers";
  // The answers never leave the server unless the tutor chose to show them.
  const body = answers ? w.body : { ...w.body, sections: w.body.sections.map((s) => ({ ...s, items: s.items.map((i) => ({ ...i, answer: "" })) })) };
  return (
    <div className="space-y-6">
      <div className="print:hidden">
        <PageTitle eyebrow={w.course_title} title={w.title} back={{ href: "/student/worksheets", label: "Worksheets" }} actions={<PrintButton />} />
        <p className="-mt-4 text-sm text-ink-600">
          Print it, or write your answers on paper. Then <Link href="/student/scans/new" className="font-semibold text-brand-700 underline">scan your work</Link> to send it to your tutor.
          {w.show_answers ? <> <Link href={`/student/worksheets/${id}${answers ? "" : "?view=answers"}`} className="font-semibold text-brand-700 underline">{answers ? "Hide the answers" : "Check your answers"}</Link></> : null}
        </p>
      </div>
      <WorksheetPaper title={w.title} subtitle={w.course_title} body={body} answers={answers} />
    </div>
  );
}
