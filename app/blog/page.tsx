import type { Metadata } from "next";
import { getBlogs } from "@/lib/blog";
import { ContentList } from "@/components/content/content-list";

// Static: built at deploy time, so every push shows the newest posts and prefetches cost nothing.
export const metadata: Metadata = {
  title: "Blog",
  description: "Tutorials, setups and reviews.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return <ContentList basePath="/blog" title="Blog" items={getBlogs()} page={1} defaultSort="date" />;
}
