import { readAttribution } from './attribution';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

interface EmailSubmitData {
  name: string;
  email: string;
  source: string;
  // Newsletter lead forms: which product/campaign/newsletter the lead is for.
  product_id?: string;
  campaign_id?: string;
  content_id?: string;
}

export function trackEmailSubmit(data: EmailSubmitData): void {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: 'form_submit_attempt',
      form_id: data.source,
      form_data: {
        form_id: data.source,
        form_type: 'nextjs',
        gtm_event: 'nextjs_lead',
        ...readAttribution(),
        ...data,
      },
    });
  }
}

/**
 * Resolves when the lead just sent is settled: umami-handler.js has stored the signed
 * sbos_cid from its reply (window.sbosLeadReady), and, where GTM runs, the lead's
 * conversion event has been pushed. Call it right after trackEmailSubmit and redirect
 * only once it resolves, so the lead isn't cut off and the next page's click names the
 * person. Capped, so a slow or blocked request never holds the visitor.
 */
export async function leadSettled(gtmEvent = 'nextjs_lead', capMs = 5000): Promise<void> {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { sbosLeadReady?: Promise<void>; google_tag_manager?: unknown; dataLayer?: { event?: string }[] };
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  const from = Math.max(0, (w.dataLayer?.length ?? 1) - 1);
  const started = Date.now();
  // The handler loads lazily: without it there is nothing to wait for beyond a short grace.
  await Promise.race([w.sbosLeadReady ?? wait(1500), wait(capMs)]);
  if (w.google_tag_manager && w.dataLayer) {
    const fired = () => w.dataLayer!.slice(from).some((e) => e?.event === `${gtmEvent}_success` || e?.event === `${gtmEvent}_failure`);
    while (!fired() && Date.now() - started < capMs) await wait(100);
    await wait(200); // let the tag send its hit
  }
}

interface PurchaseData {
  email: string;
  name?: string;
  paymentIntentId: string;
  productIds: string[];
  amount: number; // in currency units, e.g. 98 for $98
  currency: string;
  step: 'checkout' | 'upsell';
  campaignId?: string;
}

// gtm_event=purchase makes umami-handler.js classify this as a Purchase (a
// form_type of 'nextjs' would always be a Lead), so the CRM score and the
// Conversion Tracking tier see real revenue.
export function trackPurchase(data: PurchaseData): void {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: 'form_submit_attempt',
      form_id: `stripe-${data.step}`,
      form_data: {
        form_id: `stripe-${data.step}`,
        form_type: 'nextjs-checkout',
        gtm_event: 'purchase',
        ...readAttribution(),
        ...(data.campaignId ? { campaign_id: data.campaignId } : {}),
        funnel_step: data.step,
        email: data.email,
        ...(data.name ? { name: data.name } : {}),
        transaction_id: data.paymentIntentId,
        product_ids: data.productIds.join(','),
        value: { amount: data.amount, currency: data.currency.toUpperCase() },
      },
    });
  }
}

/**
 * The email typed at checkout is begin_checkout (GA4's name; GTM maps it to
 * Meta InitiateCheckout). The commerce handler schedules the abandoned-cart
 * retarget. Sent once per email per page view. `value` is the displayed total
 * (reporting only; the server sets the charge).
 */
const sentCheckoutLeads = new Set<string>();
export function trackBeginCheckout(email: string, productId: string, amount?: number, currency?: string, name?: string): void {
  const clean = email.trim().toLowerCase();
  if (typeof window === 'undefined' || !window.dataLayer || sentCheckoutLeads.has(clean)) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return;
  sentCheckoutLeads.add(clean);
  window.dataLayer.push({
    event: 'form_submit_attempt',
    form_id: 'checkout-email',
    form_data: {
      form_id: 'checkout-email',
      form_type: 'nextjs',
      gtm_event: 'begin_checkout',
      page_type: 'checkout',
      product_id: productId,
      ...(amount !== undefined ? { value: { amount, currency: (currency || 'usd').toUpperCase() } } : {}),
      email: clean,
      ...(name?.trim() ? { name: name.trim() } : {}),
      ...readAttribution(),
    },
  });
}
