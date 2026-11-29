"use client";

import { AlertCircle, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const pricingTiers = [
  {
    cta: "START FOR $36",
    description: "Your AI receptionist, live on any channel",
    featured: false,
    features: [
      "AI Receptionist on Website, WhatsApp, Instagram & Telegram",
      "Claude Code customer trainer & operations agent included",
      "Humanising masterclass + Humaniser prompt included",
      "Built-in CRM: every conversation on the right contact",
      "Pay-as-you-go credits that never expire",
      "Bring your own AI key, no monthly fee, ever",
    ],
    name: "AI RECEPTIONIST",
    price: "$36",
  },
  {
    cta: "GET THE WEBSITE OPERATOR",
    description: "The agent that makes this website yours and live. Website Operator only; the receptionist and Calendly upgrades are bought separately.",
    featured: true,
    features: [
      "Design & Deployment: personalised, on your domain, hosted for $0",
      "Forms & Data: lead, payment and booking forms wired to your CRM",
      "Blogs & Knowledge Management: markdown in, page out, receptionist taught",
      "Analytics: dashboard, goals, consent and identity from day one",
      "Products, company details and team as records, no code changes",
      "One-time. Nothing else from the ladder is included",
    ],
    name: "SBOS WEBSITE OPERATOR",
    price: "$549",
  },
  {
    cta: "JOIN THE OCTOBER COHORT",
    description: "Four live weeks for agencies and solopreneurs, or $289 a week, cancel any time",
    featured: false,
    features: [
      "Week 1: your own Second Brain OS. Knowledge Work Coach, Productivity Coach, the calculator",
      "Week 2: your public face. Receptionist, trainer, booking, lifecycle, Clone Yourself, Humaniser",
      "Week 3: the website. The free repo and the Website Operator, forms, records, the blog",
      "Week 4: ads, retainers and the sale. Analytics & Ads Agent, creative as the retainer, pricing, pitching",
      "About 1,000 credits a week so every agent runs",
      "Recordings and every agent are yours to keep",
    ],
    name: "AGENCY COHORT",
    price: "$1,100",
  },
];

export default function PricingSection() {
  return (
    <div className="px-4 text-foreground">
      <div className="mx-auto max-w-5xl border-border border-x py-20">
        <div className="mb-10 grid grid-cols-1 items-center gap-6 px-4 md:grid-cols-12 md:px-10">
          <div className="md:col-span-8">
            <p className="mb-4 w-fit rounded-full border border-border px-2 py-0.5 text-primary text-xs tracking-wide">
              ONE-TIME PRICING, NO SUBSCRIPTIONS
            </p>
            <h1 className="font-normal text-3xl tracking-tight md:text-5xl">
              Buy it once,{" "}
              <span className="text-muted-foreground">own it forever</span>
            </h1>
          </div>
          <div className="md:col-span-4 md:mt-auto">
            <p className="text-muted-foreground">
              <span className="text-foreground">Start at $36</span> and add
              upgrades as you grow. Usage runs on pay-as-you-go credits that
              never expire
            </p>
          </div>
        </div>

        <div className="mb-8 grid md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              className={`relative flex h-full flex-col ${
                tier.featured ? "" : ""
              }`}
              key={tier.name}
            >
              <div
                className={`relative flex h-full flex-col ${
                  tier.featured
                    ? "border-2 border-primary bg-card"
                    : "border border-border bg-background md:border-x-0 md:border-y"
                }`}
              >
                <div className="relative mb-6 border-border border-b p-6">
                  <h3
                    className={`mb-2 font-medium text-xl ${
                      tier.featured ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{tier.description}</p>
                  {!tier.featured && (
                    <div className="absolute inset-0 z-10 flex flex-col justify-between">
                      <div className="absolute -top-0.5 -left-0.5">
                        <div className="size-1.5 border-muted-foreground border-t-2 border-l-2" />
                      </div>
                      <div className="absolute -top-0.5 -right-0.5">
                        <div className="size-1.5 border-muted-foreground border-t-2 border-r-2" />
                      </div>
                      <div className="absolute -right-0.5 -bottom-0.5">
                        <div className="size-1.5 border-muted-foreground border-r-2 border-b-2" />
                      </div>
                      <div className="absolute -bottom-0.5 -left-0.5">
                        <div className="size-1.5 border-muted-foreground border-b-2 border-l-2" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mb-6 px-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-medium text-4xl text-foreground">
                      {tier.price}
                    </span>
                    {tier.price.startsWith("$") && (
                      <span className="text-muted-foreground">one-time</span>
                    )}
                  </div>
                </div>

                <div className="mb-8 flex-1 px-6">
                  <p className="mb-4 font-bold text-foreground/80 text-xs tracking-wide">
                    WHAT&apos;S INCLUDED:
                  </p>
                  <ul className="mb-6 space-y-3">
                    {tier.features.map((feature, idx) => (
                      <li className="flex items-start gap-3" key={idx}>
                        {tier.featured ? (
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        ) : (
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                        )}
                        <span className="text-foreground/80 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full gap-2 rounded-sm py-2 ${
                      tier.featured
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-foreground text-background hover:bg-foreground/90"
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
                {!tier.featured && (
                  <div className="absolute inset-0 z-10 flex flex-col justify-between">
                    <div className="absolute -right-0.5 -bottom-0.5">
                      <div className="size-1.5 border-muted-foreground border-r-2 border-b-2" />
                    </div>
                    <div className="absolute -bottom-0.5 -left-0.5">
                      <div className="size-1.5 border-muted-foreground border-b-2 border-l-2" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
