import type { MetadataRoute } from "next";
import { ACCA } from "@/content/acca/text";
import { OFFLINE } from "@/content/offline";
import { BRAND } from "@/content/brand";

// Lets learners install NuLekol on their phone's home screen from the browser.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.name,
    short_name: BRAND.name,
    description: BRAND.metaDescription,
    id: "/",
    lang: "en",
    categories: ["education"],
    start_url: "/login",
    scope: "/",
    display: "standalone",
    background_color: "#0c4a44",
    theme_color: "#11655c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // Held icon on a phone: straight to what people open most.
    shortcuts: [
      { name: ACCA.mix, url: "/student/exams/practice?mode=mix", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: OFFLINE.title, url: "/saved", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Reminders", url: "/notifications", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Exam school", url: "/student/exams", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
    screenshots: [1, 2, 3].map((n) => ({ src: `/icons/screen-${n}.png`, sizes: "1080x1920", type: "image/png", form_factor: "narrow" as const })),
  };
}
