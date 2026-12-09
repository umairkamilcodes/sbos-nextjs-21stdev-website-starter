/**
 * Client-side attribution for the Stripe payment's metadata: read only.
 *
 * umami-handler.js is the only writer of these keys (it runs on every page, applies
 * the arrival rule: a tracked link replaces the saved touch as a whole, sbos_cid kept,
 * and stores click ids with advertising consent). This file only reads them, so the
 * rule lives in one place. A value in the current URL wins, for a checkout link that
 * carries its own campaign.
 */
// Storage key per field, as umami-handler.js names them.
const STORED: Record<string, string> = {
  campaign_id: "sbos_campaign_id",
  sbos_post: "sbos_sbos_post",
  sbos_cid: "sbos_cid",
};

// Ad click ids, stored as sbos_<id> plus sbos_<id>_ts (first seen).
const CLICK_ID_KEYS = ["fbclid", "gclid", "gbraid", "wbraid", "ttclid"] as const;

export function readAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const [k, storageKey] of Object.entries(STORED)) {
    const fromUrl = params.get(k);
    if (fromUrl) {
      out[k] = fromUrl;
      continue;
    }
    try {
      const v = localStorage.getItem(storageKey);
      if (v) out[k] = v;
    } catch {
      /* storage blocked */
    }
  }
  try {
    for (const k of CLICK_ID_KEYS) {
      const v = localStorage.getItem(`sbos_${k}`);
      if (v) {
        out[k] = v;
        const ts = localStorage.getItem(`sbos_${k}_ts`);
        if (ts) out[`${k}_ts`] = ts;
      }
    }
  } catch {
    /* storage blocked */
  }
  return out;
}
