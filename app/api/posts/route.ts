import { NextResponse } from "next/server";
import { getAllPosts } from "@/lib/blog";

/**
 * The blog index, for client components that cannot import lib/blog directly
 * (it reads the filesystem, so it is server-only).
 *
 * Posts are markdown in the repo, so this only changes on deploy.
 */
export function GET() {
  const posts = getAllPosts().map(({ slug, title, cover, date }) => ({
    slug,
    title,
    cover,
    date,
  }));

  return NextResponse.json({ ok: true, posts });
}
