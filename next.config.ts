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
  // Renamed services: keep old links working.
  async redirects() {
    return [
      { source: "/services/hr-in-a-box", destination: "/services/hr-compliance-bundle", permanent: true },
      { source: "/services/hr-manual-handbook", destination: "/services/hr-handbook", permanent: true },
      // Short link to send clients: <site>/review opens Google's "write a review" box for 3S HR Consulting.
      {
        source: "/review",
        destination: "https://search.google.com/local/writereview?placeid=ChIJScF3t11DXz4RI5fsZcdoRBo",
        permanent: false,
      },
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
