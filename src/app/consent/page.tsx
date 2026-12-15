import { redirect } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { ConsentForm } from "@/components/auth-forms";
import { BRAND } from "@/content/brand";
import { currentUser, homeFor, missingConsents, type Role } from "@/lib/auth";

export default async function ConsentPage() {
  const user = await currentUser();
  if (!user) redirect("/login");
  const missing = missingConsents(user.id);
  if (missing.length === 0) redirect(homeFor(user.role as Role));
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title="We've updated our policies" />
      <Card>
        <p className="mb-4 text-sm text-slate-600">Please read and accept the updated documents to keep using {BRAND.name}.</p>
        <ConsentForm docs={missing} />
      </Card>
    </div>
  );
}
