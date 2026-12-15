import { Card, PageTitle } from "@/components/ui";
import { ResetPasswordForm } from "@/components/auth-forms";

export default async function ResetPasswordPage({ params }: PageProps<"/reset-password/[token]">) {
  const { token } = await params;
  return (
    <div className="mx-auto max-w-md">
      <PageTitle title="Choose a new password" />
      <Card><ResetPasswordForm token={token} /></Card>
    </div>
  );
}
