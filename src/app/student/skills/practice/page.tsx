import { redirect } from "next/navigation";
import { Practice } from "@/components/acca/quiz";
import { Card, PageTitle } from "@/components/ui";
import { unitOf } from "@/content/acca";
import { ACCA } from "@/content/acca/text";
import { isSkill, skillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";
import { practiceSet } from "@/lib/acca";
import { requireUser } from "@/lib/auth";
import { startCourse } from "@/lib/skills";

export const metadata = { title: T.quick };

const MODES = ["mix", "due", "unit", "weak"] as const;
const TITLE = { mix: T.quick, due: T.due, unit: T.practise, weak: T.mistakes };

export default async function SkillsPractice({ searchParams }: PageProps<"/student/skills/practice">) {
  const user = await requireUser("student");
  const s = await searchParams;
  if (!isSkill(s.course)) redirect("/student/skills");
  const course = s.course;
  const mode = MODES.find((m) => m === s.mode) ?? "mix";
  const unit = typeof s.unit === "string" ? unitOf(course, s.unit) : undefined;
  startCourse(user.id, course);
  const first = await practiceSet(user.id, [course], mode, unit?.id);
  const back = `/student/skills/${course}`;
  return (
    <div>
      <PageTitle title={unit?.title ?? TITLE[mode]} back={{ href: back, label: skillInfo(course).name }} />
      {first.length ? (
        // A new visit starts a new set; without the key React would keep the old one.
        <Practice key={first.map((q) => q.key).join()} userId={user.id} first={first} paper={course} mode={mode} unit={unit?.id} back={back} backLabel={T.back} />
      ) : (
        <Card><p>{mode === "due" || mode === "weak" ? ACCA.dueNone : ACCA.notFound}</p></Card>
      )}
    </div>
  );
}
