"use client";

import Script from "next/script";

/**
 * Tally form embeds. form-handler.js (loaded via secondbrainos.js) listens
 * for Tally.FormSubmitted postMessages from these iframes and pushes to
 * dataLayer, where umami-handler classifies them:
 *   - a submission without a PAYMENT field  → Lead goal
 *   - a submission with a PAYMENT field     → Purchase goal
 * Replace the form IDs with your own Tally forms to test all four types
 * (contact/lead, newsletter, payment, booking-request).
 */
const LEAD_FORM_ID = "REPLACE_WITH_TALLY_LEAD_FORM_ID";
const PAYMENT_FORM_ID = "REPLACE_WITH_TALLY_PAYMENT_FORM_ID";

function TallyEmbed({ formId, title }: { formId: string; title: string }) {
  return (
    <iframe
      data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=0&transparentBackground=1&dynamicHeight=1`}
      loading="lazy"
      width="100%"
      height="400"
      frameBorder="0"
      title={title}
    />
  );
}

export default function TallyEmbedsWrapper() {
  return (
    <>
      <Script src="https://tally.so/widgets/embed.js" strategy="lazyOnload" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="rounded-xl border p-6">
          <h3 className="mb-4 font-semibold">Lead form → Lead goal</h3>
          <TallyEmbed formId={LEAD_FORM_ID} title="Lead form" />
        </div>
        <div className="rounded-xl border p-6">
          <h3 className="mb-4 font-semibold">Payment form → Purchase goal</h3>
          <TallyEmbed formId={PAYMENT_FORM_ID} title="Payment form" />
        </div>
      </div>
    </>
  );
}
