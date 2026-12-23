import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      { source: "/steps", destination: "/prof-lakaz", permanent: true },
      { source: "/parent/steps/:path*", destination: "/parent/prof-lakaz/:path*", permanent: true },
      { source: "/student/steps/:path*", destination: "/student/prof-lakaz/:path*", permanent: true },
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
