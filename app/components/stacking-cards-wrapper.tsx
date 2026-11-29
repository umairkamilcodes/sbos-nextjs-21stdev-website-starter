"use client";

import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards";

const steps = [
  {
    title: "Deploy your website",
    description: "Clone the starter, set one API key, and your site is live with chat, bookings and analytics wired in.",
    bg: "bg-primary/90",
  },
  {
    title: "Connect your channels",
    description: "WhatsApp, Instagram, Telegram, voice and web chat all flow into one CRM inbox.",
    bg: "bg-blue-600/90",
  },
  {
    title: "Let the agents work",
    description: "Bookings, follow-ups and support answered around the clock, in your customer's language.",
    bg: "bg-violet-600/90",
  },
  {
    title: "Watch it convert",
    description: "Every click, lead and purchase tracked end-to-end — from first conversation to conversion.",
    bg: "bg-emerald-600/90",
  },
];

export default function StackingCardsWrapper() {
  return (
    <section className="px-4 md:px-12">
      <StackingCards totalCards={steps.length} className="mx-auto max-w-3xl">
        {steps.map((step, index) => (
          <StackingCardItem key={index} index={index} className="h-[420px]">
            <div
              className={`${step.bg} text-white h-[380px] sm:h-[360px] flex flex-col items-center justify-center gap-4 rounded-3xl mx-auto relative p-10 text-center`}
            >
              <span className="font-mono text-xs tracking-[0.2em] uppercase opacity-80">
                Step {index + 1}
              </span>
              <h3 className="font-bold text-2xl sm:text-3xl">{step.title}</h3>
              <p className="max-w-md text-white/85">{step.description}</p>
            </div>
          </StackingCardItem>
        ))}
      </StackingCards>
    </section>
  );
}
