/**
 * In-memory store shared by the webhook demo's receiver and reader routes.
 *
 * Fine for the demo (single dev process / warm serverless instance). Rows are
 * capped and reset on cold start — this is a showcase of the data flow, not a
 * database. On serverless, a POST landing on one instance may not be visible
 * to a GET served by another.
 */

export interface WebhookRow {
  received_at: string;
  [key: string]: unknown;
}

const MAX_ROWS = 20;

const globalStore = globalThis as unknown as { __webhookRows?: WebhookRow[] };
const rows = (globalStore.__webhookRows ??= []);

/** Unwraps common envelopes like {"data": {...}} before storing. */
export function addRow(payload: Record<string, unknown>): number {
  const data =
    payload && typeof payload.data === "object" && payload.data !== null
      ? (payload.data as Record<string, unknown>)
      : payload;

  rows.unshift({ ...data, received_at: new Date().toISOString() });
  if (rows.length > MAX_ROWS) rows.length = MAX_ROWS;
  return rows.length;
}

export function getRows(): WebhookRow[] {
  return rows;
}
