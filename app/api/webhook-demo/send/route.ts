import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Proxies the demo form to SBOS postToMyDataWebhook — the same tool the AI
// agent calls when it captures a lead. SBOS then forwards the payload to the
// user's configured data webhook (this site's /api/webhook-demo receiver).
export async function POST(request: Request) {
  const endpointUrl = process.env.posttomywebhook_endpoint_url;
  const apiKey = process.env.SECONDBRAINOS_API_KEY;

  if (!endpointUrl || !apiKey) {
    return NextResponse.json(
      { ok: false, error: "Server configuration error" },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  try {
    const response = await fetch(endpointUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok) {
      return NextResponse.json(
        { ok: false, error: data.error || "Webhook call failed" },
        { status: response.status }
      );
    }
    return NextResponse.json({ ok: true, result: data });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to reach Second Brain OS" },
      { status: 502 }
    );
  }
}
