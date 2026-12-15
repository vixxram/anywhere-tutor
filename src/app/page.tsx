import Link from "next/link";
import { Card } from "@/components/ui";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { aiConfigured } from "@/lib/ai";

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Bar exam preparation, with your tutor in the loop</h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Study the tutor&apos;s notes, practise on exam-style scenarios, and get feedback that AI drafts and your tutor
          checks and approves before you see it.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/signup">
          <Card className="h-full hover:border-indigo-300">
            <h2 className="text-lg font-semibold">New student</h2>
            <p className="mt-1 text-sm text-stone-600">Create your account with the course code from your tutor.</p>
          </Card>
        </Link>
        <Link href="/login">
          <Card className="h-full hover:border-indigo-300">
            <h2 className="text-lg font-semibold">Sign in</h2>
            <p className="mt-1 text-sm text-stone-600">Students and tutors.</p>
          </Card>
        </Link>
      </div>
      <AiStatus />
    </div>
  );
}

function AiStatus() {
  if (aiConfigured()) return null;
  return (
    <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
      Demo mode: no Anthropic API key is set, so AI marking and feedback show placeholders. Add{" "}
      <code>ANTHROPIC_API_KEY</code> to <code>.env.local</code> and restart to use Claude.
    </p>
  );
}
