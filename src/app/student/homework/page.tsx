import { Card, PageTitle } from "@/components/ui";
import { HomeworkItem } from "@/components/homework";
import { studentHomework } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { CARRIED_TEXT } from "@/content/learning";
import { localToday } from "@/lib/time";

export const metadata = { title: "Homework" };

export default async function StudentHomework() {
  const user = await requireUser("student");
  const all = await studentHomework(user.id);
  const todo = all.filter((a) => !a.done);
  const done = all.filter((a) => a.done).reverse();
  const today = localToday();
  const carried = todo.some((a) => a.due_on < today);

  return (
    <div className="space-y-8">
      <PageTitle title="Homework" />
      <section className="space-y-3">
        <h2 className="text-base font-semibold">To do ({todo.length})</h2>
        {carried && <p className="text-sm text-ink-500">{CARRIED_TEXT.help}</p>}
        {todo.length === 0 ? (
          <p className="text-sm text-ink-500">Nothing to do. Well done!</p>
        ) : (
          <Card className="divide-y divide-ink-100 p-0">{todo.map((a) => <HomeworkItem key={a.id} a={a} />)}</Card>
        )}
      </section>
      {done.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-base font-semibold">Done ({done.length})</h2>
          <Card className="divide-y divide-ink-100 p-0">{done.map((a) => <HomeworkItem key={a.id} a={a} />)}</Card>
        </section>
      )}
    </div>
  );
}
