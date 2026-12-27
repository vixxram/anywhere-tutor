"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Reload the page's data every few seconds while something is being prepared. */
export function Refresh({ seconds }: { seconds: number }) {
  const router = useRouter();
  useEffect(() => {
    const t = setInterval(() => {
      if (!document.hidden) router.refresh();
    }, seconds * 1000);
    return () => clearInterval(t);
  }, [router, seconds]);
  return null;
}
