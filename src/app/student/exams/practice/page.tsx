import { redirect } from "next/navigation";
import { Practice } from "@/components/acca/quiz";
import { Card, PageTitle } from "@/components/ui";
import { unitOf } from "@/content/acca";
import { isPaper, paperInfo } from "@/content/acca/info";
import { ACCA } from "@/content/acca/text";
import { PRACTICE_MODES, type PracticeMode } from "@/content/acca/types";
import { myPapers, practiceSet } from "@/lib/acca";
import { requireUser } from "@/lib/auth";

export const metadata = { title: ACCA.practise };

const TITLE: Record<PracticeMode, string> = { mix: ACCA.mix, due: ACCA.due, unit: ACCA.practiseUnit, weak: ACCA.weak, calc: ACCA.calc };

export default async function PracticePage({ searchParams }: PageProps<"/student/exams/practice">) {
  const user = await requireUser("student");
  const s = await searchParams;
  const paper = isPaper(s.paper) ? s.paper : null;
  const mode = PRACTICE_MODES.find((m) => m === s.mode) ?? "mix";
  const unit = paper && typeof s.unit === "string" ? unitOf(paper, s.unit) : undefined;
  const papers = paper ? [paper] : (await myPapers(user.id)).map((p) => p.paper);
  if (papers.length === 0) redirect("/student/exams");
  const first = await practiceSet(user.id, papers, mode, unit?.id);
  const back = paper ? `/student/exams/${paper}` : "/student/exams";
  return (
    <div>
      <PageTitle title={unit?.title ?? TITLE[mode]} back={{ href: back, label: paper ? paperInfo(paper).name : ACCA.homeTitle }} />
      {first.length ? (
        // A new visit starts a new set; without the key React would keep the old one.
        <Practice key={first.map((q) => q.key).join()} userId={user.id} first={first} paper={paper} mode={mode} unit={unit?.id} back={back} />
      ) : (
        <Card><p>{mode === "due" || mode === "weak" ? ACCA.dueNone : ACCA.notFound}</p></Card>
      )}
    </div>
  );
}
