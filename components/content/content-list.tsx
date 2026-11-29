import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";
import { getCampaign, getProduct } from "@/lib/content";
import { ArticleCard } from "@/components/ui/blog-post-card";

// Server-side twin of the card's formatPostDate (that one lives in a client module).
const formatPostDate = (d: Date) => d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
import { FindPanel } from "./find-panel";
import { FadeIn, Press, Reveal, ViewTabs } from "./motion";

const PER_PAGE = 12;

/** Display name: the campaign's or product's name, else the slug in words. */
export function categoryLabel(slug: string): string {
  if (slug === "everything-else") return "Everything else";
  return getCampaign(slug)?.name ?? getProduct(slug)?.name ?? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

/** One-paragraph intro for a category page: the campaign's `description`, else the product's pitch. */
export function categoryDescription(slug: string): string | undefined {
  const c = getCampaign(slug);
  return c?.description ?? (getProduct(slug) as { pitch?: string } | undefined)?.pitch;
}

/** The first six cards rise in on arrival (80ms apart); later ones as they scroll into view. */
function CardMotion({ i, children }: { i: number; children: React.ReactNode }) {
  return i < 6 ? <Reveal index={i + 1}>{children}</Reveal> : <FadeIn>{children}</FadeIn>;
}

function byDateDesc(a: BlogPostMeta, b: BlogPostMeta) {
  return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
}

/** Path of a list page: `<base>`, `<base>/page/<n>`, `<base>/category/<slug>[/page/<n>]`. */
export function listHref(basePath: string, page = 1, category?: string | null): string {
  const root = category ? `${basePath}/category/${category}` : basePath;
  return page > 1 ? `${root}/page/${page}` : root;
}

/** Number of list pages for a set of items (used by generateStaticParams). */
export function pageCount(n: number): number {
  return Math.max(1, Math.ceil(n / PER_PAGE));
}

/**
 * A filterable, paginated list of newsletters or blogs. Every list URL is a path, built at
 * deploy time (no searchParams, so the pages are static and their prefetches cost nothing):
 * `<base>/category/<slug>` keeps only that category, ordered by its `order` ascending
 * (unordered items follow, newest first); `/page/<n>` pages through 12 at a time;
 * `<base>/topics` is the By topic view. Search is the one dynamic page, `<base>/search?q=`.
 */
export function ContentList({
  basePath,
  title,
  items,
  category,
  q,
  page,
  defaultSort,
  view,
}: {
  basePath: string;
  title: string;
  items: BlogPostMeta[];
  category?: string;
  q?: string;
  page: number;
  defaultSort: "order" | "date";
  /** "topics": one section per category (By topic); otherwise the list (Most recent). */
  view?: string;
}) {
  const kindLabel = basePath === "/newsletter" ? "Campaign" : "Topic";
  const counts = new Map<string, number>();
  for (const item of items) for (const c of item.categories) counts.set(c.slug, (counts.get(c.slug) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) =>
    a[0] === "everything-else" ? 1 : b[0] === "everything-else" ? -1 : b[1] - a[1]);

  const query = q?.trim().toLowerCase();
  let list = query
    ? items.filter((i) => `${i.title} ${i.description}`.toLowerCase().includes(query))
    : items;
  if (category) {
    const orderIn = (i: BlogPostMeta) => i.categories.find((c) => c.slug === category)?.order;
    list = list
      .filter((i) => i.categories.some((c) => c.slug === category))
      .sort((a, b) => {
        const oa = orderIn(a), ob = orderIn(b);
        if (oa != null && ob != null) return oa - ob;
        if (oa != null) return -1;
        if (ob != null) return 1;
        return byDateDesc(a, b);
      });
  } else if (defaultSort === "date") {
    list = [...list].sort(byDateDesc);
  }

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(Math.max(1, page), pages);
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  // c: a category slug, or null for "all categories" (undefined keeps the current one).
  const href = (p: number, c: string | null | undefined = category, keepQuery = true) => {
    if (query && keepQuery) {
      const params = new URLSearchParams({ q: q!.trim() });
      if (c) params.set("category", c);
      if (p > 1) params.set("page", String(p));
      return `${basePath}/search?${params}`;
    }
    return listHref(basePath, p, c);
  };
  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-sm transition-colors ${active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary hover:text-primary"}`;

  const meta = (p: BlogPostMeta) =>
    [p.issue ? `Issue #${p.issue}` : null, p.date ? formatPostDate(new Date(p.date)) : null, `${p.minutes} min read`].filter(Boolean).join("  ·  ");
  const topics = view === "topics" && !category && !query;

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-24 md:px-8">
      {category ? (
        <Reveal className="mb-10 max-w-3xl">
          <Link href={basePath} className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary">
            ← All {title.toLowerCase() === "blog" ? "posts" : "newsletters"}
          </Link>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary">{kindLabel}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-6xl">{categoryLabel(category)}</h1>
          {categoryDescription(category) && <p className="mt-4 text-lg text-muted-foreground">{categoryDescription(category)}</p>}
          <p className="mt-4 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "piece" : "pieces"}, in reading order</p>
        </Reveal>
      ) : (
        <>
          <Reveal index={0}><h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">{title}</h1></Reveal>
          <ViewTabs
            tabs={[
              { label: "Most recent", href: basePath, active: !topics },
              { label: "By topic", href: `${basePath}/topics`, active: topics },
            ]}
          />
        </>
      )}

      {!topics && !category && (
        <FindPanel basePath={basePath} q={q} category={category}>
          {categories.length > 0 && (
            <nav className="flex flex-wrap gap-2" aria-label="Categories">
              <Link href={href(1, null)} className={chip(!category)}>All</Link>
              {categories.map(([slug, n]) => (
                <Link key={slug} href={href(1, slug)} className={chip(slug === category)}>
                  {categoryLabel(slug)} <span className="opacity-60">{n}</span>
                </Link>
              ))}
            </nav>
          )}
        </FindPanel>
      )}

      {query && (
        <p className="mb-6 text-sm text-muted-foreground">
          {list.length} result{list.length === 1 ? "" : "s"} for &ldquo;{q!.trim()}&rdquo; ·{" "}
          <Link href={href(1, category ?? null, false)} className="text-primary hover:underline">clear search</Link>
        </p>
      )}

      {topics ? (
        <div className="max-w-3xl space-y-14">
          {categories.map(([slug]) => {
            const latest = items.filter((i) => i.categories.some((c) => c.slug === slug)).sort(byDateDesc).slice(0, 3);
            return (
              <FadeIn key={slug}>
                <h2 className="border-b border-border pb-3 text-2xl font-bold tracking-tight">{categoryLabel(slug)}</h2>
                <ul>
                  {latest.map((p) => (
                    <li key={p.slug} className="border-b border-border">
                      <Link href={`/${p.slug}`} className="group block py-4">
                        <span className="text-lg transition-colors group-hover:text-primary">{p.title}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{meta(p)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={href(1, slug, false)} className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.15em] text-primary hover:underline">
                  Read more on {categoryLabel(slug)} →
                </Link>
              </FadeIn>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((post, i) => (
            <CardMotion key={post.slug} i={i}>
              <Press>
              <Link href={`/${post.slug}`} className="block">
                <ArticleCard
                  headline={post.title}
                  cover={post.cover}
                  publishedAt={post.date ? new Date(post.date) : undefined}
                  category={category ? undefined : categoryLabel(post.categories[0]?.slug ?? "everything-else")}
                  meta={meta(post)}
                  badge={(() => {
                    const o = category ? post.categories.find((c) => c.slug === category)?.order : undefined;
                    return o != null ? `Part ${o}` : undefined;
                  })()}
                />
              </Link>
              </Press>
            </CardMotion>
          ))}
        </div>
      )}

      {!topics && pages > 1 && (
        <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
          {current > 1 && <Link href={href(current - 1)} className={chip(false)}>← Previous</Link>}
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link key={p} href={href(p)} className={chip(p === current)} aria-current={p === current ? "page" : undefined}>
              {p}
            </Link>
          ))}
          {current < pages && <Link href={href(current + 1)} className={chip(false)}>Next →</Link>}
        </nav>
      )}
    </main>
  );
}
