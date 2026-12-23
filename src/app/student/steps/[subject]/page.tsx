import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { StepsPlayer } from "@/components/steps/player";
import { LEVELS, isStepsSubject } from "@/content/steps/levels";
import { STEPS_NAMES } from "@/content/steps/look";
import { requireUser } from "@/lib/auth";
import { openSheet } from "@/lib/steps";

export async function generateMetadata({ params }: PageProps<"/student/steps/[subject]">) {
  const { subject } = await params;
  return { title: isStepsSubject(subject) ? STEPS_NAMES[subject] : "Daily Steps" };
}

/** One worksheet at a time: the child's present step in this subject, or their level check. */
export default async function StepsSheetPage({ params }: PageProps<"/student/steps/[subject]">) {
  const user = await requireUser("student");
  const { subject } = await params;
  if (!isStepsSubject(subject)) notFound();
  await connection();
  const open = openSheet(user.id, subject);
  if (!open) redirect("/student/steps");
  return <div className="mx-auto max-w-3xl"><StepsPlayer open={open} levelName={LEVELS[open.sheet.level].name} /></div>;
}
