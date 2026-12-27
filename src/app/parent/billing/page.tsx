import { PlanPage } from "@/components/plans/page";
import { PLAN_TEXT } from "@/content/plans";
import { requireUser } from "@/lib/auth";

export const metadata = { title: PLAN_TEXT.title };

export default async function ParentBilling({ searchParams }: PageProps<"/parent/billing">) {
  return <PlanPage user={await requireUser("parent")} query={await searchParams} />;
}
