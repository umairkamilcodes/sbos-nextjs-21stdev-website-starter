import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";
import { resolveCampaign } from "@/lib/content";

/**
 * Two kinds of article, both published at the site root (/{slug}):
 * - newsletters (content/newsletters): pre-purchase, one product + one
 *   campaign each via frontmatter; a product's retarget sequence is every
 *   newsletter whose product_id is that product.
 * - blogs (content/blog): post-purchase, listed by a product's `blogs`.
 */
export type ContentKind = "newsletter" | "blog";

const DIRS: Record<ContentKind, string> = {
  newsletter: path.join(process.cwd(), "content", "newsletters"),
  blog: path.join(process.cwd(), "content", "blog"),
};

export interface BlogPostMeta {
  slug: string;
  kind: ContentKind;
  title: string;
  description: string;
  date: string;
  author: string;
  cover?: string;
  order?: number;
  // SEO (carried over from Yoast): the full <title> when set, the canonical URL, last edit.
  seo_title?: string;
  canonical?: string;
  updated?: string;
  // Categories, each with an optional order inside that category (ascending).
  categories: { slug: string; order?: number }[];
  // Newsletter lead form: shown when product_id is set.
  product_id?: string;
  campaign_id?: string;
  /** Reading time in minutes (words / 230, at least 1). */
  minutes: number;
  /** Newsletters: their number, oldest = 1. */
  issue?: number;
}

export interface BlogPost extends BlogPostMeta {
  contentHtml: string;
}

// Buckets that only repeat the content type (e.g. from a WordPress import); not shown as categories.
const HIDDEN_CATEGORIES = new Set(["blog", "newsletter", "uncategorized"]);

/** `categories: ["apps", { name: "claude-code-starter", order: 3 }]` → [{ slug, order }]. */
function parseCategories(raw: unknown): { slug: string; order?: number }[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((c) =>
      typeof c === "string"
        ? { slug: c }
        : c && typeof c === "object" && typeof (c as { name?: unknown }).name === "string"
          ? { slug: (c as { name: string }).name, order: typeof (c as { order?: unknown }).order === "number" ? (c as { order: number }).order : undefined }
          : null,
    )
    .filter((c): c is { slug: string; order?: number } => c !== null && !HIDDEN_CATEGORIES.has(c.slug));
}

/** A newsletter's category is its campaign: `campaign_id`, else the first campaign that
 * sells its product; the series order comes from its ordered category entry. */
function newsletterCategories(data: Record<string, unknown>) {
  const order = parseCategories(data.categories).find((c) => c.order != null)?.order;
  const pid = typeof data.product_id === "string" ? data.product_id : "";
  const campaign = typeof data.campaign_id === "string" && data.campaign_id
    ? data.campaign_id
    : pid ? resolveCampaign(undefined, pid)?.id : undefined;
  return [{ slug: campaign || "everything-else", order }];
}

