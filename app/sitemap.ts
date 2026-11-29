import type { MetadataRoute } from "next";
import { getAllContentItems, getBlogs, getNewsletters } from "@/lib/blog";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://example.com";
const PAGES = ["", "/claude-code", "/ai-receptionist", "/claude-code-custom-implementation", "/ai-receptionist-custom-implementation", "/coaching", "/partnership", "/blog", "/newsletter"];

// Replaces Yoast's sitemap_index.xml: the sales pages plus every newsletter and blog.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${SITE}${p}` })),
    // Category pages (static, one per campaign or topic) so they can rank on their own.
    ...([["/blog", getBlogs()], ["/newsletter", getNewsletters()]] as const).flatMap(([base, items]) =>
      [...new Set(items.flatMap((i) => i.categories.map((c) => c.slug)))].map((slug) => ({ url: `${SITE}${base}/category/${slug}` }))),
    ...getAllContentItems().map((item) => ({
      url: `${SITE}/${item.slug}`,
      lastModified: item.updated || item.date || undefined,
    })),
  ];
}
