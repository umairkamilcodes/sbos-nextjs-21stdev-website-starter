import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { load as loadYaml } from "js-yaml";

/**
 * Products, campaigns and social posts as files in the repo
 * (content/products/*.md, content/campaigns/*.yaml, content/posts/*.md). Newsletters
 * (content/newsletters) and blogs (content/blog) live in lib/blog. These are the source of truth for the commerce
 * handlers; they ship with the deployment, so no Redis read is needed.
 */
const ROOT = path.join(process.cwd(), "content");

export interface ContentProduct {
  id: string;
  name: string;
  price: number;
  list_price?: number;
  currency: string;
  sales_page?: string;
  hook_subject?: string;
  pitch?: string; // one-paragraph upsell email copy
  upsell_ids?: string[];
  blogs?: string[]; // post-purchase fulfillment sequence (content/blog slugs), in order
  includes?: string[]; // products a buyer of this one also has (e.g. appointment-management includes availability-booking)
  fulfillment?: { entity: string; id: string };
  legacy_ids?: string[];
  body: string;
}

export type CampaignRole = "entry" | "bump" | "upsell";

export interface ContentCampaign {
  id: string;
  name: string;
  /** One paragraph shown at the top of the campaign's topic page (/newsletter?category=<id>). */
  description?: string;
  keyword?: string;
  items: { product: string; role: CampaignRole }[];
  // Newsletters and posts are derived: the files whose campaign_id is this campaign.
  /**
   * Comment → DM through Zernio, one automation per post of this campaign
   * (toggled from the local /ops). Settings not given here are copied from
   * `template_automation_id` (an existing Zernio automation: follow gate,
   * audience, delays, replies, repeat policy).
   */
  comment_to_dm?: {
    enabled: boolean;
    /** Which engine runs it: SBOS (chatkit comment_to_dm.py, via Redis) or Zernio automations. Default zernio. */
    provider?: "sbos" | "zernio";
    keywords?: string[]; // default [keyword]
    button_title?: string; // 20 chars max (Zernio: the link button; SBOS: the follow-gate button)
    // SBOS provider: the copy, read by chatkit. {username} is the commenter's handle.
    opening_text?: string; // private reply under the follow-gate button
    follow_gate?: boolean; // default true
    not_following_text?: string; // {account} = account_username
    account_username?: string; // the Instagram account, for "Follow @…" and the profile button
    link_text?: string; // DM that carries the link
    link_button_title?: string; // 20 chars max
    public_replies?: string[]; // one is picked per comment
    // Zernio provider (legacy).
    account_id?: string; // Zernio Instagram account
    template_automation_id?: string;
    dm_message?: string;
    click_tag?: string;
  };
}

/** A published social post or ad (body = script / transcript). `id` is the `sbos_post` link param. */
export interface ContentPost {
  id: string;
  campaign_id: string;
  product_id?: string;
  page?: string; // where the DM link goes: a path (/<slug>) or "/" — defaults to the product's sales page
  platform?: string; // instagram | facebook | …
  paid?: boolean; // true for an ad or a boosted post (organic vs paid in reports)
  platform_post_ids?: string[];
  keyword?: string;
  permalink?: string;
  published?: string;
  body: string;
}

function readDir(dir: string, ext: string[]): string[] {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => ext.some((e) => f.endsWith(e)))
    .map((f) => path.join(full, f));
}

let productCache: ContentProduct[] | null = null;
let campaignCache: ContentCampaign[] | null = null;
let postCache: ContentPost[] | null = null;

export function getSocialPosts(): ContentPost[] {
  if (postCache) return postCache;
  postCache = readDir("posts", [".md"]).map((file) => {
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    if (!data.id || !data.campaign_id) {
      throw new Error(`${path.basename(file)}: id and campaign_id are required`);
    }
    return { ...data, id: String(data.id), body: content.trim() } as ContentPost;
  });
  return postCache;
}

/** By sbos_post id, or by a platform post id (comment webhooks know only that). */
export function getSocialPost(id: string | undefined | null): ContentPost | undefined {
  if (!id) return undefined;
  return getSocialPosts().find((p) => p.id === id || p.platform_post_ids?.map(String).includes(id));
}

