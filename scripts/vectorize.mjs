import { readFile } from "node:fs/promises";
import path from "node:path";
import { glob } from "glob";

// Your website agent's knowledge, through SBOS. The collection is never named here:
// addToMyKnowledge writes to the knowledge base of the SBOS account behind SECONDBRAINOS_API_KEY,
// and splits + embeds on the server. Every run clears the knowledge base (deleteMyKnowledge
// delete_all) and adds every page again, each as one document identified by its URL (file_link).
const {
  ADDTOMYKNOWLEDGE_ENDPOINT_URL: ADD_URL,
  DELETEMYKNOWLEDGE_ENDPOINT_URL: DELETE_URL,
  LISTUSERPRODUCTS_ENDPOINT_URL,
  GETUSERCOMPANYDETAILS_ENDPOINT_URL,
  SECONDBRAINOS_API_KEY,
  SITE_URL,
} = process.env;

const SITE = (SITE_URL || "").replace(/\/$/, "");
const CONTENT_GLOBS = ["content/blog/*.md", "content/newsletters/*.md"];
const CONCURRENCY = 4;

for (const [k, v] of Object.entries({ ADD_URL, DELETE_URL, SECONDBRAINOS_API_KEY, SITE_URL })) {
  if (!v) {
    console.error(`Missing required env var for ${k}`);
    process.exit(1);
  }
}

async function sbos(url, body, label) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${SECONDBRAINOS_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    if (res.ok) return text ? JSON.parse(text) : {};
    if (res.status < 500 || attempt === 3) throw new Error(`${label} ${res.status}: ${text.slice(0, 300)}`);
    await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
  }
}

function stripFrontMatter(text) {
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) return text;
  const match = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  return match ? text.slice(match[0].length) : text;
}

// WordPress shortcodes ([fluentform id="14"], [ukml_testimonial button_url="..."], [/caption])
// render as forms/widgets on the site, so their raw syntax is noise in embeddings. Only tags
// with key=value attributes or closing tags are removed; enclosed text and markdown links stay.
const SHORTCODE_REGEX =
  /\[(?:\/[A-Za-z][\w-]*|[A-Za-z][\w-]*(?:\s+[\w-]+=(?:"[^"]*"|'[^']*'|[^\s\]]+))+)\](?![(\[:])/g;

function stripShortcodes(text) {
  return text.replace(SHORTCODE_REGEX, "").replace(/[ \t]+$/gm, "");
}

async function fetchProductsChunk() {
  if (!LISTUSERPRODUCTS_ENDPOINT_URL || !SECONDBRAINOS_API_KEY) {
    console.warn("LISTUSERPRODUCTS_ENDPOINT_URL or SECONDBRAINOS_API_KEY not set; skipping products chunk");
    return null;
  }

  const MAX_ATTEMPTS = 3;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(LISTUSERPRODUCTS_ENDPOINT_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${SECONDBRAINOS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: "{}",
      });
      const text = await res.text();
      if (!res.ok) {
        throw new Error(`listUserProducts ${res.status}: ${text}`);
      }
      const data = JSON.parse(text);
      const products = data.products || [];
      if (products.length === 0) {
        console.warn("listUserProducts returned 0 products; skipping products chunk");
        return null;
      }
      const prefixed = products.map((p) =>
        Object.fromEntries(
          Object.entries(p).map(([k, v]) => [`product_service_${k}`, v]),
        ),
      );
      const content = "```json\n" + JSON.stringify(prefixed) + "\n```";
      console.log(`Fetched ${products.length} products as a single chunk`);
      return { link: `${SITE}/knowledge/products`, title: "Products and services", text: content };
    } catch (err) {
      console.error(`listUserProducts attempt ${attempt}/${MAX_ATTEMPTS} failed: ${err.message}`);
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
      }
    }
  }
  console.error("listUserProducts failed after max attempts; proceeding without products chunk");
  return null;
}

async function fetchCompanyDetailsChunk() {
  if (!GETUSERCOMPANYDETAILS_ENDPOINT_URL || !SECONDBRAINOS_API_KEY) {
    console.warn("GETUSERCOMPANYDETAILS_ENDPOINT_URL or SECONDBRAINOS_API_KEY not set; skipping company details chunk");
    return null;
  }

  const MAX_ATTEMPTS = 3;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch(GETUSERCOMPANYDETAILS_ENDPOINT_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${SECONDBRAINOS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: "{}",
      });
      const text = await res.text();
      if (!res.ok) {
        throw new Error(`getUserCompanyDetails ${res.status}: ${text}`);
      }
      const data = JSON.parse(text);
      const content = [
        `### ${data.company_name || "Company"} contact details`,
        "",
        `Company Name: ${data.company_name || ""}`,
        `Company Address: ${data.company_address || ""}`,
        ...(data.company_phone ? [`Phone: ${data.company_phone}`] : []),
      ].join("\n");
      console.log("Fetched company details as a single chunk");
      return { link: `${SITE}/knowledge/company`, title: "Company and contact details", text: content };
    } catch (err) {
      console.error(`getUserCompanyDetails attempt ${attempt}/${MAX_ATTEMPTS} failed: ${err.message}`);
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, 1000 * Math.pow(2, attempt)));
      }
    }
  }
  console.error("getUserCompanyDetails failed after max attempts; proceeding without company details chunk");
  return null;
}

// The URL slug: front matter `slug:` when set, else the file name (same rule as lib/blog.ts).
function slugOf(file, raw) {
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || "";
  const s = fm.match(/^slug:\s*["']?([a-z0-9][a-z0-9-]*)["']?\s*$/m)?.[1];
  return s || path.basename(file, ".md");
}

async function loadPage(file) {
  const raw = await readFile(file, "utf-8");
  const title = raw.match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1] || path.basename(file, ".md");
  const text = stripShortcodes(stripFrontMatter(raw)).trim();
  return { link: `${SITE}/${slugOf(file, raw)}`, title, text };
}

async function add(doc) {
  const r = await sbos(ADD_URL, { event_type: "note", content: doc.title, description: doc.text, file_link: doc.link, labels: ["site"], skip_notion: true }, `add ${doc.link}`);
  const status = r?.result?.vector_status;
  if (status && status !== "success") throw new Error(`add ${doc.link}: vector_status=${status} ${r.result.vector_error || ""}`);
}

async function pool(items, fn) {
  const errors = [];
  let i = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (i < items.length) {
      const item = items[i++];
      try { await fn(item); } catch (e) { errors.push(e.message); console.error(e.message); }
    }
  }));
  return errors;
}

async function main() {
  const start = Date.now();
  const r = await sbos(DELETE_URL, { delete_all: true, confirm: "DELETE ALL" }, "deleteMyKnowledge delete_all");
  console.log(`Cleared knowledge base: ${r.deleted_count} vectors`);

  const files = (await glob(CONTENT_GLOBS, { nodir: true })).sort();
  const docs = [];
  for (const f of files) {
    const d = await loadPage(f);
    if (d.text) docs.push(d);
  }
  for (const d of [await fetchProductsChunk(), await fetchCompanyDetailsChunk()]) if (d) docs.push(d);
  console.log(`${files.length} pages, ${docs.length} documents to add`);

  const errors = await pool(docs, async (d) => { await add(d); console.log(`added ${d.link}`); });
  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`Done: ${docs.length - errors.length}/${docs.length} documents added, ${errors.length} errors, ${elapsed}s`);
  if (errors.length) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
