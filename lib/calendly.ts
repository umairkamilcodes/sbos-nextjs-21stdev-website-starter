import { getUserDataFromCookie } from "@/lib/user-data-cookie";

export interface CalendlySDK {
  initInlineWidget: (opts: { url: string; parentElement: Element }) => void;
}

export const CALENDLY_SCRIPT_URL =
  "https://assets.calendly.com/assets/external/widget.js";

/**
 * Whether a booking link can be embedded with Calendly's SDK.
 *
 * `initInlineWidget` parses the URL to resolve an event type, so it only
 * works for calendly.com. A `calendar_link` may point elsewhere — a
 * self-hosted booking page, another scheduler — and those must be rendered
 * as a plain iframe instead of handed to the SDK.
 */
export function isCalendlyUrl(url: string): boolean {
  if (!url) return false;
  try {
    const { hostname } = new URL(url);
    return hostname === "calendly.com" || hostname.endsWith(".calendly.com");
  } catch {
    return false;
  }
}

/**
 * Build a Calendly embed URL with consistent styling and user pre-fill.
 *
 * - Applies brand colours and hides default Calendly chrome.
 * - Pre-fills name/email from the `user_data` cookie when available.
 *   Uses manual `encodeURIComponent` appending (not `URLSearchParams.set`)
 *   because Calendly expects `%20` for spaces, not `+`.
 */
export function buildCalendlyUrl(baseUrl: string): string {
  if (!baseUrl) return "";

  // calendar_link is hand-entered in the dashboard; a scheme-less paste like
  // "cal.example.com/me" must degrade to "no booking widget", not throw
  // mid-render and take the whole page down.
  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    return "";
  }

  // Styling params below are Calendly-specific; on any other host they would
  // be meaningless query noise. Still pre-fill name/email, which most
  // booking pages accept.
  if (!isCalendlyUrl(baseUrl)) {
    const userData = getUserDataFromCookie();
    let plainUrl = url.toString();
    const separator = plainUrl.includes("?") ? "&" : "?";
    const parts: string[] = [];
    if (userData?.name) parts.push(`name=${encodeURIComponent(userData.name)}`);
    if (userData?.email) parts.push(`email=${encodeURIComponent(userData.email)}`);
    if (parts.length) plainUrl += separator + parts.join("&");
    return plainUrl;
  }

  url.searchParams.set("background_color", "FFFFFF");
  url.searchParams.set("primary_color", "3b82f6");
  url.searchParams.set("text_color", "0a0a0b");
  url.searchParams.set("hide_event_type_details", "1");
  url.searchParams.set("hide_gdpr_banner", "1");
  url.searchParams.set("hide_landing_page_details", "1");

  const userData = getUserDataFromCookie();
  let finalUrl = url.toString();

  if (userData?.name) {
    finalUrl += `&name=${encodeURIComponent(userData.name)}`;
  }
  if (userData?.email) {
    finalUrl += `&email=${encodeURIComponent(userData.email)}`;
  }

  // The visitor's SBOS contact (sbos_cid, saved by the tracking script when they
  // arrived from a link your agent sent): Calendly returns UTM values in its webhook,
  // so the booking lands on the same CRM contact as the chat.
  // The id travels with its signature ("<sbos_cid>.<sbos_sig>"): anyone can put a contact
  // id on a Calendly link, so SBOS uses it only when the signature is valid.
  const signed = savedSignedSbosCid();
  if (signed) {
    finalUrl += `&utm_source=sbos_site&utm_content=${encodeURIComponent(signed)}`;
  }

  return finalUrl;
}

/** "<account>-<contact>.<signature>" saved by the SBOS tracking script, if any (browser only). */
function savedSignedSbosCid(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const cid = window.localStorage.getItem("sbos_cid");
    const [signedCid, sig] = (window.localStorage.getItem("sbos_sig") || "").split(":");
    if (!cid || !/^\d+-\d+$/.test(cid) || signedCid !== cid || !/^[A-Za-z0-9_-]{22}$/.test(sig || "")) return null;
    return `${cid}.${sig}`;
  } catch {
    return null;
  }
}
