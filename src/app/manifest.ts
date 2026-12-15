import type { MetadataRoute } from "next";
import { BRAND } from "@/content/brand";

// Lets learners install NuLekol on their phone's home screen from the browser.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BRAND.name,
    short_name: BRAND.name,
    description: BRAND.metaDescription,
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
  };
}
