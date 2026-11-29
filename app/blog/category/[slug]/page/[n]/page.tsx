import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getBlogs } from "@/lib/blog";
import { ContentList, categoryLabel, pageCount } from "@/components/content/content-list";

export const dynamicParams = false;

export function generateStaticParams() {
  const items = getBlogs();
  const slugs = [...new Set(items.flatMap((i) => i.categories.map((c) => c.slug)))];
  return slugs.flatMap((slug) => {
    const n = pageCount(items.filter((i) => i.categories.some((c) => c.slug === slug)).length);
    return Array.from({ length: n }, (_, i) => ({ slug, n: String(i + 1) }));
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; n: string }> }): Promise<Metadata> {
  const { slug, n } = await params;
  return { title: `${categoryLabel(slug)}, page ${n} | Blog`, alternates: { canonical: `/blog/category/${slug}/page/${n}` } };
}

export default async function BlogIndexCategoryPagedPage({ params }: { params: Promise<{ slug: string; n: string }> }) {
  const { slug, n } = await params;
  const page = Number(n);
  if (page === 1) permanentRedirect(`/blog/category/${slug}`);
  if (!Number.isInteger(page) || page < 1) notFound();
  return <ContentList basePath="/blog" title="Blog" items={getBlogs()} category={slug} page={page} defaultSort="date" />;
}
