import { isSkill } from "@/content/skills/info";
import { SKILLS_TEXT } from "@/content/skills/text";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignupForm } from "@/components/auth-forms";
import { isPaper } from "@/content/acca/info";
import { ACCA_SIGNUP } from "@/content/acca/text";
import { AuthShell } from "@/components/auth-shell";
import { SignupPaused } from "@/components/offer";
import { FAMILY_SIGNUP } from "@/content/offer";
import { currentUser, homeFor, type Role } from "@/lib/auth";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignupPage({ searchParams }: PageProps<"/signup">) {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  const s = await searchParams;
  const homeSchool = s.as === "home";
  if (homeSchool && !FAMILY_SIGNUP.open) return <SignupPaused {...FAMILY_SIGNUP} />;
  if (s.as === "acca" || s.as === "exams") {
    if (!ACCA_SIGNUP.open) return <SignupPaused {...ACCA_SIGNUP.paused} />;
    return (
      <AuthShell title={ACCA_SIGNUP.title} subtitle={ACCA_SIGNUP.subtitle}>
        <SignupForm acca paper={isPaper(s.paper) ? s.paper : undefined} />
      </AuthShell>
    );
  }
  if (s.as === "skills") {
    if (!ACCA_SIGNUP.open) return <SignupPaused {...ACCA_SIGNUP.paused} />;
    return (
      <AuthShell title={SKILLS_TEXT.signupTitle} subtitle={SKILLS_TEXT.signupText}>
        <SignupForm acca paper={isSkill(s.paper) ? s.paper : "skills"} />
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
