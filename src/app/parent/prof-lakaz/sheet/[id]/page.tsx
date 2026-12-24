import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { Picture } from "@/components/steps/picture";
import { levelName } from "@/content/steps/levels";
import { Column } from "@/components/steps/abacus-frame";
import { STEPS_NAMES } from "@/content/steps/look";
import { KIND_TEXT } from "@/content/steps/text";
import { requireUser } from "@/lib/auth";
import { managesChild } from "@/lib/homeschool";
import { finishedSheet } from "@/lib/steps";

export const metadata = { title: "Finished sheet" };

/** Every question of a finished sheet, with what the child answered first. */
export default async function FinishedSheet({ params }: PageProps<"/parent/prof-lakaz/sheet/[id]">) {
  const user = await requireUser("parent");
  const id = Number((await params).id);
  const s = Number.isInteger(id) ? await finishedSheet(id) : null;
  if (!s || !managesChild(user.id, s.childId)) notFound();
  const mins = Math.max(1, Math.round(s.seconds / 60));
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle back={{ href: `/parent/prof-lakaz?child=${s.childId}`, label: "Prof Lakaz" }} eyebrow={`${STEPS_NAMES[s.sheet.subject]} · ${levelName(s.sheet.subject, s.sheet.level)} · ${KIND_TEXT[s.sheet.kind].name}`} title={s.sheet.title || KIND_TEXT.placement.name} />
      <p className="mb-5 font-semibold">{s.score} of {s.total} right first time · about {mins} {mins === 1 ? "minute" : "minutes"}{s.sheet.target ? ` · aim: ${Math.ceil(s.sheet.target / 60)}` : ""}</p>
      {!s.rows.some((r) => r.given !== null) && <p className="mb-5 text-sm text-ink-600">Done on paper. The questions below are the ones made for the screen.</p>}
      <ol className="space-y-3">
        {s.rows.map(({ q, given, right }, i) => {
          const activity = q.kind === "match" || q.kind === "sort";
          return (
          <li key={i}>
            <Card className={right === false ? "border-sun-300 bg-sun-50" : ""}>
              <p className="text-sm text-ink-600">{i + 1}. {q.p}{q.hear ? ` "${q.hear.text}"` : ""}</p>
              {q.pic && <div className="my-2 w-fit"><Picture pic={q.pic} small /></div>}
              {q.show && <p className="text-lg font-semibold">{q.show}</p>}
              {q.col && <div className="my-2 w-fit"><Column col={q.col} small /></div>}
              <p className="mt-1 text-sm">
                {right === false && <span className={activity ? "mb-2 block" : "mr-4"}>Answered: <b className="whitespace-pre-line">{activity && given ? `\n${given}` : given || "I don't know yet"}</b></span>}
                <span className={right === false ? "" : "text-emerald-800"}>{right ? "✓ " : ""}{right === false ? "Right answer: " : ""}<b className="whitespace-pre-line">{activity ? `\n${q.a}` : q.a}</b></span>
              </p>
              {right === false && <p className="mt-1 text-sm text-ink-600">{q.how}</p>}
            </Card>
          </li>
          );
        })}
      </ol>
    </div>
  );
}
