import type { Metadata } from "next";
import { getBlogs } from "@/lib/blog";
import { ContentList } from "@/components/content/content-list";

export const metadata: Metadata = {
  title: "Blog by topic",
  description: "Tutorials, setups and reviews.",
  alternates: { canonical: "/blog/topics" },
};

export default function BlogIndexTopicsPage() {
  return <ContentList basePath="/blog" title="Blog" items={getBlogs()} page={1} defaultSort="date" view="topics" />;
}
