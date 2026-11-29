"use client";

import { Heading } from "@/components/ui/heading";
import { Stat } from "@/components/ui/stat";
import { IntegrationsSlider } from "@/components/blocks/integrations-slider";
import StoryNarrator from "@/components/blocks/story-narrator";
import { LogoIcon } from "@/components/ui/logo";
import {
  IntegrationConnectionsBlock,
  type IntegrationNode,
  type IntegrationConnection,
} from "@/components/blocks/integration-connections-block";
import { Database, Bot, Workflow, CheckCircle, Cloud } from "lucide-react";
import {
  Gemini,
  Replit,
  MagicUI,
  VSCodium,
  MediaWiki,
  GooglePaLM,
} from "@/components/logos";

const integrationNodes: IntegrationNode[] = [
  {
    id: "channels",
    icon: <Cloud className="size-6" />,
    title: "Your Channels",
    description: "WhatsApp, Instagram, website chat",
    position: { x: 50, y: 100 },
  },
  {
    id: "ai-employee",
    icon: <Bot className="size-6" />,
    title: "AI Employee",
    data: [
      { label: "Model", value: "Your choice" },
      { label: "Key", value: "Bring your own" },
    ],
    position: { x: 320, y: 30 },
  },
  {
    id: "dashboard",
    icon: <Workflow className="size-6" />,
    title: "SBOS Dashboard",
    list: ["Agents & prompts", "Products & offers", "Analytics"],
    position: { x: 320, y: 180 },
  },
  {
    id: "crm",
    icon: <Database className="size-6" />,
    title: "Your CRM",
    description: "Every lead and conversation, logged",
    position: { x: 590, y: 30 },
  },
  {
    id: "outcomes",
    icon: <CheckCircle className="size-6" />,
    title: "Outcomes",
    list: ["Bookings on calendar", "Payments collected", "Follow-ups sent"],
    position: { x: 590, y: 180 },
  },
];

const integrationConnections: IntegrationConnection[] = [
  { from: "channels", to: "ai-employee" },
  { from: "channels", to: "dashboard" },
  { from: "ai-employee", to: "crm" },
  { from: "dashboard", to: "outcomes" },
];

export default function StatsIntegrationsWrapper() {
  return (
    <section className="py-8 md:py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="flex flex-col justify-center space-y-6 lg:space-y-8">
            <div className="space-y-4 lg:space-y-6">
              <Heading level="h2">
                One dashboard, not another canvas of nodes
              </Heading>
              <p className="text-muted-foreground">
                You do not need to wire up automations.{" "}
                <span className="font-medium text-foreground">
                  Your AI employees, CRM, bookings and analytics arrive already connected.
                </span>{" "}
                You configure; Second Brain OS runs.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6 lg:gap-8">
              <Stat value="$36" label="One-time to start" />
              <Stat value="$0" label="Monthly fee" />
            </div>
          </div>

          <IntegrationsSlider
            logos={[
              <Gemini key="gemini" />,
              <Replit key="replit" />,
              <MagicUI key="magicui" />,
              <VSCodium key="vscodium" />,
              <MediaWiki key="mediawiki" />,
              <GooglePaLM key="googlepalm" />,
            ]}
            centerLogo={<LogoIcon />}
          />
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <StoryNarrator />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-12 mt-12 md:mt-16">
        <IntegrationConnectionsBlock
          nodes={integrationNodes}
          connections={integrationConnections}
          title="From first message to booked meeting, automatically"
          description="A customer writes on WhatsApp, Instagram or your website. Your AI employee answers in their language, logs them in your CRM, books the meeting and takes the payment. You watch it all from one dashboard."
        />
      </div>
    </section>
  );
}
