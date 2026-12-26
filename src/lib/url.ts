import "server-only";
import { headers } from "next/headers";
import { BRAND } from "@/content/brand";

/** The site's address: APP_URL, or the address of the current request. */
export async function appUrl(): Promise<string> {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

/**
 * The public address for share links, robots.txt and the sitemap. The bare domain redirects
 * to www (next.config.ts), so it is always given as www; a missing or bad APP_URL falls back to it.
 */
export function publicSiteUrl(): URL {
  const live = new URL(`https://www.${BRAND.domain}`);
  try {
    const url = new URL(process.env.APP_URL || "");
    return url.hostname === BRAND.domain ? live : url;
  } catch {
    return live;
  }
}
