import { PastPapers } from "@/components/acca/past";
import { PageTitle } from "@/components/ui";
import { ACCA, PAST } from "@/content/acca/text";
import { myPapers } from "@/lib/acca";
import { requireUser } from "@/lib/auth";

export const metadata = { title: PAST.title };

export default async function PastPage() {
  const user = await requireUser("student");
  const mine = (await myPapers(user.id)).map((p) => p.paper);
  return (
    <div>
      <PageTitle title={PAST.title} back={{ href: "/student/exams", label: ACCA.homeTitle }} />
      <PastPapers first={mine} />
    </div>
  );
}
