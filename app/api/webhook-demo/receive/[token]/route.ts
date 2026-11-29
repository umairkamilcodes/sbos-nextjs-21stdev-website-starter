import { NextResponse } from "next/server";
import { addRow } from "@/lib/webhook-demo-store";

export const dynamic = "force-dynamic";

/**
 * The receiver SBOS forwards captured data to.
 *
 * The path carries a secret segment (WEBHOOK_DEMO_TOKEN) so the endpoint is
 * not guessable — anyone who found a bare /api/webhook-demo could otherwise
 * post arbitrary rows into the demo table. The token is deliberately NOT a
 * NEXT_PUBLIC_ var: it stays server-side and never ships to the browser. The
 * table reads through /api/webhook-demo, which exposes no secret.
 *
 * Point SBOS at it with updateUserDataWebhook:
 *   https://<your-domain>/api/webhook-demo/receive/<WEBHOOK_DEMO_TOKEN>
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const expected = process.env.WEBHOOK_DEMO_TOKEN;

  if (!expected) {
    return NextResponse.json(
      { ok: false, error: "Server configuration error" },
      { status: 500 }
    );
  }

  // Length-independent comparison is unnecessary here (the token is not a
  // credential guarding user data), but a plain mismatch must 404 rather than
  // 401 so the route is indistinguishable from a nonexistent one.
  if (token !== expected) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  return NextResponse.json({ ok: true, rows: addRow(payload) });
}
