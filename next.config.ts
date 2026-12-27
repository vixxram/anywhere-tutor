import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=15552000" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" }, // the student PDF viewer frames our own files
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  experimental: {
    // Tutors upload note PDFs (up to 25 MB) through a server action.
    serverActions: { bodySizeLimit: "26mb" },
    // Shared hosting (Hostinger) blocks the loopback sockets Turbopack's loader
    // child processes use, so run the Tailwind loader in worker threads instead.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  // Prof Lakaz was first published at /steps; keep the old addresses working.
  async redirects() {
    return [
      // One address, so a sign-in always carries over. Not /api: payment webhooks may not follow redirects.
      { source: "/:path((?!api/).*)", has: [{ type: "host", value: "nulekol\\.com" }], destination: "https://www.nulekol.com/:path", permanent: true },
      { source: "/steps", destination: "/prof-lakaz", permanent: true },
      { source: "/parent/steps/:path*", destination: "/parent/prof-lakaz/:path*", permanent: true },
      { source: "/student/steps/:path*", destination: "/student/prof-lakaz/:path*", permanent: true },
      // The ACCA school grew into the exam school (December 2026).
      { source: "/student/acca/:path*", destination: "/student/exams/:path*", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
