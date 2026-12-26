import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth-forms";
import { isPaper } from "@/content/acca/info";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { AuthShell } from "@/components/auth-shell";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  const s = await searchParams;
  const homeSchool = s.as === "home";
  if (s.as === "acca") {
    return (
      <AuthShell title={ACCA_SIGNUP.title} subtitle={ACCA_SIGNUP.subtitle}>
        <SignupForm acca paper={isPaper(s.paper) ? s.paper : undefined} />
      </AuthShell>
    );
  }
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
