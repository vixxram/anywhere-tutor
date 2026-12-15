import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth-forms";
import { AuthShell } from "@/components/auth-shell";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export default async function LoginPage() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <AuthShell title="Welcome back" subtitle="Sign in to your courses.">
      <LoginForm />
    </AuthShell>
  );
}
