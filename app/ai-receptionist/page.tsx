import Link from "next/link";
import { getProduct } from "@/lib/content";

export const metadata = {
  title: "AI Receptionist Quick Start — Second Brain OS",
  description: "An AI receptionist on WhatsApp, Instagram, Telegram and your website in under 30 minutes. One-time price, no subscription.",
};

const PRODUCT_ID = "ai-receptionist";

const POINTS = [
  { title: "Answers in seconds, at 9pm too", body: "Every message on WhatsApp, Instagram, Telegram and your website gets a reply while the lead is still looking at their phone." },
  { title: "Knows your business", body: "It answers from your own services, prices and FAQs, and hands the conversation to you when it should." },
  { title: "Every conversation in one CRM", body: "Contacts, messages and where they came from land in one inbox, so nothing is lost between channels." },
  { title: "Pay once, use credits", body: "No monthly subscription. You pay for the setup once and top up credits only for the messages you actually get." },
];

// Short sales page for the AI for Sales campaign entry product. The CTA goes to the Stripe checkout;
// campaign_id / sbos_cid / sbos_post from the arrival link are already stored
// by lib/attribution, so the checkout picks them up without query params.
export default function AiReceptionistPage() {
  const product = getProduct(PRODUCT_ID);
  const price = product?.price ?? 36;
  const listPrice = product?.list_price;
  const checkout = `/checkout?product=${PRODUCT_ID}`;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">AI Receptionist Quick Start</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
        Stop losing leads to whoever replied first
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">
        Someone messages you at 9pm. Nobody answers until 11 the next morning, and by then they have booked with
        someone else. Add an AI receptionist to your channels in under 30 minutes and answer every one of them.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Link
          href={checkout}
          className="rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground"
        >
          Get it for ${price}
        </Link>
        {listPrice && listPrice > price && (
          <span className="text-sm text-muted-foreground">
            <s>${listPrice}</s> one-time, no subscription
          </span>
        )}
      </div>

      <section className="mt-16 grid gap-6 md:grid-cols-2">
        {POINTS.map((p) => (
          <div key={p.title} className="rounded-xl border p-6">
            <h2 className="font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 rounded-xl border p-6 md:p-8">
        <h2 className="text-xl font-semibold tracking-tight">What you get</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Your receptionist live on one channel in under 30 minutes, then the rest when you&apos;re ready</li>
          <li>Trained on your own content, editable any time</li>
          <li>Conversations synced to your CRM</li>
        </ul>
        <Link href={checkout} prefetch={false} className="mt-6 inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Start for ${price} →
        </Link>
      </section>
    </main>
  );
}