function toMeta(kind: ContentKind, slug: string, data: Record<string, unknown>, body = ""): BlogPostMeta {
  const words = body.replace(/<[^>]+>|[#*_>`\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
  return {
    minutes: Math.max(1, Math.round(words / 230)),
    slug,
    kind,
    title: (data.title as string) ?? slug,
    description: (data.description as string) ?? "",
    date: (data.date as string) ?? "",
    author: (data.author as string) ?? process.env.NEXT_PUBLIC_SITE_AUTHOR ?? "Second Brain OS",
    cover: data.cover as string | undefined,
    seo_title: data.seo_title as string | undefined,
    canonical: data.canonical as string | undefined,
    updated: data.updated as string | undefined,
    // Newsletters: the categories list. Blogs: one category, their product (in `order`),
    // or "everything-else" when they belong to no product.
    categories:
      kind === "blog"
        ? [typeof data.product_id === "string" && data.product_id
            ? { slug: data.product_id, order: typeof data.order === "number" ? data.order : undefined }
            : { slug: "everything-else" }]
        : newsletterCategories(data),
    order: typeof data.order === "number" ? data.order : undefined,
    product_id: data.product_id as string | undefined,
    campaign_id: data.campaign_id as string | undefined,
  };
}

/** Front matter of one file, or null (with a warning) when its YAML doesn't parse, so one
 * malformed draft can't break the build. */
function readFrontMatter(file: string): { data: Record<string, unknown>; content: string } | null {
  try {
    const m = matter(fs.readFileSync(file, "utf8"));
    return { data: m.data, content: m.content };
  } catch (err) {
    console.warn(`[blog] skipped ${file}: front matter is not valid YAML (${(err as Error).message.split("\n")[0]})`);
    return null;
  }
}

/**
 * The URL slug: front matter `slug:` when set (so a file can be named e.g. pillar-… while
 * publishing at its final URL), else the file name. Lower-case letters, digits and hyphens.
 */
function slugOf(file: string, data: Record<string, unknown> | undefined): string {
  const fromFm = typeof data?.slug === "string" ? data.slug.trim().toLowerCase() : "";
  return /^[a-z0-9][a-z0-9-]*$/.test(fromFm) ? fromFm : file.replace(/\.md$/, "");
}

/** slug → file name, per kind (front matter `slug:` or the file name). */
const fileIndex: Partial<Record<ContentKind, Map<string, string>>> = {};
export function fileForSlug(kind: ContentKind, slug: string): string | null {
  if (!fileIndex[kind]) {
    const dir = DIRS[kind];
    const map = new Map<string, string>();
    if (fs.existsSync(dir)) {
      for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
        const fm = readFrontMatter(path.join(dir, file));
        map.set(slugOf(file, fm?.data), file);
      }
    }
    fileIndex[kind] = map;
  }
  const file = fileIndex[kind]!.get(path.basename(slug));
  return file ? path.join(DIRS[kind], file) : null;
}

function readAll(kind: ContentKind): BlogPostMeta[] {
  const dir = DIRS[kind];
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const fm = readFrontMatter(path.join(dir, file));
      const slug = slugOf(file, fm?.data);
      return fm ? toMeta(kind, slug, fm.data, fm.content) : null;
    })
    .filter((m): m is BlogPostMeta => m !== null)
    // Posts with an `order` value form the reading sequence (ascending);
    // unordered posts fall back to newest-first after them.
    .sort((a, b) => {
      if (a.order != null && b.order != null) return a.order - b.order;
      if (a.order != null) return -1;
      if (b.order != null) return 1;
      return a.date < b.date ? 1 : -1;
    });
}

export function getNewsletters(): BlogPostMeta[] {
  const all = readAll("newsletter");
  // Issue numbers: oldest first.
  [...all].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.slug.localeCompare(b.slug)))
    .forEach((n, i) => { n.issue = i + 1; });
  return all;
}

export function getBlogs(): BlogPostMeta[] {
  return readAll("blog");
}

/** The newsletters (the /blog index, api/posts and the series). */
export function getAllPosts(): BlogPostMeta[] {
  return getNewsletters();
}

/** Every article published at /{slug}: newsletters and blogs. */
export function getAllContentItems(): BlogPostMeta[] {
  return [...getNewsletters(), ...getBlogs()];
}

/** A product's retarget sequence: its newsletters by order, then date, then slug. */
export function newslettersForProduct(productId: string): BlogPostMeta[] {
  return getNewsletters()
    .filter((n) => n.product_id === productId)
    .sort((a, b) => {
      const ao = a.order ?? Infinity;
      const bo = b.order ?? Infinity;
      if (ao !== bo) return ao - bo;
      if (a.date !== b.date) return a.date < b.date ? -1 : 1;
      return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
    });
}

// A bare YouTube URL (WordPress embedded these as videos) becomes a responsive player. Linked
// text ("watch it [here](…)") stays a link.
const YT = /<a href="(https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})[^"]*)">\1<\/a>/g;
function embedYouTube(html: string): string {
  const player = (id: string) =>
    `</p><div class="not-prose my-8 aspect-video w-full overflow-hidden rounded-xl border border-zinc-300 dark:border-zinc-700"><iframe class="h-full w-full" src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube video" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p>`;
  return html.replace(YT, (_m, _url, id) => player(id)).replace(/<p>\s*<\/p>/g, "");
}

