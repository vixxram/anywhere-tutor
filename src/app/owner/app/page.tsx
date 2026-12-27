import { Card, PageTitle } from "@/components/ui";
import { Icon } from "@/components/icons";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { savePlayApp } from "@/app/device-actions";
import { APP_STORE } from "@/content/offline";
import { requireUser } from "@/lib/auth";
import { pushDeviceCount } from "@/lib/push";
import { getSetting } from "@/lib/settings";

export const metadata = { title: APP_STORE.title };

export default async function PhoneApp() {
  await requireUser("owner");
  const name = getSetting("play_package") ?? "", prints = getSetting("play_prints") ?? "";
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageTitle title={APP_STORE.title} />
      <p className="-mt-6 text-ink-600">{APP_STORE.intro}</p>
      <Card className="flex items-center justify-between"><span>{APP_STORE.devices}</span><strong className="text-2xl tabular-nums">{pushDeviceCount()}</strong></Card>
      <Card>
        <h2 className="font-semibold">{APP_STORE.ready}</h2>
        <ul className="mt-3 space-y-2">
          {APP_STORE.checks.map((c) => <li key={c} className="flex items-center gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-600" /> {c}</li>)}
        </ul>
      </Card>
      <Card>
        <h2 className="font-semibold">{APP_STORE.play}</h2>
        <p className="mt-1 text-sm text-ink-600">{APP_STORE.playText}</p>
        <ActionForm action={savePlayApp} className="mt-4 space-y-4">
          <label className="block text-sm font-semibold">{APP_STORE.package}<input name="package" defaultValue={name} maxLength={200} autoCapitalize="none" className={FIELD} /><span className="font-normal text-ink-500">{APP_STORE.packageHint}</span></label>
          <label className="block text-sm font-semibold">{APP_STORE.prints}<textarea name="prints" defaultValue={prints} rows={3} spellCheck={false} className={`${FIELD} font-mono text-xs`} /><span className="font-normal text-ink-500">{APP_STORE.printsHint}</span></label>
          <ActionButton>{APP_STORE.save}</ActionButton>
        </ActionForm>
        <p className="mt-4 text-sm text-ink-600">{APP_STORE.live}: {name && prints ? <a className="underline" href="/.well-known/assetlinks.json">/.well-known/assetlinks.json</a> : APP_STORE.notLive}</p>
      </Card>
    </div>
  );
}
