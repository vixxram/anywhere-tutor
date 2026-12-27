"use client";
import { useEffect } from "react";
import { logout } from "@/app/auth-actions";
import { removePush } from "@/app/device-actions";
import { clearLessons, sendWaiting } from "./store";

/** Sends work done offline as soon as a signed-in student is online again. */
export function OfflineSync({ user }: { user: number }) {
  useEffect(() => {
    if (typeof indexedDB === "undefined") return;
    const go = () => void sendWaiting(user).catch(() => {});
    go();
    window.addEventListener("online", go);
    return () => window.removeEventListener("online", go);
  }, [user]);
  return null;
}

/** Before signing out: send waiting work, stop this device's alerts and forget the saved lessons. */
async function leaveDevice(student: number | null) {
  if (typeof indexedDB !== "undefined") {
    if (student !== null) await sendWaiting(student).catch(() => {});
    await clearLessons();
  }
  const reg = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : undefined;
  const sub = await reg?.pushManager?.getSubscription();
  if (sub) {
    await removePush(sub.endpoint);
    await sub.unsubscribe();
  }
}

export function SignOutForm({ student, children, className }: { student: number | null; children: React.ReactNode; className?: string }) {
  return (
    <form className={className} action={async () => {
      // Never keep someone waiting to sign out.
      await Promise.race([leaveDevice(student).catch(() => {}), new Promise((r) => setTimeout(r, 4000))]);
      await logout();
    }}>
      {children}
    </form>
  );
}
