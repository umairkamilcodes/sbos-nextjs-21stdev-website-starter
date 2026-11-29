import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trailing slashes and old hosts are handled in one redirect by proxy.ts.
  skipTrailingSlashRedirect: true,
  // Newsletters and blogs moved from /blog/{slug} to the site root.
  async redirects() {
    return [{ source: "/blog/:slug", destination: "/:slug", permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "umairkamil.com",
      },
      // Employee image_url values are absolute, so images served from this
      // site are still fetched as remote by the optimizer and must be
      // allowlisted. Covers the apex and any subdomain/preview deployment.
      {
        protocol: "https",
        hostname: "anycrmtoaiagent.com",
      },
      {
        protocol: "https",
        hostname: "**.anycrmtoaiagent.com",
      },
    ],
  },
};

export default nextConfig;
