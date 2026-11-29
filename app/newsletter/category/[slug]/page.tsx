import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewsletters } from "@/lib/blog";
import { ContentList, categoryDescription, categoryLabel } from "@/components/content/content-list";

export const dynamicParams = false;

const slugs = () => [...new Set(getNewsletters().flatMap((i) => i.categories.map((c) => c.slug)))];

export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${categoryLabel(slug)} | Newsletter`,
    description: categoryDescription(slug),
    alternates: { canonical: `/newsletter/category/${slug}` },
  };
}

export default async function NewsletterIndexCategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!slugs().includes(slug)) notFound();
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} category={slug} page={1} defaultSort="date" />;
}
