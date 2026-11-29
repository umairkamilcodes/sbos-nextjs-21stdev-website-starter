"use client";

import { IntegrationDetailCard } from "@/components/ui/integration-detail-card";
import { CalendarClock, CalendarX2, BellRing } from "lucide-react";

// Funnel stage 4: the reschedule & cancel upgrade. No new components —
// three IntegrationDetailCards describing what the upgrade unlocks.
export default function RescheduleUpgradeWrapper() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
      <div className="grid gap-3 sm:grid-cols-3">
        <IntegrationDetailCard
          title="Self-serve reschedule"
          description="Customers move their own appointment in chat — your calendar updates, no phone tag."
          icon={<CalendarClock className="size-6" />}
        />
        <IntegrationDetailCard
          title="Graceful cancellations"
          description="Cancelled slots reopen instantly and the AI offers the time to your waitlist."
          icon={<CalendarX2 className="size-6" />}
        />
        <IntegrationDetailCard
          title="No-show defence"
          description="Reminders before the slot, a nudge after a miss — rebooked without you lifting a finger."
          icon={<BellRing className="size-6" />}
        />
      </div>
    </div>
  );
}
