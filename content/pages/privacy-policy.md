---
title: "Privacy Policy"
description: "How {{site_domain}} collects, uses and protects your data: analytics, consent, ads measurement, chat, email, payments and your rights."
updated: "YYYY-MM-DD"
---

# Privacy Policy

This policy explains what personal data {{site_domain}} collects, why, who it is shared with and what you can do about it. It covers this website, its checkout, its chat, the emails it sends and the direct messages it answers on Instagram, WhatsApp and Telegram.

## 1. Who we are

{{site_domain}} is operated by {{company_name}}, {{company_address}} ("we", "us"). We are the data controller for the data described here.

Contact: {{company_email}}.

### {{site_domain}} and Second Brain OS are separate

The products sold here are AI agents and skills that run on **Second Brain OS** ("SBOS"), a platform at secondbrainos.com. Two separate relationships apply:

- **This website and shop** (browsing, forms, checkout, emails from us, chat with our AI agent): this policy applies.
- **Your Second Brain OS account** (created when you buy, and everything you do inside it, including the dashboard, the MCP server, knowledge bases and connected channels): the [Second Brain OS Privacy Policy](https://www.secondbrainos.com/privacy-policy) applies.

This policy describes only how {{site_domain}} handles data. It makes no statement about the tracking, cookies or analytics used on secondbrainos.com itself.

## 2. What we collect

| Data | When | Where it comes from |
|---|---|---|
| Name, email address, phone number | You fill in a form, join the newsletter, book a call or check out | You |
| Order details (product, price, payment status, Stripe payment id) | You buy | You and Stripe |
| Messages and conversation history | You use the website chat, or message us on Instagram, WhatsApp or Telegram, or comment on one of our Instagram posts | You and the messaging platform |
| Usage data (pages viewed, referrer, device type, browser, country, campaign tags) | You browse | Your browser |
| Advertising identifiers (Meta `fbclid` / `_fbc` / `_fbp`, Google `gclid` / `gbraid` / `wbraid`, TikTok `ttclid` / `_ttp` and related cookies) | You arrive from an ad and accept advertising cookies | Your browser |
| Email engagement (delivered, bounced, unsubscribed, marked as spam) | We email you | Postmark |
| Security signals (reCAPTCHA score, bot score) | You submit a form or load a page | Google reCAPTCHA, Stape |

We do not collect card numbers. Stripe handles all card details.

## 3. How we use it, and on what legal basis

| Purpose | Legal basis |
|---|---|
| Delivering what you bought, including creating your Second Brain OS account and granting access | Contract |
| Sending receipts, access details and other transactional emails | Contract |
| Replying to your chat messages, DMs and form enquiries | Contract (steps you asked for) or legitimate interests |
| Keeping a contact record in our CRM so we know the history of our conversation with you | Legitimate interests |
| Newsletters and follow-up emails (see section 6) | Consent, or legitimate interests for people who have enquired or bought, where the law allows. You can opt out at any time |
| Cookieless, aggregate website analytics | Legitimate interests |
| Linking your website visits to your identity in analytics | Consent (analytics cookies) |
| Measuring and improving our ads on Meta and Google | Consent (advertising cookies) |
| Fraud, spam and bot prevention | Legitimate interests |
| Accounting and legal obligations | Legal obligation |

We do not sell your personal data, and we do not use it to train AI models.

## 4. Website analytics and identity

**Analytics.** We use a self-hosted, cookieless instance of Umami (at website.secondbrainos.com, run on Second Brain OS infrastructure) to count page views and conversions such as leads and purchases. Umami never receives your raw email address or phone number: they are removed before any event is sent.

**Identified analytics, only with consent.** If you have accepted analytics cookies and you then submit a form with your email or phone, we store a one-way hash of that identifier in your browser (`sbos_identity`) and use it to connect your later visits in Umami. A hash is still personal data, so we only do this with consent. Consent given after you submit a form does not apply backwards.

**Our CRM.** When you deliberately submit a form, book a call or buy, your details are sent to our CRM (a self-hosted Chatwoot instance) regardless of your cookie choices, because you asked us to act on them. Your CRM contact record holds your name, email, phone, conversation history, labels and an engagement score (for example, page views, leads, link clicks and purchases add to it).

**Links from chat.** When our agent sends you a link to this site from a chat or DM, the link may carry an `sbos_cid` parameter. It identifies your conversation in our CRM so that your visit can be connected to that conversation. It is stored in your browser and is never sent to Umami.

## 5. Advertising measurement

With your consent to advertising cookies, we run Google Tag Manager through a server-side container hosted by Stape on our own subdomain (`load.secondbrainos.{{site_domain}}` and `secondbrainos.{{site_domain}}`). It sends conversion events to:

- **Google Analytics 4** and **Google Ads**, and
- **Meta** (the Meta Pixel and the Meta Conversions API).

These events can include hashed email and name, a hashed customer id used as `external_id` / `user_id`, ad click ids, the product bought and an event id. Stape stores ad click ids against a hashed identifier so a purchase made later, or on another device, can be credited to the ad you clicked. On Safari, Stape's Cookie Keeper may set browser ids from the server so they are not deleted after 7 days. Stape's bot detection scores each request, and traffic identified as bots is not sent to the ad platforms.

If you decline advertising cookies, click ids are not stored and these tags do not use them. See the [Cookie Policy](/cookie-policy) for details and how to change your choice.

## 6. Email

We send email with **Postmark**, using separate streams for transactional email (receipts, access, booking confirmations) and broadcast email (newsletters).

- If you join the newsletter, enquire, or start a checkout without finishing, we may send you a short sequence of newsletters related to the product you looked at. They come about one a day and stop when you buy the product, unsubscribe, or the series ends.
- Every broadcast email has an unsubscribe link. Unsubscribing, bouncing or marking an email as spam adds your address to a suppression list, and we stop sending broadcast email to it.
- We only resubscribe you if you enter your email address on our site again.
- Transactional emails about something you bought are still sent after you unsubscribe from newsletters.

## 7. Chat and messaging

- **Website chat** (`/chat` and chat panels on the site) uses OpenAI ChatKit. Your messages are sent to OpenAI to generate the reply, through Second Brain OS's agent service.
- **Instagram, WhatsApp and Telegram** messages to our accounts are received through our self-hosted Chatwoot CRM and may be answered by an AI agent, with a human able to take over.
- **Instagram comment to DM.** If you comment a keyword on one of our posts, we may send you a DM with a link. We may check whether you follow our account before sending it. The link may carry `sbos_cid` (see section 4).
- AI replies can be wrong. Do not share sensitive information (health, financial, passwords) in chat.

## 8. Payments and fulfilment

Checkout runs on **Stripe**. Stripe processes your card and may use its own cookies for fraud prevention. If you accept a one-click offer after checkout, we ask Stripe to save your payment method so the offer can be charged without re-entering your card. We only use it for the offers shown straight after that checkout. It stays on your Stripe customer record until you ask us to remove it.

When you buy, we may create a Second Brain OS account for you using your name and email and grant you access to what you bought. From that point, your use of the platform is covered by the Second Brain OS policies.

## 9. Who we share data with

We use these service providers. Each processes data only to provide its service to us.

| Provider | Role |
|---|---|
| Vercel | Website hosting |
| Cloudflare | CDN for the tracking script and security |
| Google Cloud (Firestore, Cloud Tasks, Cloud Functions) | Activity and commerce event storage, scheduled emails, back-end functions |
| Upstash | Redis cache |
| Second Brain OS infrastructure | Self-hosted Umami analytics, self-hosted Chatwoot CRM, agent runtime |
| Airtable | Platform records for Second Brain OS accounts |
| Stripe | Payments |
| Postmark | Email delivery |
| OpenAI | AI chat replies |
| Stape | Server-side tag hosting, click-id store, bot detection |
| Google (GA4, Google Ads, reCAPTCHA, Tag Manager) | Measurement, ads and spam prevention |
| Meta (Pixel, Conversions API, Instagram, WhatsApp) | Ads measurement and messaging |
| Telegram | Messaging |
| CookieYes | Consent banner |
| Calendly | Call booking |
| YouTube (privacy-enhanced mode) | Embedded videos |

We may also disclose data if the law requires it.

## 10. International transfers

Our providers process data in several countries, including the United States and the European Union. Most of our own infrastructure is in Google Cloud's US-Central-1 region. Where required, transfers rely on safeguards such as standard contractual clauses.

## 11. How long we keep data

| Data | Retention |
|---|---|
| CRM contact and conversation history | Kept indefinitely, until you ask us to delete it |
| Order and payment records | Kept indefinitely (at least as long as the law requires) |
| Activity events (Firestore) | 3 years |
| Ad click ids in the Stape store | 90 days |
| Email suppression list | Kept indefinitely, so we never email an unsubscribed address again |
| Umami analytics | Kept while the site runs; it holds no personal data, only pseudonymous visit records |
| Browser storage | See the Cookie Policy |

## 12. Your rights

Depending on where you live (including under the GDPR, UK GDPR and CCPA), you may ask to access, correct, delete, export or restrict your data, object to processing, and withdraw consent at any time. You can change cookie choices through the cookie banner link on the site. Email {{company_email}} to make a request. We reply within one month. You may also complain to your local data protection authority.

## 13. Children

This site and its products are not intended for anyone under 16. We do not knowingly collect their data and will delete it if we learn we have.

## 14. Security

Data is encrypted in transit, access is restricted, and secrets are never sent to your browser. No system is perfectly secure, so please tell us at once if you suspect a problem.

## 15. Changes

We will update the date at the top when this policy changes, and tell customers about material changes by email.
