import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { familySubmissions } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { HOME_SCHOOL_TEXT, SUBJECTS } from "@/content/homeschool";
import type { SubjectId } from "@/content/homeschool/types";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "Answers to check" };

const STATUS: Record<string, { text: string; cls: string }> = {
  submitted: { text: "New", cls: "bg-sun-100 text-sun-800" },
  ai_marked: { text: "Ready to check", cls: "bg-sun-100 text-sun-800" },
  feedback_drafted: { text: "Draft written", cls: "bg-brand-50 text-brand-800" },
  released: { text: "Sent", cls: "bg-ink-100 text-ink-600" },
};

export default async function ReviewList() {
  const user = await requireUser("parent");
  const subs = await familySubmissions(user.id);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow={HOME_SCHOOL_TEXT.title} title={HOME_SCHOOL_TEXT.reviewTitle} back={{ href: "/parent/school", label: HOME_SCHOOL_TEXT.title }} />
      <p className="-mt-2 max-w-3xl text-sm text-ink-600">{HOME_SCHOOL_TEXT.reviewIntro}</p>
      {subs.length === 0 ? (
        <p className="text-sm text-ink-500">{HOME_SCHOOL_TEXT.reviewEmpty}</p>
      ) : (
        <Card className="divide-y divide-ink-100 p-0">
          {subs.map((s) => {
            const st = STATUS[s.status] ?? STATUS.submitted;
            return (
              <Link key={s.id} href={`/parent/school/review/${s.id}`} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm hover:bg-ink-50">
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{s.child_name} · {s.topic_title}</p>
                  <p className="line-clamp-1 text-xs text-ink-500">{SUBJECTS[s.subject as SubjectId]?.name ?? ""} · {formatWhen(`${s.created_at.replace(" ", "T")}Z`)} · {s.prompt}</p>
                </div>
                {s.final_mark != null && <span className="font-semibold">{s.final_mark}/100</span>}
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${st.cls}`}>{st.text}</span>
              </Link>
            );
          })}
        </Card>
      )}
    </div>
  );
}
