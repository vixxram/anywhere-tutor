import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Card, Markdown, PageTitle } from "@/components/ui";
import { AskCard } from "@/components/ask";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { isHomeSchooled, kidOverview } from "@/lib/data";
import { ASK_TEXT, KID_TEXT } from "@/content/homeschool";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "Ask" };

export default async function AskPage() {
  const user = await requireUser("student");
  if (!(await isHomeSchooled(user.id))) redirect("/student");
  await connection();
  const past = getDb()
    .prepare("SELECT id, question, answer, created_at FROM ask_log WHERE user_id = ? ORDER BY id DESC LIMIT 30")
    .all(user.id) as { id: number; question: string; answer: string; created_at: string }[];
  // Tappable ideas: the next lesson in each subject, so a child never faces an empty box.
  const { subjects } = await kidOverview(user.id);
  const ideas = [
    ...subjects.map((s) => s.lessons.find((l) => !l.done)?.title).filter((t): t is string => Boolean(t)).slice(0, 3).map(KID_TEXT.ideaFor),
    ...KID_TEXT.ideaExtra.slice(0, 1),
  ];
  return (
    <div className="space-y-6">
      <PageTitle title={ASK_TEXT.title} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div><AskCard ideas={ideas} /></div>
        <section className="space-y-3">
          <h2 className="font-semibold">{ASK_TEXT.history}</h2>
          {past.length === 0 && <p className="text-sm text-ink-500">Nothing yet.</p>}
          {past.map((a) => (
            <Card key={a.id}>
              <p className="text-xs text-ink-400">{formatWhen(`${a.created_at.replace(" ", "T")}Z`)}</p>
              <p className="mt-1 text-sm font-semibold">{a.question}</p>
              <div className="mt-2 text-sm text-ink-700"><Markdown>{a.answer}</Markdown></div>
            </Card>
          ))}
        </section>
      </div>
    </div>
  );
}
