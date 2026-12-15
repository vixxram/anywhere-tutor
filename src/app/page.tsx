import Link from "next/link";
import { Card } from "@/components/ui";
import { redirect } from "next/navigation";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { aiConfigured } from "@/lib/ai";
import { AUDIENCES, BRAND, HOW_IT_WORKS } from "@/content/brand";
import { COURSE_TYPE_LIST } from "@/content/course-types";

export default async function Home() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  return (
    <div className="space-y-12">
      <section className="pt-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">{BRAND.tagline}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Learn with your tutor, anywhere, any time.</h1>
        <p className="mt-4 max-w-2xl text-lg text-stone-600">{BRAND.description}</p>
        <p className="mt-2 text-sm italic text-stone-500">{BRAND.meaning}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/signup" className="rounded-lg bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800">Join your course</Link>
          <Link href="/login" className="rounded-lg border border-stone-300 bg-white px-4 py-2 font-medium text-stone-800 hover:border-stone-400">Sign in</Link>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">One platform, many kinds of courses</h2>
        <p className="mt-1 text-stone-600">Each course runs with the wording, question styles and marking of its own kind of teaching.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {COURSE_TYPE_LIST.map((t) => (
            <Card key={t.id} className="h-full">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">{t.audience}</p>
              <h3 className="mt-1 text-lg font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm text-stone-600">{t.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">How a course works</h2>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-800">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-stone-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link href="/signup">
          <Card className="h-full hover:border-indigo-300">
            <h2 className="text-lg font-semibold">{AUDIENCES.students.title}</h2>
            <p className="mt-1 text-sm text-stone-600">{AUDIENCES.students.text}</p>
          </Card>
        </Link>
        <Link href="/signup">
          <Card className="h-full hover:border-indigo-300">
            <h2 className="text-lg font-semibold">{AUDIENCES.tutors.title}</h2>
            <p className="mt-1 text-sm text-stone-600">{AUDIENCES.tutors.text}</p>
          </Card>
        </Link>
      </section>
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
