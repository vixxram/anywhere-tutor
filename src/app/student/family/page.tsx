import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { createFamilyCode, unlinkParent } from "@/app/actions";
import { familyForStudent } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { FAMILY_TEXT } from "@/content/family";

export const metadata = { title: "Family" };

export default async function StudentFamily() {
  const user = await requireUser("student");
  const { code, parents } = await familyForStudent(user.id);
  return (
    <div className="space-y-6">
      <PageTitle title="Family" back={{ href: "/student/more", label: "More" }} />
      <p className="-mt-4 max-w-3xl text-sm text-ink-600">{FAMILY_TEXT.studentIntro}</p>

      <Card>
        <h2 className="font-semibold">Your family code</h2>
        {code ? (
          <>
            <p className="mt-3 font-mono text-3xl font-bold tracking-[0.2em] text-brand-800">{code}</p>
            <p className="mt-2 max-w-2xl text-sm text-ink-500">{FAMILY_TEXT.studentHowTo}</p>
            <form action={createFamilyCode} className="mt-4">
              <SubmitButton pending="Making..." variant="secondary">{FAMILY_TEXT.newCode}</SubmitButton>
              <p className="mt-1 text-xs text-ink-500">{FAMILY_TEXT.newCodeHelp}</p>
            </form>
          </>
        ) : (
          <>
            <p className="mt-1 text-sm text-ink-500">{FAMILY_TEXT.noCode}</p>
            <form action={createFamilyCode} className="mt-3"><SubmitButton pending="Making...">{FAMILY_TEXT.makeCode}</SubmitButton></form>
          </>
        )}
      </Card>

      <section className="space-y-3">
        <h2 className="text-base font-semibold">Linked parents</h2>
        {parents.length === 0 ? (
          <p className="text-sm text-ink-500">{FAMILY_TEXT.noParents}</p>
        ) : (
          <Card className="divide-y divide-ink-100 p-0">
            {parents.map((p) => (
              <div key={p.id} className="flex items-center gap-3 px-5 py-3 text-sm">
                <div className="flex-1"><p className="font-medium">{p.name}</p><p className="text-ink-500">{p.email}</p></div>
                <form action={unlinkParent}>
                  <input type="hidden" name="parent_id" value={p.id} />
                  <button className="text-sm text-red-700 underline">{FAMILY_TEXT.removeParent}</button>
                </form>
              </div>
            ))}
          </Card>
        )}
      </section>
    </div>
  );
}
