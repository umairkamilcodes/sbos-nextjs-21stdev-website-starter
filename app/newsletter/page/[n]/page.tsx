import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getNewsletters } from "@/lib/blog";
import { ContentList, pageCount } from "@/components/content/content-list";

export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: pageCount(getNewsletters().length) }, (_, i) => ({ n: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  return { title: `Newsletter, page ${n}`, alternates: { canonical: `/newsletter/page/${n}` } };
}

export default async function NewsletterIndexPagedPage({ params }: { params: Promise<{ n: string }> }) {
  const page = Number((await params).n);
  if (page === 1) permanentRedirect("/newsletter");
  if (!Number.isInteger(page) || page < 1) notFound();
  return <ContentList basePath="/newsletter" title="Newsletter" items={getNewsletters()} page={page} defaultSort="date" />;
}
