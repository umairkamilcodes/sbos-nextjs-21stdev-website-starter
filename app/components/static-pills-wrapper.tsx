"use client";

import { KamilCard } from "@/components/ui/kamil-card";
import StaticPills from "@/components/visual_elements/visual-element-21-static-pills";

const pills = [
  { text: "Missed Calls", color: "bg-primary", x: "15%", y: "5%" },
  { text: "After-Hours Enquiries", color: "bg-muted-foreground", x: "30%", y: "3%" },
  { text: "Double Bookings", color: "bg-primary", x: "48%", y: "6%" },
  { text: "No-Shows", color: "bg-muted-foreground", x: "63%", y: "2%" },
  { text: "Lost Leads", color: "bg-primary", x: "76%", y: "5%" },
  { text: "Manual Follow-ups", color: "bg-muted-foreground", x: "14%", y: "9%" },
  { text: "Scattered Notes", color: "bg-primary", x: "32%", y: "11%" },
  { text: "Voicemail Tag", color: "bg-muted-foreground", x: "50%", y: "8%" },
  { text: "Language Barriers", color: "bg-primary", x: "66%", y: "10%" },
  { text: "Weekend Silence", color: "bg-muted-foreground", x: "80%", y: "12%" },
  { text: "Slow Replies", color: "bg-primary", x: "20%", y: "15%" },
  { text: "Unlogged Calls", color: "bg-muted-foreground", x: "40%", y: "16%" },
  { text: "Calendar Chaos", color: "bg-primary", x: "58%", y: "14%" },
  { text: "Forgotten Callbacks", color: "bg-muted-foreground", x: "74%", y: "16%" },
];

export default function StaticPillsWrapper() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <KamilCard
        className="w-full h-[400px]"
        background={
          <div className="absolute inset-0 flex items-center justify-center">
            <StaticPills pills={pills} />
          </div>
        }
        borderEffectLocation="card"
      />
    </div>
  );
}
