import { Card, PageTitle } from "@/components/ui";
import { unlinkChild } from "@/app/actions";
import { AddChildForm } from "@/components/family";
import { parentChildren } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { FAMILY_TEXT, PARTNER_TEXT } from "@/content/family";

export const metadata = { title: "My children" };

export default async function ParentFamily({ searchParams }: PageProps<"/parent/family">) {
  const user = await requireUser("parent");
  const children = await parentChildren(user.id);
  const error = (await searchParams).error;
  const message = error === "code" ? FAMILY_TEXT.badCode : typeof error === "string" ? PARTNER_TEXT.errors[error] : undefined;
  return (
    <div className="space-y-6">
      <PageTitle title="My children" />
      <Card>
        <h2 className="font-semibold">{FAMILY_TEXT.addChild}</h2>
        <p className="mb-3 mt-1 text-sm text-ink-500">{FAMILY_TEXT.addChildHelp}</p>
        {message && <p className="mb-3 rounded bg-red-50 p-2 text-sm text-red-800" role="alert">{message}</p>}
        <AddChildForm />
      </Card>
      {children.length > 0 && (
        <Card className="divide-y divide-ink-100 p-0">
          {children.map((c) => (
            <div key={c.id} className="flex items-center gap-3 px-5 py-3 text-sm">
              <a href={`/parent?child=${c.id}`} className="flex-1 font-medium hover:underline">{c.name}</a>
              <form action={unlinkChild}>
                <input type="hidden" name="student_id" value={c.id} />
                <button className="text-sm text-red-700 underline">{FAMILY_TEXT.removeChild}</button>
              </form>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
