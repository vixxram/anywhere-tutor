import type { Metadata } from "next";
import { SchoolBar, schoolStudent } from "@/components/school/bits";
import { LocalProgress } from "@/components/school/local";
import { ProgressView } from "@/components/school/progress";
import { PROGRESS as T } from "@/content/school/text";
import { schoolSummary } from "@/lib/school";

export const metadata: Metadata = { title: T.title, robots: { index: false } };

export default async function SchoolProgress() {
  const student = await schoolStudent();
  return (
    <div>
      <SchoolBar here="progress" />
      <h1 className="text-3xl font-bold tracking-tight">{T.title}</h1>
      <p className="mb-6 mt-1 text-ink-600">{student ? T.introAccount : T.intro}</p>
      {student ? <ProgressView s={await schoolSummary(student.id)} /> : <LocalProgress />}
    </div>
  );
}
