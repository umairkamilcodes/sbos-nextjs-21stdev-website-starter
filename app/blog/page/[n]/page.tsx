import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getBlogs } from "@/lib/blog";
import { ContentList, pageCount } from "@/components/content/content-list";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount(getBlogs().length) }, (_, i) => ({ n: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  return { title: `Blog, page ${n}`, alternates: { canonical: `/blog/page/${n}` } };
}

export default async function BlogIndexPagedPage({ params }: { params: Promise<{ n: string }> }) {
  const page = Number((await params).n);
  if (page === 1) permanentRedirect("/blog");
  if (!Number.isInteger(page) || page < 1) notFound();
  return <ContentList basePath="/blog" title="Blog" items={getBlogs()} page={page} defaultSort="date" />;
}
