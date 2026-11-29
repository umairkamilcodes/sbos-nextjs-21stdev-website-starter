import type { Metadata } from "next";
import { getNewsletters } from "@/lib/blog";
import { ContentList } from "@/components/content/content-list";

export const metadata: Metadata = {
  title: "Newsletter by topic",
  description: "Every newsletter, by topic.",
  alternates: { canonical: "/newsletter/topics" },
};

export default function NewsletterIndexTopicsPage() {
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} page={1} defaultSort="date" view="topics" />;
}
