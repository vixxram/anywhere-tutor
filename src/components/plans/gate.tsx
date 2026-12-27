import { redirect } from "next/navigation";
import { Icon } from "@/components/icons";
import { Card } from "@/components/ui";
import { PLAN_TEXT } from "@/content/plans";
import { requireUser } from "@/lib/auth";
import { familyLocked } from "@/lib/plans";

/** Around Prof Lakaz and the home school: closed only when the owner switched that on and the plan ended. */
export async function PlanGate({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  if (!familyLocked(user)) return children;
  if (user.role === "parent") redirect("/parent/billing");
  return (
    <Card className="mx-auto max-w-lg py-12 text-center">
      <Icon name="star" className="mx-auto h-10 w-10 text-sun-600" />
      <h1 className="mt-4 text-2xl font-bold">{PLAN_TEXT.lockedChild.title}</h1>
      <p className="mt-2 text-ink-600">{PLAN_TEXT.lockedChild.text}</p>
    </Card>
  );
}
