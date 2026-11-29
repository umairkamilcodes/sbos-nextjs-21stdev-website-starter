"use client";

import { useState } from "react";

/**
 * Pushes form_submit_attempt with gtm_event: unsubscribe into dataLayer. On an
 * SBOS site, secondbrainos.js forwards it to SBOS, which marks the contact
 * unsubscribed. Without SBOS nothing listens: wire the event to your own
 * email platform, or remove this page.
 *
 * Email links carry the signed contact (`?c=<sbos_cid>&s=<sig>`), so no email
 * is shown or typed. Without them (opened by hand), the visitor types it.
 */
export function UnsubscribeForm({
  cid,
  sig,
  email: initial,
  productId,
}: {
  cid: string;
  sig: string;
  email: string;
  productId: string;
}) {
  const byContact = Boolean(cid && sig);
  const [email, setEmail] = useState(initial);
  const [done, setDone] = useState(false);

  if (done) return <p>You&apos;re unsubscribed. You won&apos;t get any more of these emails.</p>;

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
        w.dataLayer = w.dataLayer || [];
        w.dataLayer.push({
          event: "form_submit_attempt",
          form_id: "unsubscribe",
          form_data: {
            form_id: "unsubscribe",
            form_type: "nextjs",
            gtm_event: "unsubscribe",
            ...(byContact ? { sbos_cid: cid, unsubscribe_sig: sig } : { email: email.trim().toLowerCase() }),
            product_id: productId || undefined,
          },
        });
        setDone(true);
      }}
    >
      {byContact ? (
        <p className="text-sm">Stop all emails from this site to you.</p>
      ) : (
        <>
          <label className="text-sm" htmlFor="unsub-email">Email</label>
          <input
            id="unsub-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-md border px-3 py-2"
          />
        </>
      )}
      <button type="submit" className="rounded-md bg-foreground px-4 py-2 text-background">
        Unsubscribe me
      </button>
    </form>
  );
}
