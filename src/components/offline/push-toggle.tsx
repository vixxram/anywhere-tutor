"use client";
import { useEffect, useState } from "react";
import { removePush, savePush, testPush } from "@/app/device-actions";
import { Button } from "@/components/ui";
import { Icon } from "@/components/icons";
import { PUSH } from "@/content/offline";

type State = "check" | "unsupported" | "ios" | "denied" | "off" | "on";
const bytes = (key: string) => Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const deviceName = () => (/iphone|ipad/i.test(navigator.userAgent) ? "iPhone or iPad" : /android/i.test(navigator.userAgent) ? "Android" : "Computer");

/** Turns alerts on or off for this phone or computer. */
export function PushToggle({ publicKey }: { publicKey: string }) {
  const [state, setState] = useState<State>("check");
  const [busy, setBusy] = useState(false);
  const [say, setSay] = useState<{ good: boolean; text: string } | null>(null);

  useEffect(() => {
    let live = true;
    void (async (): Promise<State> => {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) {
        const apple = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
        return apple ? "ios" : "unsupported";
      }
      if (Notification.permission === "denied") return "denied";
      const sub = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
      if (!sub || Notification.permission !== "granted") return "off";
      // Keep the server right if this device was last used by someone else in the family.
      return (await savePush(sub.toJSON(), deviceName())).ok ? "on" : "off";
    })().catch((): State => "off").then((s) => { if (live) setState(s); });
    return () => { live = false; };
  }, []);

  async function run(f: () => Promise<void>) {
    setBusy(true);
    setSay(null);
    try {
      await f();
    } catch (e) {
      console.warn("Alerts", e);
      setSay({ good: false, text: PUSH.failed });
    }
    setBusy(false);
  }
  const current = async () => (await navigator.serviceWorker.ready).pushManager.getSubscription();
  const turnOn = () => run(async () => {
    if ((await Notification.requestPermission()) !== "granted") {
      setState(Notification.permission === "denied" ? "denied" : "off");
      return;
    }
    const reg = await navigator.serviceWorker.ready;
    // A subscription made with other keys cannot be used: start again.
    await (await reg.pushManager.getSubscription())?.unsubscribe();
    const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(publicKey) });
    if (!(await savePush(sub.toJSON(), deviceName())).ok) throw new Error("Not saved");
    setState("on");
  });
  const turnOff = () => run(async () => {
    const sub = await current();
    if (sub) {
      await removePush(sub.endpoint);
      await sub.unsubscribe();
    }
    setState("off");
  });
  const test = () => run(async () => {
    const sub = await current();
    const ok = sub ? (await testPush(sub.endpoint)).ok : false;
    setSay({ good: ok, text: ok ? PUSH.tested : PUSH.testFailed });
  });

  return (
    <div>
      <h2 className="font-semibold">{PUSH.title}</h2>
      <p className="mt-1 text-sm text-ink-600">{PUSH.text} {PUSH.quiet}</p>
      <div className="mt-4 flex min-h-11 flex-wrap items-center gap-3">
        {state === "off" && <Button type="button" onClick={turnOn} disabled={busy} className="min-h-11">{PUSH.on}</Button>}
        {state === "on" && (
          <>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"><Icon name="check" /> {PUSH.isOn}</span>
            <Button type="button" variant="secondary" onClick={test} disabled={busy}>{PUSH.test}</Button>
            <button type="button" onClick={turnOff} disabled={busy} className="min-h-11 text-sm font-medium underline">{PUSH.off}</button>
          </>
        )}
        {(state === "unsupported" || state === "denied" || state === "ios") && <p className="rounded-lg bg-ink-50 px-3 py-2 text-sm">{PUSH[state]}</p>}
      </div>
      {say && <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-sm ${say.good ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>{say.text}</p>}
    </div>
  );
}
