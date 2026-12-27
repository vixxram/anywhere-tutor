"use client";

import { useEffect, useState } from "react";

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Set inside the Google Play app, where the store's rules do not allow our own payment page. */
const markPlayApp = () => {
  if (document.referrer.startsWith("android-app://")) document.cookie = "nl_app=play; path=/; samesite=lax" + (location.protocol === "https:" ? "; secure" : "");
};

/** Registers the service worker once per page load. Rendered in the root layout. */
export function ServiceWorker() {
  useEffect(() => {
    markPlayApp();
    if ("serviceWorker" in navigator && window.isSecureContext) navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}

/**
 * "Install the app" card: Android/desktop Chrome get a button; iPhone users are told
 * to use Share > Add to Home Screen. Hidden once installed.
 */
export function InstallApp({ appName }: { appName: string }) {
  const [deferred, setDeferred] = useState<InstallEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone;
    if (standalone || localStorage.getItem("install-dismissed")) return;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as InstallEvent);
      setHidden(false);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    // Defer state updates out of the effect body (react-hooks/set-state-in-effect).
    const t = setTimeout(() => {
      if (isIos) {
        setIos(true);
        setHidden(false);
      }
    }, 0);
    return () => {
      clearTimeout(t);
      window.removeEventListener("beforeinstallprompt", onPrompt);
    };
  }, []);

  if (hidden) return null;
  const dismiss = () => {
    localStorage.setItem("install-dismissed", "1");
    setHidden(true);
  };
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 text-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="" className="h-10 w-10 rounded-xl" />
      <div className="flex-1">
        <p className="font-semibold">Put {appName} on your home screen</p>
        <p className="text-slate-600">
          {ios ? "Tap the Share button in Safari, then “Add to Home Screen”." : "Open it in one tap, like any other app. Nothing to download from a store."}
        </p>
      </div>
      {deferred && (
        <button
          onClick={async () => {
            await deferred.prompt();
            await deferred.userChoice;
            setDeferred(null);
            setHidden(true);
          }}
          className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
        >
          Install
        </button>
      )}
      <button onClick={dismiss} className="text-slate-500 underline">Not now</button>
    </div>
  );
}
