import { PageTitle } from "@/components/ui";
import { StepsTabs, SyllabusView } from "@/components/steps/parent";
import { isLevel, isStepsSubject } from "@/content/steps/levels";
import { SYLLABUS_STEPS as T } from "@/content/steps/parent-text";
import { pathOf } from "@/content/steps/engine";
import { stepsTracks } from "@/lib/steps";
import { pickChild } from "../child";

export const metadata = { title: T.title };

export default async function StepsSyllabus({ searchParams }: PageProps<"/parent/prof-lakaz/syllabus">) {
  const p = await searchParams;
  const { kids, child } = await pickChild(p.child);
  const subject = isStepsSubject(p.subject) ? p.subject : "maths";
  const track = child ? stepsTracks(child.id).find((t) => t.subject === subject) : undefined;
  const level = p.level !== undefined && isLevel(Number(p.level), subject) ? Number(p.level) : (track?.level ?? (subject === "abacus" ? 0 : 2));
  const c = child ? `&child=${child.id}` : "";
  return (
    <div>
      <PageTitle title={T.title} />
      <StepsTabs kids={kids} child={child?.id ?? null} at="syllabus" />
      <p className="mb-5 max-w-3xl text-ink-600">{T.intro}</p>
      <SyllabusView
        level={level} subject={subject} base={(l, s) => `/parent/prof-lakaz/syllabus?subject=${s}&level=${l}${c}`}
        here={track?.status === "active" && track.level === level ? pathOf(subject)[track.step].units[0] : undefined}
        sample={(step) => `/parent/prof-lakaz/print?subject=${subject}&level=${level}&step=${step}${c}`}
      />
    </div>
  );
}
