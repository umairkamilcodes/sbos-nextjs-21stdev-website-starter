import { getAllContentItems } from "@/lib/blog";

const AUTHOR = process.env.NEXT_PUBLIC_SITE_AUTHOR || "Second Brain OS";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://example.com";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Built at deploy time like the list pages: the feed only changes on a content push.
export const dynamic = "force-static";

// RSS 2.0: the latest 30 newsletters and blogs, newest first .
export function GET() {
  const items = [...getAllContentItems()]
    .filter((i) => i.date)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, 30);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(AUTHOR)}</title>
<link>${SITE}</link>
<description>Newsletters and blogs by ${esc(AUTHOR)}</description>
<language>en-gb</language>
<atom:link href="${SITE}/feed" rel="self" type="application/rss+xml"/>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${SITE}/${i.slug}</link>
<guid isPermaLink="true">${SITE}/${i.slug}</guid>
<pubDate>${new Date(i.date).toUTCString()}</pubDate>
<category>${i.kind === "newsletter" ? "Newsletter" : "Blog"}</category>
${i.description ? `<description>${esc(i.description)}</description>` : ""}
</item>`,
  )
  .join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
