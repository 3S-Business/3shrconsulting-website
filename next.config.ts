import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    qualities: [75, 90],
    // Reviewer profile photos returned by the Google Places API
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
  },
  partialPrefetching: true,
  // "HR in a Box" was renamed to "HR Compliance Bundle"; keep old links working.
  async redirects() {
    return [{ source: "/services/hr-in-a-box", destination: "/services/hr-compliance-bundle", permanent: true }];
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
