---
title: "Cookie Policy"
description: "The cookies and browser storage {{site_domain}} uses, what each one does, how long it lasts, and which ones need your consent."
updated: "YYYY-MM-DD"
---

# Cookie Policy

This page lists the cookies and browser storage {{site_domain}} uses. It covers this site only, not secondbrainos.com. See also the [Privacy Policy](/privacy-policy).

## How consent works

When you first visit, a CookieYes banner asks for your choice. Until you choose, only necessary storage is used: **no choice means no consent**. Analytics and advertising are separate choices. You can change your mind at any time with the cookie settings link on the site, or by clearing your browser's cookies.

Our website analytics (self-hosted Umami) are **cookieless** and run without consent. They never receive your email address or phone number.

## Necessary (no consent needed)

| Name | Type | Provider | Purpose | Duration |
|---|---|---|---|---|
| `cookieyes-consent` | Cookie | CookieYes (first party) | Remembers your cookie choices | 1 year |
| `sbos_gtm_config` | sessionStorage | {{site_domain}} | Caches the site's tracking settings for the visit | 1 hour, or until the tab closes |
| `sbos_cid` | localStorage | {{site_domain}} | Links your visit to the chat or DM that sent you here; sent only with forms, bookings and purchases, never to analytics | Until cleared |
| `sbos_campaign_id`, `sbos_product_id`, `sbos_content_id`, `sbos_post` | localStorage | {{site_domain}} | Remembers which campaign, product, newsletter or post brought you here (ids only, no personal data) | Until replaced by a new visit with tracked link, or cleared |
| `__gtm_campaign_url`, `__gtm_referrer` | Cookie | Google Tag Manager (first party) | Keeps the landing page URL and referrer so campaign tags are not lost when you move between pages | Session (deleted when you close the browser) |
| reCAPTCHA cookies (e.g. `_GRECAPTCHA`) | Cookie | Google | Protects forms from spam and bots | Up to 6 months |
| Stripe cookies (e.g. `__stripe_mid`, `__stripe_sid`) | Cookie | Stripe | Fraud prevention on checkout | `__stripe_mid` 1 year, `__stripe_sid` 30 minutes |
| Chat interface storage | Browser storage | OpenAI ChatKit (the chat interface script) | Keeps your chat open while you browse. The conversation itself is handled by our own chat service and the AI model provider, not stored in the cookie | Until you close the chat or clear your browser |

## Analytics (consent needed)

| Name | Type | Provider | Purpose | Duration |
|---|---|---|---|---|
| `sbos_identity` | localStorage | {{site_domain}} | After you accept analytics and then submit a form, holds your email, phone and a hash of them so your later visits are joined in Umami using the hash only | Until cleared |
| `_ga`, `_ga_<id>` | Cookie | Google Analytics 4, set via our first-party server container | Distinguishes visitors and sessions | Up to 2 years |


## Advertising (consent needed)

| Name | Type | Provider | Purpose | Duration |
|---|---|---|---|---|
| `_fbp` | Cookie | Meta | Identifies your browser for Meta ads measurement. On Safari 16.4+ it may be refreshed from our server (Stape Cookie Keeper) so it is not cut to 7 days | 90 days |
| `_fbc` | Cookie | Meta, or {{site_domain}} from the landing `fbclid` | Records the Meta ad you clicked | 90 days |
| `sbos_fbclid`, `sbos_gclid`, `sbos_gbraid`, `sbos_wbraid`, `sbos_ttclid` and their `_ts` timestamps | localStorage | {{site_domain}} | Keeps the ad click id from your landing page so a later purchase can be credited to that ad | Until replaced by a newer click or cleared |
| `_gcl_au` | Cookie | Google Ads | Identifies your browser for Google ads measurement | 90 days |
| `_gcl_aw`, `_gcl_gb` | Cookie | Google Ads | Records the Google ad you clicked | 90 days |
| `_ttp` | Cookie | TikTok | Identifies your browser for TikTok ads measurement | 13 months |
| `ttclid` | Cookie | TikTok, set from our server | Records the TikTok ad you clicked | 90 days |
| `FPGCLAW` | Cookie | Google, set by our server container | Server-set copy of the Google ad click id | 90 days |
| Stape cookies (e.g. `_sbp`) | Cookie | Stape, on `secondbrainos.{{site_domain}}` | Supports server-side tagging and keeps ad cookies from being cut short by browser limits | Up to 1 year |

Click ids are held only in memory until you accept advertising cookies. With consent, they may also be saved on Stape's server against a hashed identifier, so a purchase on another device can be credited to the right ad.

## Links in emails and messages

Links we send you may carry parameters such as `sbos_cid`, `campaign_id`, `product_id`, `content_id`, `sbos_post` or booking confirmation details (`sbos_confirmation`, `sbos_c_type`, `sbos_c_name`, `sbos_c_time`). They are read when you open the link. Only those listed above are stored.

## Managing cookies

Use the cookie settings link on the site, or your browser settings. Blocking necessary storage may stop forms, chat or checkout from working.

Contact: {{company_email}}.
