import type { MetadataRoute } from "next";
import { PAPERS } from "@/content/acca/info";
import { AUDIENCE_PAGES } from "@/content/audiences";
import { FAMILY_SIGNUP, FREE_YEAR } from "@/content/offer";
import { TUTOR_PAGES } from "@/content/tutor-pages";
import { publicSiteUrl } from "@/lib/url";

/** The public pages, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/prof-lakaz", "/prof-lakaz/plan", "/acca", ...PAPERS.map((p) => `/acca/${p.id}`), "/pricing", "/safety",
    ...AUDIENCE_PAGES.map((p) => `/${p.slug}`),
    ...TUTOR_PAGES.map((p) => `/for/${p.slug}`),
    ...(FAMILY_SIGNUP.open ? [FREE_YEAR.path] : []),
    "/legal/privacy", "/legal/terms",
  ];
  return paths.map((p) => ({ url: new URL(p, publicSiteUrl()).href }));
}
