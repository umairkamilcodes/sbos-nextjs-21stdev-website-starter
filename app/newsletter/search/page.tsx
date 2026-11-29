import type { Metadata } from "next";
import { getNewsletters } from "@/lib/blog";
import { ContentList } from "@/components/content/content-list";

// The one dynamic list page (it reads ?q=). Nothing links to it from the layout, so nothing
// prefetches it, and search results stay out of Google.
export const metadata: Metadata = { title: "Search | Newsletter", robots: { index: false, follow: true } };

export default async function NewsletterIndexSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; page?: string }>;
}) {
  const { q, category, page } = await searchParams;
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} category={category} q={q} page={Number(page) || 1} defaultSort="date" />;
}