/** The DM link for a post: page + track_click + sbos_post (+ sbos_cid when known). */
export function dmLinkFor(post: ContentPost, siteUrl: string, sbosCid?: string): string {
  const page = post.page || getProduct(post.product_id)?.sales_page || "/";
  const url = new URL(page, siteUrl);
  url.searchParams.set("track_click", "true");
  url.searchParams.set("sbos_post", post.id);
  if (sbosCid) url.searchParams.set("sbos_cid", sbosCid);
  return url.toString();
}

export function getProducts(): ContentProduct[] {
  if (productCache) return productCache;
  productCache = readDir("products", [".md"]).map((file) => {
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    if (!data.id || !data.name || typeof data.price !== "number") {
      throw new Error(`${path.basename(file)}: id, name and numeric price are required`);
    }
    return { currency: "usd", ...data, body: content.trim() } as ContentProduct;
  });
  return productCache;
}

export function getCampaigns(): ContentCampaign[] {
  if (campaignCache) return campaignCache;
  campaignCache = readDir("campaigns", [".yaml", ".yml"]).map((file) => {
    const data = loadYaml(fs.readFileSync(file, "utf8")) as ContentCampaign;
    if (!data?.id || !Array.isArray(data.items)) {
      throw new Error(`${path.basename(file)}: id and items are required`);
    }
    return data;
  });
  return campaignCache;
}

export function getProduct(id: string | undefined | null): ContentProduct | undefined {
  if (!id) return undefined;
  return getProducts().find((p) => p.id === id || p.legacy_ids?.includes(id));
}

export function getCampaign(id: string | undefined | null): ContentCampaign | undefined {
  if (!id) return undefined;
  return getCampaigns().find((c) => c.id === id);
}

/** Campaign priority: explicit id → first campaign containing the product. */
export function resolveCampaign(campaignId: string | undefined, productId: string) {
  return (
    getCampaign(campaignId) ??
    getCampaigns().find((c) => c.items.some((i) => i.product === productId))
  );
}

/** Upsells in campaign order, falling back to the product's own upsell_ids. */
export function upsellsFor(productId: string, campaign?: ContentCampaign): string[] {
  const fromCampaign = campaign?.items.filter((i) => i.role === "upsell").map((i) => i.product) ?? [];
  const ids = fromCampaign.length ? fromCampaign : getProduct(productId)?.upsell_ids ?? [];
  return ids.filter((id) => id !== productId);
}

/** Fails loudly on a dangling reference, so a typo breaks the build, not a send. */
export function validateContent(
  newsletters: { slug: string; product_id?: string; campaign_id?: string }[],
  blogSlugs: string[]
): string[] {
  const errors: string[] = [];
  const ids = new Set(getProducts().map((p) => p.id));
  for (const p of getProducts()) {
    for (const u of p.upsell_ids ?? []) if (!ids.has(u)) errors.push(`product ${p.id}: unknown upsell ${u}`);
    for (const inc of p.includes ?? []) if (!ids.has(inc)) errors.push(`product ${p.id}: unknown include ${inc}`);
    for (const b of p.blogs ?? []) if (!blogSlugs.includes(b)) errors.push(`product ${p.id}: unknown blog ${b}`);
  }
  for (const c of getCampaigns()) {
    for (const i of c.items) if (!ids.has(i.product)) errors.push(`campaign ${c.id}: unknown product ${i.product}`);
  }
  for (const n of newsletters) {
    if (n.product_id && !getProduct(n.product_id)) errors.push(`newsletter ${n.slug}: unknown product ${n.product_id}`);
    if (n.campaign_id && !getCampaign(n.campaign_id)) errors.push(`newsletter ${n.slug}: unknown campaign ${n.campaign_id}`);
  }
  for (const s of getSocialPosts()) {
    if (!getCampaign(s.campaign_id)) errors.push(`post ${s.id}: unknown campaign ${s.campaign_id}`);
    if (s.product_id && !ids.has(s.product_id)) errors.push(`post ${s.id}: unknown product ${s.product_id}`);
  }
  return errors;
}

/** product id → its `includes`, for effectiveOwned() (lib/ownership.ts). */
export function getIncludesMap(): Record<string, string[]> {
  return Object.fromEntries(getProducts().map((p) => [p.id, p.includes ?? []]));
}
