import { redirect } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { LoginForm } from "@/components/auth-forms";
import { currentUser } from "@/lib/auth";

export default async function LoginPage() {
  const user = await currentUser();
  if (user) redirect(user.role === "tutor" ? "/tutor" : "/student");
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title="Sign in" />
      <Card><LoginForm /></Card>
    </div>
  );
}
