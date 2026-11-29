import type { MetadataRoute } from "next";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/cms", "/checkout"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
