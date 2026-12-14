import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Tutors upload note PDFs (up to 25 MB) through a server action.
    serverActions: { bodySizeLimit: "26mb" },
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
