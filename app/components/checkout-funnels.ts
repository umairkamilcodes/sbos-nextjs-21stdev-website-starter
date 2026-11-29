import type { CheckoutOrder } from "@/components/blocks/checkout-form";
import { trackPurchase } from "@/lib/events_dispatch";
import { effectiveOwned, type IncludesMap } from "@/lib/ownership";

/**
 * Checkout funnels: which order bumps and which one-click upsell go with each
 * main product. Ids are SBOS product ids (listUserProducts), the same
 * catalogue the AI agent reads. Prices are not set here: the server always
 * charges the SBOS price.
 *
 * Link to a funnel with /checkout?product=<main product id>.
 */
export interface UpsellStep {
  id: string;
  headline: string;
  description: string;
  /** A downsell: shown only if the buyer declined the step before it. */
  downsell?: boolean;
}

export interface FunnelConfig {
  bumps: { id: string; headline?: string; description?: string }[];
  /** One-click upsells after checkout, in order. Each charges the card from the original checkout. */
  upsells: UpsellStep[];
}

export const DEFAULT_PRODUCT_ID = "ai-receptionist";

const ONBOARDING_CALL_BUMP = {
  id: "onboarding-call",
  headline: "Yes, add a 30-minute onboarding call",
  description: "We set it up together on a call, so it's working the same day.",
};

const WEBSITE_OPERATOR_STEP: UpsellStep = {
  id: "website-operator",
  headline: "Get a website your receptionist runs",
  description:
    "A website with your AI receptionist built in, and an agent that runs it: update your team, products and company details once and both the site and the receptionist change.",
};

export const CHECKOUT_FUNNELS: Record<string, FunnelConfig> = {
  "ai-receptionist": {
    bumps: [ONBOARDING_CALL_BUMP],
    upsells: [
      {
        id: "appointment-management",
        headline: "Let your receptionist manage appointments end to end",
        description:
          "It checks your availability, books, finds existing bookings, reschedules and cancels, all inside the chat.",
      },
      {
        id: "availability-booking",
        downsell: true,
        headline: "Or just availability and booking",
        description:
          "Your receptionist checks your real availability mid-chat and books appointments straight into your calendar.",
      },
      WEBSITE_OPERATOR_STEP,
    ],
  },
  "claude-code-starter": {
    bumps: [ONBOARDING_CALL_BUMP],
    upsells: [
      {
        id: "productivity-coach",
        headline: "Add the Productivity Coach",
        description:
          "Your Knowledge Work Coach captures what you do. The Productivity Coach reads it back: a daily progress file, weekly and monthly recaps, and the week's tasks in Todoist.",
      },
      {
        id: "clone-yourself",
        downsell: true,
        headline: "Or clone yourself first",
        description:
          "Turn the pages, posts and answers you have already written into knowledge your agent answers from.",
      },
      WEBSITE_OPERATOR_STEP,
    ],
  },
};

/**
 * The step to show after `step` (accepted or declined). -1 = done. Skips:
 * - a downsell after an accept (it is the cheaper alternative to the step before);
 * - any step the buyer already effectively owns from this checkout: the main
 *   product and accepted upsells, expanded by each product's `includes`.
 */
export function nextUpsellStep(
  funnel: FunnelConfig | undefined,
  step: number,
  accepted: boolean,
  bought: string[] = [],
  includes: IncludesMap = {}
): number {
  if (!funnel) return -1;
  const owned = effectiveOwned(bought, includes);
  let i = step + 1;
  if (accepted) while (i < funnel.upsells.length && funnel.upsells[i].downsell) i++;
  while (i < funnel.upsells.length && owned.has(funnel.upsells[i].id)) i++;
  return i < funnel.upsells.length ? i : -1;
}

// Session key for the buyer's email between checkout and upsell, so it never
// rides in a URL.
export const CHECKOUT_EMAIL_KEY = "sbos_checkout_email";

// The order being paid, saved just before confirming. Payment methods that
// redirect away (some banks and wallets) come back to /checkout/upsell, and
// the Purchase event is sent from there instead.
const PENDING_ORDER_KEY = "sbos_checkout_pending";

export function savePendingOrder(order: CheckoutOrder) {
  sessionStorage.setItem(PENDING_ORDER_KEY, JSON.stringify(order));
  sessionStorage.setItem(CHECKOUT_EMAIL_KEY, order.email);
}

export function readPendingOrder(paymentIntentId: string): CheckoutOrder | null {
  try {
    const order = JSON.parse(sessionStorage.getItem(PENDING_ORDER_KEY) || "null") as CheckoutOrder | null;
    return order?.paymentIntentId === paymentIntentId ? order : null;
  } catch {
    return null;
  }
}

/**
 * Sends the Purchase event once per payment, whichever page sees it first.
 * The values are re-read from Stripe (/api/checkout/verify), never trusted
 * from the browser. Purchases reach the CRM and the commerce handlers through
 * the site's tracking script: one path, one copy.
 */
export async function trackPurchaseOnce(paymentIntentId: string) {
  const key = `sbos_tracked_${paymentIntentId}`;
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, "1");
  try {
    const res = await fetch(`/api/checkout/verify?payment_intent=${encodeURIComponent(paymentIntentId)}`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      sessionStorage.removeItem(key);
      return;
    }
    trackPurchase(data);
  } catch {
    sessionStorage.removeItem(key);
  }
}
