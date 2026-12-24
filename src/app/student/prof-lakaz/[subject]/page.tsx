import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { StepsPlayer } from "@/components/steps/player";
import { levelName, isStepsSubject } from "@/content/steps/levels";
import { STEPS_NAMES } from "@/content/steps/look";
import { requireUser } from "@/lib/auth";
import { openSheet } from "@/lib/steps";

export async function generateMetadata({ params }: PageProps<"/student/prof-lakaz/[subject]">) {
  const { subject } = await params;
  return { title: isStepsSubject(subject) ? STEPS_NAMES[subject] : "Prof Lakaz" };
}

/** One worksheet at a time: the child's present step in this subject, or their level check. */
export default async function StepsSheetPage({ params }: PageProps<"/student/prof-lakaz/[subject]">) {
  const user = await requireUser("student");
  const { subject } = await params;
  if (!isStepsSubject(subject)) notFound();
  await connection();
  const open = openSheet(user.id, subject);
  if (!open) redirect("/student/prof-lakaz");
  return <div className="mx-auto max-w-3xl"><StepsPlayer open={open} levelName={levelName(open.sheet.subject, open.sheet.level)} /></div>;
}
