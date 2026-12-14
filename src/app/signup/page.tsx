import { redirect } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { SignupForm } from "@/components/auth-forms";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export default async function SignupPage() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title="Create your account" />
      <Card><SignupForm /></Card>
    </div>
  );
}
