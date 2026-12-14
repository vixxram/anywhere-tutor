import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Tutors upload note PDFs (up to 25 MB) through a server action.
    serverActions: { bodySizeLimit: "26mb" },
    // Shared hosting (Hostinger) blocks the loopback sockets Turbopack's loader
    // child processes use, so run the Tailwind loader in worker threads instead.
    turbopackPluginRuntimeStrategy: "workerThreads",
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