async function readItem(kind: ContentKind, slug: string): Promise<BlogPost | null> {
  const file = fileForSlug(kind, slug);
  if (!file || !fs.existsSync(file)) return null;
  let parsed: ReturnType<typeof matter>;
  try {
    parsed = matter(fs.readFileSync(file, "utf8"));
  } catch (err) {
    console.warn(`[blog] skipped ${file}: front matter is not valid YAML (${(err as Error).message.split("\n")[0]})`);
    return null;
  }
  const { data, content } = parsed;
  // gfm enables pipe tables (and strikethrough/autolinks); plain remark is
  // CommonMark-only and renders table markup as literal text.
  const processed = await remark().use(gfm).use(html).process(content);
  const issue = kind === "newsletter" ? getNewsletters().find((n) => n.slug === slug)?.issue : undefined;
  return { ...toMeta(kind, slug, data, content), issue, contentHtml: embedYouTube(processed.toString()) };
}

export function getNewsletter(slug: string) {
  return readItem("newsletter", slug);
}

export function getBlog(slug: string) {
  return readItem("blog", slug);
}

/**
 * Every published newsletter and blog must parse and carry what its page, card, preview and
 * sitemap need: title, description, a valid date, and a cover that exists in public/.
 * Drafts (content/drafts) are not checked. Called from app/[slug]/page.tsx, so a missing
 * field fails the build and the live site stays on the previous deployment.
 */
export function validateFrontMatter(): string[] {
  const errors: string[] = [];
  for (const kind of Object.keys(DIRS) as ContentKind[]) {
    const dir = DIRS[kind];
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const where = `${kind} ${file}`;
      let data: Record<string, unknown>;
      try {
        data = matter(fs.readFileSync(path.join(dir, file), "utf8")).data;
      } catch (err) {
        errors.push(`${where}: front matter is not valid YAML (${(err as Error).message.split("\n")[0]})`);
        continue;
      }
      for (const key of ["title", "description", "date", "cover"]) {
        const v = data[key];
        if (v == null || String(v).trim() === "") errors.push(`${where}: ${key} is required`);
      }
      if (data.date != null && String(data.date).trim() && Number.isNaN(new Date(String(data.date)).getTime()))
        errors.push(`${where}: date "${data.date}" is not a valid date`);
      const cover = typeof data.cover === "string" ? data.cover.trim() : "";
      if (cover && !/^https?:\/\//.test(cover) && !fs.existsSync(path.join(process.cwd(), "public", cover.replace(/^\//, ""))))
        errors.push(`${where}: cover ${cover} does not exist in public/`);
    }
  }
  return errors;
}

/** A newsletter or a blog by slug (slugs are unique across both; see validateSlugs). */
export async function getContentItem(slug: string): Promise<BlogPost | null> {
  return (await getNewsletter(slug)) ?? (await getBlog(slug));
}

/**
 * Root-level slugs must not collide with each other or with a top-level app/
 * folder (route groups, private folders and dynamic segments are ignored).
 */
export const getPost = getContentItem;

export function validateSlugs(): string[] {
  const errors: string[] = [];
  const appDir = path.join(process.cwd(), "app");
  const routes = new Set(
    fs.existsSync(appDir)
      ? fs
          .readdirSync(appDir, { withFileTypes: true })
          .filter((d) => d.isDirectory() && !/^[([_@]/.test(d.name))
          .map((d) => d.name)
      : []
  );
  const seen = new Map<string, ContentKind>();
  for (const item of getAllContentItems()) {
    const prev = seen.get(item.slug);
    if (prev) errors.push(`slug "${item.slug}" is both a ${prev} and a ${item.kind}`);
    seen.set(item.slug, item.kind);
    if (routes.has(item.slug)) errors.push(`${item.kind} slug "${item.slug}" collides with app/${item.slug}`);
  }
  return errors;
}
