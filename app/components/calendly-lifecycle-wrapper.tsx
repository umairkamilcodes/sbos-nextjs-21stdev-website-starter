"use client";

import { IntegrationDetailCard } from "@/components/ui/integration-detail-card";
import {
  CalendarSearch,
  CalendarPlus,
  Search,
  CalendarClock,
  CalendarX2,
} from "lucide-react";

// Funnel stage 5: the five Calendly tools — the full appointment lifecycle
// your agent runs inside the conversation.
export default function CalendlyLifecycleWrapper() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <IntegrationDetailCard
          title="Check Availability"
          description="Reads your live calendar and offers real slots in the customer's timezone."
          icon={<CalendarSearch className="size-6" />}
        />
        <IntegrationDetailCard
          title="Book Appointment"
          description="Confirms the meeting in chat — it lands on your calendar and theirs."
          icon={<CalendarPlus className="size-6" />}
        />
        <IntegrationDetailCard
          title="Search Appointments"
          description="Finds a customer's existing booking from just their name or email."
          icon={<Search className="size-6" />}
        />
        <IntegrationDetailCard
          title="Reschedule"
          description="Moves the appointment to a new slot without a single phone call."
          icon={<CalendarClock className="size-6" />}
        />
        <IntegrationDetailCard
          title="Cancel"
          description="Cancels cleanly and frees the slot for the next customer."
          icon={<CalendarX2 className="size-6" />}
        />
      </div>
    </div>
  );
}
