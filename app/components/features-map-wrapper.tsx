"use client";

import { FeatureCard } from "@/components/ui/feature-card";
import { DottedMap } from "@/components/ui/dotted-map";
import { IntegrationDetailCard } from "@/components/ui/integration-detail-card";
import { Map as MapIcon, Headphones, Calculator, Scale, Search, ShieldCheck, FileText } from "lucide-react";

export default function FeaturesMapWrapper() {
  return (
    <section className="px-4 md:px-12 pt-4 pb-16 md:pt-4 md:pb-32">
      <div className="mx-auto grid max-w-6xl">
        <div className="col-span-full">
          <FeatureCard
            icon={<MapIcon className="size-4" />}
            label="Global reach"
            title="AI employees answering customers around the world"
          />
          <div aria-hidden className="relative">
            <div className="absolute inset-0 z-10 m-auto size-fit">
              <div className="rounded-(--radius) bg-background z-1 dark:bg-muted relative flex size-fit w-fit items-center gap-2 border px-3 py-1 text-xs font-medium shadow-md shadow-zinc-950/5">
                <span className="text-lg">🌍</span> Any timezone, any language
              </div>
              <div className="rounded-(--radius) bg-background absolute inset-2 -bottom-2 mx-auto border px-3 py-4 text-xs font-medium shadow-md shadow-zinc-950/5 dark:bg-zinc-900"></div>
            </div>
            <div className="relative overflow-hidden">
              <div className="bg-radial z-1 to-background absolute inset-0 from-transparent to-75%"></div>
              <DottedMap />
            </div>
          </div>
        </div>

        <div className="col-span-full">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            <IntegrationDetailCard
              title="AI receptionist"
              description="Answers every call and message, books appointments, never sleeps."
              icon={<Headphones className="size-6" />}
            />
            <IntegrationDetailCard
              title="Sales & payments"
              description="Presents your products, handles objections, collects the payment."
              icon={<Calculator className="size-6" />}
            />
            <IntegrationDetailCard
              title="CRM built in"
              description="Every lead, conversation and booking logged automatically — no data entry."
              icon={<Scale className="size-6" />}
            />
            <IntegrationDetailCard
              title="Knowledge search"
              description="Your AI employees answer from your own docs, menus and price lists."
              icon={<Search className="size-6" />}
            />
            <IntegrationDetailCard
              title="Follow-ups"
              description="Leads that go quiet get a nudge on WhatsApp before they go cold."
              icon={<ShieldCheck className="size-6" />}
            />
            <IntegrationDetailCard
              title="Analytics"
              description="See which channel, ad and conversation actually produced revenue."
              icon={<FileText className="size-6" />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
