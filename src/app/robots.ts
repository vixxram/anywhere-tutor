import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/owner", "/tutor/", "/student/", "/parent/", "/consent", "/notifications", "/receipts/", "/reset-password/"] },
    sitemap: new URL("/sitemap.xml", publicSiteUrl()).href,
  };
}
