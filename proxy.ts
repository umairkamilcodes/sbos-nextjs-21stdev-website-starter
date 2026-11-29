import { NextResponse, type NextRequest } from "next/server";

// One redirect, never two. Next's own trailing-slash redirect is off
// (skipTrailingSlashRedirect in next.config.ts), so this does both in a single 308:
// "www." (and any host in OLD_HOSTS) → the SITE_URL host, and "/path/" → "/path".
// Query strings carry over. Without SITE_URL only the trailing slash is handled.
const CANONICAL_HOST = (() => {
  try {
    return process.env.SITE_URL ? new URL(process.env.SITE_URL).host.toLowerCase() : "";
  } catch {
    return "";
  }
})();
// Extra old hosts pointing at this project, comma-separated (e.g. old.example.com).
const OLD_HOSTS = new Set(
  [CANONICAL_HOST && `www.${CANONICAL_HOST.replace(/^www\./, "")}`, ...(process.env.OLD_HOSTS || "").split(",")]
    .map((h) => (h || "").trim().toLowerCase())
    .filter((h) => h && h !== CANONICAL_HOST)
);

export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();
  const { pathname, search } = req.nextUrl;
  const wrongHost = OLD_HOSTS.has(host);
  const slashed = pathname.length > 1 && pathname.endsWith("/");
  let path = slashed ? pathname.replace(/\/+$/, "") || "/" : pathname;
  let query = search;

  // The list pages became static paths (2026-11-18): old ?category=, ?page=, ?view= and ?q=
  // links on /blog and /newsletter move to their path, in the same single redirect.
  const legacy = (path === "/blog" || path === "/newsletter") && search ? legacyListPath(path, req.nextUrl.searchParams) : null;
  if (legacy) [path, query] = legacy;

  if (!wrongHost && !slashed && !legacy) return NextResponse.next();
  const base = wrongHost ? `https://${CANONICAL_HOST}` : req.nextUrl.origin;
  return NextResponse.redirect(`${base}${path}${query}`, 308);
}

/** [path, query] for an old query-string list URL, or null if it has none of those params. */
function legacyListPath(basePath: string, params: URLSearchParams): [string, string] | null {
  const category = params.get("category");
  const page = Number(params.get("page")) || 1;
  const q = params.get("q")?.trim();
  if (!category && page === 1 && !q && params.get("view") !== "topics") return null;
  const rest = new URLSearchParams(params);
  for (const k of ["category", "page", "q", "view"]) rest.delete(k);
  if (q) {
    const s = new URLSearchParams(rest);
    s.set("q", q);
    if (category) s.set("category", category);
    if (page > 1) s.set("page", String(page));
    return [`${basePath}/search`, `?${s}`];
  }
  const tail = rest.toString() ? `?${rest}` : "";
  if (params.get("view") === "topics" && !category) return [`${basePath}/topics`, tail];
  const root = category ? `${basePath}/category/${encodeURIComponent(category)}` : basePath;
  return [page > 1 ? `${root}/page/${page}` : root, tail];
}


export const config = {
  // Not static assets or Next internals.
  matcher: ["/((?!_next/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
