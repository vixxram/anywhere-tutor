import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { learnerWorksheets } from "@/lib/maker";
import { bodyCount } from "@/content/maker";

export const metadata = { title: "Worksheets" };

export default async function StudentWorksheets() {
  const user = await requireUser("student");
  const sheets = await learnerWorksheets(user.id);
  return (
    <div>
      <PageTitle eyebrow="Your courses" title="Worksheets" back={{ href: "/student/learn", label: "Learn" }} />
      {sheets.length === 0 ? (
        <Card><p className="text-sm text-ink-600">Your tutor hasn&apos;t shared a worksheet yet.</p></Card>
      ) : (
        <Card className="divide-y divide-ink-100 p-0">
          {sheets.map((w) => (
            <Link key={w.id} href={`/student/worksheets/${w.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
              <span className="min-w-0 flex-1"><span className="font-medium">{w.title}</span><span className="block text-xs text-ink-500">{w.course_title}{w.topic_title ? ` · ${w.topic_title}` : ""}</span></span>
              <span className="text-xs text-ink-500">{bodyCount("worksheet", w.body)} questions</span>
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
