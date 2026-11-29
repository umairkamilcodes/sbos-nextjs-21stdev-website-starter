import type { Metadata } from "next";
import { getNewsletters } from "@/lib/blog";
import { ContentList } from "@/components/content/content-list";

// Static: built at deploy time, so every push shows the newest posts and prefetches cost nothing.
export const metadata: Metadata = {
  title: "Newsletter",
  description: "Every newsletter, by topic.",
  alternates: { canonical: "/newsletter" },
};

export default function NewsletterIndexPage() {
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} page={1} defaultSort="date" />;
}
