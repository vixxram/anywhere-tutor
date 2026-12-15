import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth-forms";
import { AuthShell } from "@/components/auth-shell";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export default async function SignupPage() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <AuthShell title="Create your account" subtitle="Have your course code from your tutor ready.">
      <SignupForm />
    </AuthShell>
  );
}
