import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { glob } from "glob";
import matter from "gray-matter";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";
import juice from "juice";

// Sync content: the site's products (content/products/*.md) to SBOS through syncSiteContent.
// SBOS then sends, from your domain:
//   - after every purchase: the product file's body (subject: `hook_subject`);
//   - when someone asks for the product on a lead form: the lead email, front matter
//     `lead_body` (markdown, subject `lead_subject`), else a short note linking to the
//     product's `sales_page`. Lead emails are marketing: they carry an unsubscribe link. Full replace on
// every run: products no longer in the repo are removed from SBOS.
// Later runs add campaigns, newsletters, blogs and posts (same service, more sections).
const { SYNCSITECONTENT_ENDPOINT_URL, SECONDBRAINOS_API_KEY, SITE_URL, DRY_RUN } = process.env;

const SITE = (SITE_URL || "").replace(/\/$/, "");
for (const [k, v] of Object.entries({ SECONDBRAINOS_API_KEY, SITE_URL, ...(DRY_RUN ? {} : { SYNCSITECONTENT_ENDPOINT_URL }) })) {
  if (!v) {
    console.error(`Missing required env var ${k}`);
    process.exit(1);
  }
}

// Deliberately plain (good for deliverability): a 600px column, readable type, no boxes,
// web fonts or background colours. Inlined with juice so every mail client keeps it.
const CSS = [
  "body{margin:0;padding:0;background:#ffffff}",
  ".wrap{max-width:600px;margin:0 auto;padding:16px;font-family:Arial,Helvetica,sans-serif;color:#111111}",
  "p,li{font-size:18px;line-height:1.6;margin:0 0 14px}",
  "ul,ol{padding-left:24px;margin:0 0 14px}",
  "h1{font-size:24px;margin:24px 0 10px}h2{font-size:22px;margin:22px 0 10px}h3{font-size:20px;margin:20px 0 10px}",
  "a{color:#c2410c}",
  "img{max-width:100%;height:auto;display:block;margin:12px auto}",
  "code,pre{font-family:'Courier New',Courier,monospace;font-size:14px;background:#f2f2f2;white-space:pre-wrap}",
  "hr{border:0;border-top:1px solid #dddddd;margin:24px 0}",
  "blockquote{margin:0 0 14px;padding-left:12px;border-left:3px solid #dddddd;color:#444444}",
].join("");

/** Site-relative links and images (/checkout?…, /uploads/…) become absolute for email. */
function absolutise(markdown) {
  return markdown.replace(/(\]\()\/(?!\/)/g, `$1${SITE}/`);
}

async function toEmailHtml(markdown) {
  const body = (await remark().use(gfm).use(html, { sanitize: false }).process(markdown)).toString();
  return juice(`<style>${CSS}</style><body><div class="wrap">${body}</div></body>`);
}

const list = (v) => (Array.isArray(v) ? v.map(String) : []);

/** Product picture for WhatsApp image and carousel messages: front matter `image`
 *  (a /path or https URL), else public/covers/<id>.(png|jpg|jpeg|webp); always absolute. */
function imageFor(id, explicit) {
  const abs = (p) => (/^https?:\/\//.test(p) ? p : `${SITE}${p.startsWith("/") ? "" : "/"}${p}`);
  if (typeof explicit === "string" && explicit.trim()) return abs(explicit.trim());
  for (const ext of ["png", "jpg", "jpeg", "webp"]) {
    if (existsSync(path.join("public", "covers", `${id}.${ext}`))) return abs(`/covers/${id}.${ext}`);
  }
  return "";
}

const files = (await glob("content/products/*.md")).sort();
const products = [];
for (const file of files) {
  const { data, content } = matter(await readFile(file, "utf8"));
  if (!data.id || !data.name || typeof data.price !== "number") {
    console.error(`${path.basename(file)}: id, name and numeric price are required`);
    process.exit(1);
  }
  const markdown = absolutise(content.trim());
  const salesPage = data.sales_page ? (String(data.sales_page).startsWith("/") ? `${SITE}${data.sales_page}` : String(data.sales_page)) : "";
  const leadBody = data.lead_body
    ? absolutise(String(data.lead_body).trim())
    : salesPage
      ? `Here's the page for **${data.name}** you asked about:\n\n[See ${data.name} →](${salesPage})`
      : "";
  // Postmark fills {{{ pm:unsubscribe }}} on the broadcast stream (one-click unsubscribe).
  const leadMarkdown = leadBody ? `${leadBody}\n\n---\n\nYou're getting this because you asked about it on ${new URL(SITE).host}. <a href="{{{ pm:unsubscribe }}}">Unsubscribe</a>` : "";
  products.push({
    id: String(data.id),
    name: String(data.name),
    price: data.price,
    currency: data.currency ? String(data.currency) : "usd",
    list_price: typeof data.list_price === "number" ? data.list_price : null,
    pitch: data.pitch ? String(data.pitch) : "",
    email_subject: data.hook_subject ? String(data.hook_subject) : "",
    email_markdown: markdown,
    email_html: markdown ? await toEmailHtml(markdown) : "",
    sales_page: salesPage.startsWith("https://") ? salesPage : "",
    image: imageFor(String(data.id), data.image),
    lead_subject: data.lead_subject ? String(data.lead_subject) : "",
    lead_markdown: leadMarkdown,
    lead_html: leadMarkdown ? await toEmailHtml(leadMarkdown) : "",
    upsell_ids: list(data.upsell_ids),
    includes: list(data.includes),
    blogs: list(data.blogs),
  });
}

const ids = new Set(products.map((p) => p.id));
const dangling = products.flatMap((p) => [...p.upsell_ids, ...p.includes].filter((r) => !ids.has(r)).map((r) => `${p.id} → ${r}`));
if (dangling.length) {
  console.error(`Unknown products referenced: ${dangling.join(", ")}`);
  process.exit(1);
}

console.log(`Products: ${products.length} (${products.filter((p) => p.email_html).length} with a post-purchase email, ${products.filter((p) => p.lead_html).length} with a lead email, ${products.filter((p) => p.image).length} with an image)`);
if (DRY_RUN) process.exit(0);

const res = await fetch(SYNCSITECONTENT_ENDPOINT_URL, {
  method: "POST",
  headers: { Authorization: `Bearer ${SECONDBRAINOS_API_KEY}`, "Content-Type": "application/json" },
  body: JSON.stringify({ products }),
});
const text = await res.text();
if (!res.ok) {
  console.error(`syncSiteContent ${res.status}: ${text.slice(0, 500)}`);
  process.exit(1);
}
console.log(`syncSiteContent: ${text}`);
