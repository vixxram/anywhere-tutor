import { PaperPicker } from "@/components/acca/bits";
import { PageTitle } from "@/components/ui";
import { ACCA } from "@/content/acca/text";
import { myPapers } from "@/lib/acca";
import { requireUser } from "@/lib/auth";

export const metadata = { title: ACCA.change };

export default async function ChoosePapers() {
  const user = await requireUser("student");
  const chosen = (await myPapers(user.id)).map((p) => p.paper);
  return (
    <div>
      <PageTitle title={ACCA.chooseTitle} back={{ href: "/student/exams", label: ACCA.homeTitle }} />
      <PaperPicker chosen={chosen} />
    </div>
  );
}
