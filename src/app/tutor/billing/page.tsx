import { notFound } from "next/navigation";
import { PlanPage } from "@/components/plans/page";
import { PLAN_TEXT } from "@/content/plans";
import { requireUser } from "@/lib/auth";
import { tutorPlansOn } from "@/lib/plans";

export const metadata = { title: PLAN_TEXT.nav };

export default async function TutorBilling({ searchParams }: PageProps<"/tutor/billing">) {
  const user = await requireUser("tutor");
  if (user.role !== "tutor" || !tutorPlansOn()) notFound();
  return <PlanPage user={user} query={await searchParams} />;
}
