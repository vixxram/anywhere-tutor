import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth-forms";
import { AuthShell } from "@/components/auth-shell";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  const homeSchool = (await searchParams).as === "home";
  return homeSchool ? (
    <AuthShell title="Start your home school" subtitle="Create your parent account. You add your children and choose their subjects next.">
      <SignupForm homeSchool />
    </AuthShell>
  ) : (
    <AuthShell title="Create your account" subtitle="Have your course code from your tutor ready.">
      <SignupForm />
    </AuthShell>
  );
}
