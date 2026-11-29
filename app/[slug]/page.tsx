import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllContentItems, getAllPosts, getBlogs, getContentItem, validateFrontMatter, validateSlugs } from "@/lib/blog";
import ArticleEndCta from "./components/article-end-cta";
import { getProduct, validateContent } from "@/lib/content";
import { categoryLabel } from "@/components/content/content-list";
import { Reveal } from "@/components/content/motion";
import { ReadingProgress } from "@/components/content/reading-progress";
import { TextSizeControl } from "@/components/content/text-size-control";
import { CodeCopy } from "@/components/content/code-copy";
const formatPostDate = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

// Newsletters and blogs live at the site root (/{slug}); anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  // Build-time guard: slug collisions or dangling content references fail the build.
  const errors = [
    ...validateFrontMatter(),
    ...validateSlugs(),
    ...validateContent(getAllPosts(), getBlogs().map((b) => b.slug)),
  ];
  if (errors.length) throw new Error(`content validation failed:\n${errors.join("\n")}`);
  return getAllContentItems().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getContentItem((await params).slug);
  if (!post) return {};
  const url = post.canonical || `/${post.slug}`;
  const images = post.cover ? [{ url: post.cover }] : undefined;
  return {
    // Yoast titles were written as the full <title>, so they replace the site template.
    title: post.seo_title ? { absolute: post.seo_title } : post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.seo_title || post.title,
      description: post.description,
      publishedTime: post.date || undefined,
      modifiedTime: post.updated || post.date || undefined,
      images,
    },
    twitter: { card: post.cover ? "summary_large_image" : "summary", title: post.seo_title || post.title, description: post.description, images: post.cover ? [post.cover] : undefined },
  };
}

export default async function ContentItemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await params).slug;
  const post = await getContentItem(slug);
  if (!post) notFound();

  // Series: the post's ordered category (a newsletter's first category with an order, a
  // blog's product). Next = the following part in that category, same kind.
  const seriesCat = post.categories.find((c) => c.order != null);
  const siblings = seriesCat
    ? getAllContentItems()
        .filter((p) => p.kind === post.kind)
        .map((p) => ({ p, o: p.categories.find((c) => c.slug === seriesCat.slug)?.order }))
        .filter((x): x is { p: typeof post; o: number } => x.o != null)
        .sort((a, b) => a.o - b.o)
    : [];
  const at = siblings.findIndex((x) => x.p.slug === slug);
  const part = seriesCat?.order;
  const next = at >= 0 ? siblings[at + 1]?.p : undefined;
  const product = getProduct(post.product_id);

  const site = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://example.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date || undefined,
    dateModified: post.updated || post.date || undefined,
    image: post.cover || undefined,
    author: { "@type": "Person", name: post.author, url: `${site}/about` },
    publisher: { "@id": `${site}/#person` },
    mainEntityOfPage: post.canonical || `${site}/${post.slug}`,
  };
  const listPath = post.kind === "newsletter" ? "/newsletter" : "/blog";
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site },
      { "@type": "ListItem", position: 2, name: post.kind === "newsletter" ? "Newsletter" : "Blog", item: `${site}${listPath}` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${site}/${post.slug}` },
    ],
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      {/* Back to the list: a small solid-bordered pill, so it reads as navigation, not a category. */}
      <Link
        href={listPath}
        className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
      >
        ← {post.kind === "newsletter" ? "All newsletters" : "All posts"}
      </Link>

      <header className="mt-6 mb-10">
        {/* Campaign (newsletters) or topic (blogs): dotted box, links to its page. */}
        {post.categories.length > 0 && (
          <Reveal index={0} className="mb-4 flex flex-wrap gap-2">
            {post.categories.map((c) => (
              <Link
                key={c.slug}
                href={`${listPath}/category/${c.slug}`}
                className="border border-dashed border-primary/60 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-primary transition-colors hover:border-primary hover:bg-primary/5"
              >
                {categoryLabel(c.slug)}
                {c.order != null && <span className="opacity-60"> · Part {c.order}</span>}
              </Link>
            ))}
          </Reveal>
        )}
        <Reveal index={1}><h1 className="text-3xl font-bold tracking-tight md:text-5xl">{post.title}</h1></Reveal>
        <Reveal index={2}><p className="mt-5 flex flex-wrap border-b border-border pb-4 items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            {post.date && <span>{formatPostDate(new Date(post.date))}</span>}
            {post.date && <span aria-hidden className="text-border">|</span>}
            <span>{post.minutes} min read</span>
            {post.issue && (
              <>
                <span aria-hidden className="text-border">|</span>
                <span>Newsletter #{post.issue}</span>
              </>
            )}
          </p></Reveal>
        {product && (
          <Reveal index={3}><a
            href="#get"
            className="mt-5 inline-flex items-center bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Get the {product.name} ↓
          </a></Reveal>
        )}
      </header>

      {post.cover && (
        <Reveal index={4}>
        <div className="relative mb-10 h-64 w-full overflow-hidden rounded-xl md:h-96">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className={post.cover.startsWith("/covers/") ? "object-cover object-left md:object-center" : "object-cover"}
            priority
          />
        </div>
        </Reveal>
      )}

      <ReadingProgress targetId="article-body" />
      <div className="mb-6 flex justify-end">
        <TextSizeControl targetId="article-body" />
      </div>
      <CodeCopy targetId="article-body" />
      <article
        id="article-body"
        className="drop-cap prose prose-lg dark:prose-invert max-w-none prose-headings:tracking-tight prose-a:text-primary prose-strong:text-foreground prose-pre:border prose-pre:border-zinc-400 dark:prose-pre:border-zinc-600 prose-pre:pr-20"
        style={{ fontSize: "calc(1.125rem * var(--article-scale, 1))" }}
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <ArticleEndCta
        slug={slug}
        part={part}
        total={siblings.length || undefined}
        next={next ? { slug: next.slug, title: next.title } : undefined}
        product={product ? { id: product.id, name: product.name, salesPage: product.sales_page || "/" } : undefined}
        campaignId={post.campaign_id}
      />
    </main>
  );
}
