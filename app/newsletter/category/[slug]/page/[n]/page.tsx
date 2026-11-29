import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getNewsletters } from "@/lib/blog";
import { ContentList, categoryLabel, pageCount } from "@/components/content/content-list";

export const dynamicParams = false;

export function generateStaticParams() {
  const items = getNewsletters();
  const slugs = [...new Set(items.flatMap((i) => i.categories.map((c) => c.slug)))];
  return slugs.flatMap((slug) => {
    const n = pageCount(items.filter((i) => i.categories.some((c) => c.slug === slug)).length);
    return Array.from({ length: n }, (_, i) => ({ slug, n: String(i + 1) }));
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; n: string }> }): Promise<Metadata> {
  const { slug, n } = await params;
  return { title: `${categoryLabel(slug)}, page ${n} | Newsletter`, alternates: { canonical: `/newsletter/category/${slug}/page/${n}` } };
}

export default async function NewsletterIndexCategoryPagedPage({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n } = await params;
  const page = Number(n);
  if (page === 1) permanentRedirect(`/newsletter/category/${slug}`);
  if (!Number.isInteger(page) || page < 1) notFound();
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} category={slug} page={page} defaultSort="date" />;
}
