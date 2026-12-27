import { Card, PageTitle } from "@/components/ui";
import { unlinkChild } from "@/app/actions";
import { AddChildForm } from "@/components/family";
import { parentChildren } from "@/lib/data";
import { managedChildren } from "@/lib/scope";
import { askAllowed } from "@/lib/ask-photo";
import { saveAskSettings } from "@/app/homeschool-actions";
import { SubmitButton } from "@/components/submit-button";
import { ASK_TOOLS } from "@/content/ask-tools";
import { requireUser } from "@/lib/auth";
import { FAMILY_TEXT, PARTNER_TEXT } from "@/content/family";

export const metadata = { title: "My children" };

export default async function ParentFamily({ searchParams }: PageProps<"/parent/family">) {
  const user = await requireUser("parent");
  const children = await parentChildren(user.id);
  const managed = managedChildren(user.id);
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
      {managed.length > 0 && (
        <Card>
          <h2 className="font-semibold">{ASK_TOOLS.settingsTitle}</h2>
          <p className="mt-1 text-sm text-ink-500">{ASK_TOOLS.settingsHelp}</p>
          {managed.map((c) => {
            const a = askAllowed(c.id);
            return (
              <form key={c.id} action={saveAskSettings} className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink-100 pt-4 text-sm">
                <input type="hidden" name="child_id" value={c.id} />
                <span className="w-full font-medium sm:w-40">{c.name}</span>
                <label className="flex items-center gap-2"><input type="checkbox" name="photo" defaultChecked={a.photo} className="h-5 w-5 accent-brand-700" />{ASK_TOOLS.allowPhoto}</label>
                <label className="flex items-center gap-2"><input type="checkbox" name="voice" defaultChecked={a.voice} className="h-5 w-5 accent-brand-700" />{ASK_TOOLS.allowVoice}</label>
                <SubmitButton pending="Saving..." variant="secondary">Save</SubmitButton>
              </form>
            );
          })}
        </Card>
      )}
    </div>
  );
}
