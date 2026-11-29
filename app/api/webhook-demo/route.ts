import { NextResponse } from "next/server";
import { getRows } from "@/lib/webhook-demo-store";

export const dynamic = "force-dynamic";

/**
 * Read side of the webhook demo: the table polls this to display what has
 * arrived. Public and read-only — writes go to the secret receiver at
 * /api/webhook-demo/receive/[token], so nothing here exposes the token.
 */
export async function GET() {
  return NextResponse.json({ ok: true, rows: getRows() });
}
