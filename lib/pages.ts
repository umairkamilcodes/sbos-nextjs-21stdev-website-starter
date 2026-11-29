import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";
import { getCompanyDetails } from "@/lib/company";

/** Standalone pages written in markdown (content/pages/<name>.md): the legal pages. */
export async function getPage(name: string) {
  const file = path.join(process.cwd(), "content", "pages", `${name}.md`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  // {{company_*}} tokens are filled from getCompanyDetails, so the pages follow the account.
  const c = await getCompanyDetails();
  const siteUrl = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "";
  const tokens: Record<string, string> = {
    ...c,
    site_domain: siteUrl ? new URL(siteUrl).host.replace(/^www\./, "") : "this website",
    governing_law: process.env.LEGAL_GOVERNING_LAW || "the laws of the country where the company is registered, and its courts have jurisdiction",
  };
  const fill = (t: string) => t.replace(/\{\{(\w+)\}\}/g, (m, k) => tokens[k] ?? m);
  const filled = fill(content);
  const body = await remark().use(gfm).use(html).process(filled);
  return {
    title: fill(String(data.title ?? name)),
    description: fill(String(data.description ?? "")),
    updated: data.updated ? String(data.updated) : undefined,
    html: body.toString(),
  };
}
