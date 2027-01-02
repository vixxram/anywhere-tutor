import type { MetadataRoute } from "next";
import { ACCA_PAPERS } from "@/content/acca/info";
import { EXAMS } from "@/content/exams/info";
import { SKILLS } from "@/content/skills/info";
import { GRADES, subjectsOf } from "@/content/school/info";
import { AUDIENCE_PAGES } from "@/content/audiences";
import { FAMILY_SIGNUP, FREE_YEAR } from "@/content/offer";
import { TUTOR_PAGES } from "@/content/tutor-pages";
import { publicSiteUrl } from "@/lib/url";

/** The public pages, for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/school", "/school/past-papers", ...GRADES.flatMap((g) => [`/school/${g}`, ...subjectsOf(g).flatMap((s) => [`/school/${g}/${s.id}`, `/school/${g}/${s.id}/papers`])]), "/prof-lakaz", "/prof-lakaz/plan", "/acca", ...ACCA_PAPERS.map((p) => `/acca/${p.id}`), "/exams", ...EXAMS.map((e) => `/exams/${e.id}`), "/skills", ...SKILLS.map((c) => `/skills/${c.id}`), "/pricing", "/safety",
    ...AUDIENCE_PAGES.map((p) => `/${p.slug}`),
    ...TUTOR_PAGES.map((p) => `/for/${p.slug}`),
    ...(FAMILY_SIGNUP.open ? [FREE_YEAR.path] : []),
    "/legal/privacy", "/legal/terms",
  ];
  return paths.map((p) => ({ url: new URL(p, publicSiteUrl()).href }));
}
