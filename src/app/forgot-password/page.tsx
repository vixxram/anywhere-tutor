import { Card, PageTitle } from "@/components/ui";
import { ForgotPasswordForm } from "@/components/auth-forms";

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title="Forgot your password?" back={{ href: "/login", label: "Sign in" }} />
      <Card><ForgotPasswordForm /></Card>
    </div>
  );
}
