import { NextResponse } from "next/server";

/**
 * Returns the star count for a public GitHub repo. Unauthenticated calls are
 * rate-limited to 60/hr per IP, so the response is cached for an hour and the
 * button falls back to hiding the count rather than showing a stale number.
 * Set GITHUB_REPO to "owner/name"; GITHUB_TOKEN is optional and only raises
 * the rate limit.
 */
const REPO = process.env.GITHUB_REPO || "";

export async function GET() {
  if (!REPO) {
    return NextResponse.json({ success: false, error: "GITHUB_REPO not configured" }, { status: 502 });
  }

  const token = process.env.GITHUB_TOKEN || "";

  try {
    const response = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { success: false, error: `GitHub ${response.status}` },
        { status: 502 }
      );
    }

    const data = await response.json();
    return NextResponse.json({ success: true, stars: data.stargazers_count ?? 0 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Fetch failed" },
      { status: 502 }
    );
  }
}
