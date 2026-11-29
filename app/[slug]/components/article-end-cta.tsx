"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmailCaptureForm } from "@/components/ui/email-capture-form";
import { leadSettled } from "@/lib/events_dispatch";

/**
 * One CTA at the end of a newsletter or blog (the starter's cta-3 frame): "Keep reading" (left)
 * goes to the next part in the series; "Get <product>" (right, primary) reveals the email form.
 * Submitting sends a lead (product_id, campaign_id, content_id = slug), which starts the preview
 * email and retarget sequence; after it, the sales-page link carries track_click.
 */
export default function ArticleEndCta({
  slug,
  part,
  total,
  next,
  product,
  campaignId,
}: {
  slug: string;
  part?: number;
  total?: number;
  next?: { slug: string; title: string };
  product?: { id: string; name: string; salesPage: string };
  campaignId?: string;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [done, setDone] = useState(false);

  // Arriving from the "Get the …" button at the top (#get) opens the form straight away.
  useEffect(() => {
    const open = () => { if (window.location.hash === "#get" && product) setFormOpen(true); };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [product]);

  if (!next && !product) return null;

  let salesHref = "";
  if (product) {
    const params = new URLSearchParams({ track_click: "true", content_id: slug, product_id: product.id });
    if (campaignId) params.set("campaign_id", campaignId);
    salesHref = `${product.salesPage}${product.salesPage.includes("?") ? "&" : "?"}${params}`;
  }

  const title = part != null && total ? `That was Part ${part} of ${total}.` : product ? `Ready for the ${product.name}?` : "Keep reading";
  const description = next ? `Next: ${next.title}` : product ? "Leave your email and I'll send the walkthrough." : "";

  return (
    <div id="get" className="relative mx-auto mt-16 flex scroll-mt-[40vh] w-full max-w-3xl flex-col justify-between gap-y-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,--theme(--color-foreground/.08),transparent)] px-4 py-8">
      {(["top-[-12.5px] left-[-11.5px]", "top-[-12.5px] right-[-11.5px]", "bottom-[-12.5px] left-[-11.5px]", "right-[-11.5px] bottom-[-12.5px]"] as const).map((pos) => (
        <PlusIcon key={pos} className={`absolute ${pos} z-1 hidden size-6 sm:block`} strokeWidth={1} />
      ))}
      <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l" />
      <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r" />

      <div className="space-y-1">
        <h2 className="text-center text-2xl font-bold">{title}</h2>
        {description && <p className="text-center text-muted-foreground">{description}</p>}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {next && !formOpen && !done && (
          <Button variant="outline" asChild>
            <a href={`/${next.slug}`}>Keep reading</a>
          </Button>
        )}
        {product && !formOpen && !done && (
          <Button onClick={() => setFormOpen(true)}>
            Get {product.name} <ArrowRightIcon className="ml-1 size-4" />
          </Button>
        )}
      </div>

      {product && formOpen && !done && (
        <div className="mx-auto w-full max-w-xl">
          <EmailCaptureForm
            source={`article-${slug}`}
            buttonText="Send It Now"
            layout="inline"
            context={{ product_id: product.id, campaign_id: campaignId, content_id: slug }}
            onSubmit={() => setDone(true)}
          />
        </div>
      )}

      {product && done && <RedirectNotice href={salesHref} name={product.name} />}
    </div>
  );
}

/** After the email: a 3-second bar in place of the form, then on to the product page. */
function RedirectNotice({ href, name }: { href: string; name: string }) {
  useEffect(() => {
    // On to the page once the lead is settled (its reply stored, its conversion sent),
    // and never before the notice has been readable.
    let cancelled = false;
    Promise.all([leadSettled(), new Promise((r) => setTimeout(r, 1500))]).then(() => {
      if (!cancelled) window.location.assign(href);
    });
    return () => { cancelled = true; };
  }, [href]);
  return (
    <div className="mx-auto w-full max-w-xl space-y-3 text-center" role="status" aria-live="polite">
      <p className="font-semibold">Thanks, check your inbox. Taking you to the {name}…</p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full origin-left bg-primary" style={{ animation: "m-grow 3s linear both" }} />
      </div>
      <a href={href} className="text-sm text-muted-foreground underline-offset-4 hover:underline">Go now</a>
    </div>
  );
}
