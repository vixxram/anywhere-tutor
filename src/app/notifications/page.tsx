import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { markNotificationsRead, saveReminderSettings } from "@/app/actions";
import { listNotifications, userSettings } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { emailConfigured, whatsappConfigured } from "@/lib/notify";
import { PushToggle } from "@/components/offline/push-toggle";
import { pushPublicKey } from "@/lib/push";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "Reminders" };

export default async function Notifications({ searchParams }: PageProps<"/notifications">) {
  const user = await requireUser();
  const [items, settings] = await Promise.all([listNotifications(user.id), userSettings(user.id)]);
  const unread = items.filter((n) => !n.read_at).length;
  const saved = (await searchParams).saved === "1";
  const email = emailConfigured();
  const whatsapp = whatsappConfigured();

  return (
    <div className="space-y-8">
      <PageTitle title="Reminders" />

      <Card><PushToggle publicKey={pushPublicKey()} /></Card>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Latest {unread > 0 && <span className="ml-1 rounded-full bg-sun-600 px-2 py-0.5 text-xs text-white">{unread} new</span>}</h2>
          {unread > 0 && (
            <form action={markNotificationsRead}><SubmitButton pending="..." variant="secondary">Mark all as read</SubmitButton></form>
          )}
        </div>
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">Nothing yet. Class reminders, new notes, feedback and fee reminders will appear here.</p>
        ) : (
          <Card className="divide-y divide-slate-100 p-0">
            {items.map((n) => {
              const body = (
                <div className={`flex gap-3 px-5 py-3 ${n.read_at ? "" : "bg-indigo-50/50"}`}>
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${n.read_at ? "bg-transparent" : "bg-sun-600"}`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    {n.body && <p className="text-sm text-slate-600">{n.body}</p>}
                    <p className="mt-0.5 text-xs text-slate-400">{formatWhen(n.created_at.replace(" ", "T") + "Z")}</p>
                  </div>
                </div>
              );
              return n.url ? <Link key={n.id} href={n.url} className="block hover:bg-slate-50">{body}</Link> : <div key={n.id}>{body}</div>;
            })}
          </Card>
        )}
      </section>

      <Card>
        <h2 className="font-semibold">How you get reminders</h2>
        {saved && <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">Saved.</p>}
        <form action={saveReminderSettings} className="mt-3 space-y-3 text-sm">
          <p className="text-slate-600">Reminders always appear here in the app.</p>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="notify_email" defaultChecked={Boolean(settings.notify_email)} /> Also by email to {user.email}
            {!email && <span className="text-xs text-slate-500">(email sending is being set up)</span>}
          </label>
          <label className="block font-medium">
            Mobile number for WhatsApp
            <input name="phone" type="tel" defaultValue={settings.phone ?? ""} placeholder="e.g. 5712 3456" className="mt-1 w-full max-w-xs rounded-lg border border-slate-300 p-2 font-normal" />
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="notify_whatsapp" defaultChecked={Boolean(settings.notify_whatsapp)} /> Also on WhatsApp
            {!whatsapp && <span className="text-xs text-slate-500">(WhatsApp reminders are being set up)</span>}
          </label>
          <SubmitButton pending="Saving..." variant="secondary">Save</SubmitButton>
        </form>
      </Card>
    </div>
  );
}
