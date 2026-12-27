import { PageTitle } from "@/components/ui";
import { SavedList } from "@/components/offline/list";
import { OFFLINE } from "@/content/offline";
import { requireUser } from "@/lib/auth";

export const metadata = { title: OFFLINE.title };

export default async function Saved() {
  const user = await requireUser("student");
  return (
    <div className="mx-auto max-w-3xl">
      <PageTitle title={OFFLINE.title} />
      <p className="-mt-4 mb-6 text-ink-600">{OFFLINE.intro}</p>
      <SavedList user={user.id} learner={user.name.split(" ")[0]} />
    </div>
  );
}
