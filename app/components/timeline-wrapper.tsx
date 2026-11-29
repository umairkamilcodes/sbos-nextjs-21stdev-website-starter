"use client";

import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { Rocket, Bot } from "lucide-react";

const timelineData: TimelineEntry[] = [
  {
    title: "Week 1",
    card: {
      type: "base",
      title: "Deploy the website",
      description: "Clone the starter, set your API key, connect your domain — chat, bookings and analytics are live.",
    },
  },
  {
    title: "Week 2",
    card: {
      type: "feature",
      icon: <Bot className="h-5 w-5" />,
      label: "Agents",
      title: "Connect your channels",
      titleMuted: "WhatsApp, Instagram, voice and web chat in one inbox",
    },
  },
  {
    title: "Week 3",
    card: {
      type: "integration",
      icon: <Rocket className="h-5 w-5" />,
      title: "Convert",
      description: "Every click, lead and purchase tracked from first conversation to conversion.",
    },
  },
];

export default function TimelineWrapper() {
  return (
    <Timeline
      data={timelineData}
      header={{
        title: "From clone to converting",
        description: "The three-week path every deployment follows.",
      }}
    />
  );
}
