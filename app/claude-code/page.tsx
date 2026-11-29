import Link from "next/link";
import { getProduct } from "@/lib/content";

export const metadata = {
  title: "Claude Code Knowledge Work Coach: Second Brain OS",
  description:
    "Claude Code as a knowledge-work coach in your terminal. It searches your notes by meaning and writes down your work as you do it. One price, no subscription.",
};

const PRODUCT_ID = "claude-code-starter";

const POINTS = [
  { title: "Hooks", body: "Every session starts with the AI already knowing today's date, your timezone and the time." },
  { title: "Git", body: "Every change is tracked line by line, the old line in red and the new one in green. Nothing it edits is ever silently gone." },
  { title: "Memory", body: "A readable file of how you like things done. State a preference once. Open it, change a line, delete a line." },
  { title: "QMD", body: "A search engine that lives on your machine, never touches the internet, and finds your notes by meaning in under a second." },
];

// Short sales page for the AI for Business Systems campaign entry product.
// The CTA goes to the Stripe checkout; campaign_id / sbos_cid / sbos_post from
// the arrival link are already stored by lib/attribution.
export default function ClaudeCodePage() {
  const product = getProduct(PRODUCT_ID);
  const price = product?.price ?? 36;
  const listPrice = product?.list_price;
  const checkout = `/checkout?product=${PRODUCT_ID}`;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-24 md:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-primary">Claude Code Knowledge Work Coach</p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">
        Stop being the middleman between your AI and your own work
      </h1>
      <p className="mt-6 text-lg text-muted-foreground">
        The AI in your browser tab cannot see your files, cannot use your programs and cannot remember. So you paste,
        upload and repeat yourself. Claude Code works in a folder on your own computer and can use the computer. The
        Coach sets it up properly in one hour, then captures and organises your work as you do it.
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
            <s>${listPrice}</s> once, no subscription
          </span>
        )}
      </div>

      <section className="mt-16">
        <h2 className="text-xl font-semibold tracking-tight">The four things a Saturday install gets wrong</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You do not learn any of them. You watch them get set up.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {POINTS.map((p) => (
            <div key={p.title} className="rounded-xl border p-6">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-xl border p-6 md:p-8">
        <h2 className="text-xl font-semibold tracking-tight">What you get</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Your notes in one folder on your machine, searchable by meaning</li>
          <li>A coach in your sessions that writes down what came out of the work: a markdown file, titled, dated, next to your other notes on the theme</li>
          <li>A log of its own work, so you can walk back across a week and see what it did</li>
          <li>No subscription, no seat, no monthly fee. Walk away and you still have a folder of markdown files</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          One hour of uninterrupted attention, and the hour is mostly you watching.
        </p>
        <Link href={checkout} prefetch={false} className="mt-6 inline-block rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Start for ${price} →
        </Link>
      </section>
    </main>
  );
}
