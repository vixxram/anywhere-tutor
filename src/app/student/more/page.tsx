import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { requireUser } from "@/lib/auth";
import { STUDENT_MORE } from "@/content/navigation";
import { MORE_TEXT } from "@/content/today";

export const metadata = { title: "More" };

export default async function More() {
  await requireUser("student");
  return (
    <div className="space-y-6">
      <PageTitle title={MORE_TEXT.title} />
      <div className="grid gap-3 sm:grid-cols-2">
        {STUDENT_MORE.map((t) => (
          <Link key={t.href} href={t.href} className="group">
            <Card className="flex h-full items-start gap-3 group-hover:border-brand-200">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><Icon name={t.icon} className="h-5 w-5" /></span>
              <span>
                <span className="block font-semibold">{t.label}</span>
                <span className="block text-sm text-ink-500">{t.blurb}</span>
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
