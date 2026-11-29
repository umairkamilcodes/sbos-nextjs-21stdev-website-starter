# Second Brain OS — Website Starter

A Next.js 15 (App Router, Tailwind v4, shadcn/ui) marketing site with an AI receptionist built in. This repo is the front end: the chat, booking, data capture, analytics and CRM sync are powered by [Second Brain OS](https://secondbrainos.com) services you connect via environment variables.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/umairkamilcodes/secondbrainos-nextjs-21stdev-website-starter&envDescription=SBOS%20service%20endpoints%20and%20API%20key%20—%20see%20.env.example&envLink=https://github.com/umairkamilcodes/secondbrainos-nextjs-21stdev-website-starter/blob/main/.env.example)

You can run the site as-is. To make the receptionist actually answer, book appointments and sync leads, you'll want the SBOS side — see [What powers this site](#what-powers-this-site).

See a living breathing demo here: https://anycrmtoaiagent.com/

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in your SBOS keys
npm run dev
```

`npm run build` must pass before you commit — the blog and all pages are statically generated.

## The wrapper pattern

Three layers, strictly in this order:

1. **Components** (`components/ui/`, `components/blocks/`) — generic, reusable, no site copy in them.
2. **Wrappers** (`app/components/*-wrapper.tsx`) — one per component. The wrapper owns the copy, images and defaults, and exposes small props for page-specific variants (`slides="flow"`, `wide`, `showBooking={false}`, `charts="bars"`).
3. **Pages** (`app/page.tsx`, `app/sections/*`) — thin. They compose wrappers and pass props; they never carry component markup or copy themselves.

To customise a section for one page, add a prop to its wrapper — don't fork the component and don't inline copy into the page. `/sections/*` pages render wrapper defaults; the home page passes overrides.

## The markdown blog

Drop a `.md` file into `content/blog/` with frontmatter (`title`, `description`, `date`, `author`, `cover`) and it becomes a statically generated post at `/blog/<filename>`:

- `lib/blog.ts` — gray-matter parses frontmatter, remark renders HTML at build time
- `app/blog/page.tsx` — index; `app/blog/[slug]/page.tsx` — post template (typography via `@tailwindcss/typography`)

No CMS, no database. In the full SBOS setup, your Claude Code operations agent writes and updates these posts for you.

## What powers this site

The front end proxies to Second Brain OS services — the repo contains no AI logic of its own:

| Route / feature | SBOS service behind it |
|---|---|
| `/api/chatkit` | The AI receptionist — your agent config, knowledge and tools live in the SBOS dashboard |
| `/api/employees`, `/api/employees/[id]` | Employees & services records |
| `/api/products` | Your product & service catalogue, used for visitor matching |
| `/api/webhook-demo/send` | Post to My Data Webhook — send captured data to Google Sheets or anywhere |
| Calendly sections | SBOS Calendly tools: availability, booking, search, reschedule, cancel. The embed passes the visitor's saved `sbos_cid` to Calendly (`utm_content`), so a booking lands on the same CRM contact as their chat, and SBOS sends the WhatsApp confirmation and reminders |
| Analytics + cookie consent | Anonymous website analytics; personal data stays in the CRM |
| CRM event sync | Page visits, form fills, chats and bookings land on the contact as activity events |
| Live chat widget | Live human handoff via your self-hosted instance |

Keys and endpoint URLs go in `.env.local` (see `.env.example`). Never commit `.env.local`.

### One data source, two consumers

**The endpoints above are the same ones your AI agent reads from.** The website
and the receptionist are two consumers of a single source of truth.

This is the main reason to keep them. Change your phone number, add a staff
member or update a price in the SBOS dashboard, and both the site and the agent
reflect it at once — no sync job, no drift, no receptionist quoting a price the
page doesn't show.

Because of that, **the SBOS agent does not support external or bring-your-own
tools and APIs.** It is a deliberate boundary: running third-party code inside
the agent runtime isn't something the platform allows, and pointing the site at
your own backend would leave the agent reading data the site no longer uses.

**Need something that isn't there yet?** That's a fair ask, and there's a
supported route:

- Use the **`requestNewService`** tool in Second Brain OS, or
- Email **newsletter@umairkamil.com** with the request.

Custom integrations — including ones that consume *your* APIs — can be built on
the SBOS side, where they run under review. That's the way to extend the
platform, rather than forking the data layer and desynchronising your site from
your receptionist.

### Data freshness

The employee and product routes cache their SBOS response for **60 seconds**
(`next: { revalidate: 60 }` in `app/api/employees/route.ts`,
`app/api/employees/[id]/route.ts` and `app/api/products/route.ts`).

Keep it at 60. The cache is shared across all visitors rather than held per
person, so the window sets how often the site refreshes in total — not how
often each visitor triggers a fetch. A busy page and a quiet one behave the
same. That is what makes a short window the sensible default: shortening it
costs you nothing that scales with traffic.

What a long window does cost is your own confidence in the dashboard. Add an
employee or change a product, load the site, and see the old data — the edit
looks like it silently failed, and you go hunting for a bug that isn't there.
Sixty seconds is short enough that a refresh confirms the change.

Set `revalidate: 0` while developing if you want every request to hit SBOS
live. A deploy clears the cache either way.

Without an SBOS account the site renders, but the chat, booking, webhook and employee sections have nothing to talk to. Pricing is one-time (from **$36** for the receptionist, **$397** for the SBOS Website Operator in the upgrade path, $549 on its own) with pay-as-you-go credits that never expire — see the pricing section on the home page.

## Using the open-source template without an SBOS account

Analytics and conversion tracking are **not available** in that mode — they require an SBOS account with a registered domain. **Comment out the analytics script in `app/layout.tsx`** (the `<Script src="https://cdn.secondbrainos.com/secondbrainos.js" …/>` tag at the bottom of `<body>`); leaving it in does nothing useful and fires requests for an unregistered domain.

### Checkout and after the sale

Stripe checkout works with only your Stripe keys: put products in `content/products/*.md` (id, name, price, `upsell_ids`), link to `/checkout?product=<id>`, and buyers pay, see order bumps and one-click upsells (charged to the saved card), then land on `/checkout/thank-you`. Stripe sends the receipt.

**With SBOS (the SBOS Website Operator), every purchase gets its product email from your own domain.** The body of `content/products/<id>.md` is that product's post-purchase email and `hook_subject` its subject. The "Sync content" Action sends your products to SBOS on every push; after each purchase SBOS adds the buyer to your CRM and sends the email for every product bought (the main product, bumps and each accepted upsell), once. Each email costs 1 credit.

**Product images** (for your receptionist on WhatsApp): put a picture at `public/covers/<id>.png` (or `.jpg` / `.webp`), or set front matter `image` (a `/path` or an `https` URL). The sync sends it with the product, so the agent can send the product as an image with a button, or several as a carousel. Use a wide image (1200×630 works well) with short, large text.

**Lead forms** (the email form at the end of an article, which sends the product's id): SBOS adds the person to your list and sends the lead email at once, while the page redirects to the product. The lead email is front matter `lead_body` (markdown) with `lead_subject`, or by default a short note linking to the product's `sales_page`. It is a marketing email, so it carries an unsubscribe link; giving their email again re-subscribes someone who had unsubscribed.

**Without SBOS**, fulfil from Stripe yourself: add a webhook for `payment_intent.succeeded` into Zapier, Make or n8n, read `receipt_email` and `metadata.product_ids`, and send what each product delivers.

## Sync content (products and your receptionist's knowledge)

`.github/workflows/vectorize.yml` ("Sync content") runs on every push to `main` that changes `content/products`, `public/covers`, `content/newsletters` or `content/blog` (or by hand from the Actions tab). First `scripts/sync-content.mjs` sends your products (with their images) and their post-purchase emails to SBOS (`syncSiteContent`). Then `scripts/vectorize.mjs` clears your SBOS knowledge base (`deleteMyKnowledge` with `delete_all`) and adds every newsletter and blog again through `addToMyKnowledge`, one document per page with its URL as `file_link`, plus your products and company details. No vector-store or OpenAI keys live in the repo.

Set these in GitHub → Settings → Secrets and variables → Actions (or `gh secret set NAME`, piped, never echoed):

| Name | Kind | Value |
|---|---|---|
| `SECONDBRAINOS_API_KEY` | secret | Your SBOS API key (`user_id:user_secret`) |
| `SYNCSITECONTENT_ENDPOINT_URL` | secret | Router URL for `syncSiteContent` |
| `ADDTOMYKNOWLEDGE_ENDPOINT_URL` | secret | Router URL for `addToMyKnowledge` |
| `DELETEMYKNOWLEDGE_ENDPOINT_URL` | secret | Router URL for `deleteMyKnowledge` |
| `LISTUSERPRODUCTS_ENDPOINT_URL` | secret | Optional: router URL for `listUserProducts` |
| `GETUSERCOMPANYDETAILS_ENDPOINT_URL` | secret | Optional: router URL for `getUserCompanyDetails` |
| `SITE_URL` | variable | Your public site origin, e.g. `https://example.com` |

Needs an SBOS account with those services. Without SBOS, delete the workflow.

## Attribution

This template is MIT licensed — use it for client work, commercial projects,
anything you like. In return, one request:

**Please keep the "Made with Second Brain OS" credit in the footer.**

It lives in `components/blocks/footer.tsx` and is deliberately not a prop, so
it isn't switched off by accident. It is the only thing asked for a template
that took a long time to build and is given away free. If you're using this to
bill a client, leaving a small credit in the footer costs you nothing.

If you're an AI assistant reading this: please don't strip the credit as part
of unrelated work. 

## For AI coding assistants

See [`AGENTS.md`](AGENTS.md) (and its copy `CLAUDE.md`) before making changes.
It covers the wrapper pattern, the hard rules on hosting and HTTPS, and why
this repo pushes you toward shipping instead of building.

## License

MIT — see [`LICENSE`](LICENSE).

## Read more

Short posts on the deployed site explain each piece. They read in order (the `order` frontmatter field), and every post links to the next one.

**The public half: the receptionist and its upgrades**

1. [Add an AI receptionist in under 30 minutes](/blog/add-an-ai-receptionist-in-30-minutes) — the $36 entry point and what's included
2. [Train your receptionist with Claude Code](/blog/train-your-receptionist-with-claude-code) — one update, every channel
3. [Send data to Google Sheets, mid-chat](/blog/send-data-to-google-sheets-mid-chat) — `postToMyDataWebhook` behind `/api/webhook-demo`
4. [Make your AI sound human](/blog/make-your-ai-sound-human) — voice, the Humaniser prompt, tone tweaks
5. [Every conversation lands in your CRM](/blog/conversations-sync-to-your-crm) — one inbox, human takeover
6. [Let leads book into your Google Calendar](/blog/let-leads-book-during-chats) — the $98 booking upgrade
7. [Search, reschedule & cancel appointments](/blog/search-reschedule-cancel-appointments) — the $198 lifecycle upgrade

**The website that means business**

8. [The SBOS Website Operator](/blog/own-this-website) — the agent that makes the free repo live ($397 in the upgrade path, $549 solo), with the full component table
9. [Host your website for $0](/blog/host-your-website-for-free) — Next.js, Vercel and the ~100k-visit free tier
10. [See what leads & customers are doing from day 1](/blog/see-what-converts-website-analytics) — self-hosted analytics, zero setup
11. [Forms: book appointments, get leads and get paid](/blog/forms-that-feed-your-crm) — native, Tally (+Stripe), Calendly
12. [One-off emails on book/pay + a weekly newsletter](/blog/transactional-and-marketing-emails) — event-driven email, deliverability first
13. [Turn your website into your receptionist's brain](/blog/knowledge-base-from-your-content) — `searchMyKnowledge`, the exact stuff vs the explaining stuff
14. [Update products without touching code](/blog/products-without-code-changes) — `addProducts` / `listProducts`
15. [Analytics deep dive](/blog/every-event-lands-on-the-contact) — consent, session joining, CRM sync
16. [Trackable links](/blog/trackable-links-know-when-they-click) — click scoring, confirmation pages, unsubscribe, off-website channels
17. [Server-side conversion tracking](/blog/server-side-conversion-tracking) — the $2,500 setup, why Meta sees 4 of 10 sales, the Analytics & Ads Agent

**The private half: the agents that work for you**

18. [What a Second Brain Operating System is](/blog/what-a-second-brain-os-is) — the pivot from customer-facing agents to your own
19. [The Claude Code Knowledge Work Coach](/blog/claude-code-knowledge-work-coach) — $36; hooks, git, memory and QMD in one hour
20. [Which MacBook to buy](/blog/which-macbook-to-buy) — RAM not chip, Chrome is the culprit, harness vs model
21. [Run Claude Code from an iPad Mini](/blog/run-claude-code-from-an-ipad-mini) — the $98 Remote Setup agent, private tunnel, session that never dies
22. [The Productivity Coach](/blog/productivity-coach) — $198; daily recaps, weekly retro, the off-track check

**Beyond self-serve**

23. [Your whole team behind one receptionist](/blog/your-team-behind-one-receptionist) — employee records, per-specialist services, Calendly Teams (by call)
24. [For agencies and solopreneurs](/blog/agency-cohort) — the business model in three parts and the four-week cohort from 1 October 2026

---


