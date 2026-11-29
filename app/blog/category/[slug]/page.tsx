import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogs } from "@/lib/blog";
import { ContentList, categoryDescription, categoryLabel } from "@/components/content/content-list";

export const dynamicParams = false;

const slugs = () => [...new Set(getBlogs().flatMap((i) => i.categories.map((c) => c.slug)))];

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${categoryLabel(slug)} | Blog`,
    description: categoryDescription(slug),
    alternates: { canonical: `/blog/category/${slug}` },
  };
}

export default async function BlogIndexCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs().includes(slug)) notFound();
  return <ContentList basePath="/blog" title="Blog" items={getBlogs()} category={slug} page={1} defaultSort="date" />;
}
