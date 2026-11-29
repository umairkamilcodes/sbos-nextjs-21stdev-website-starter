import EmailCaptureShowcaseWrapper from "./components/email-capture-showcase-wrapper";
import TallyEmbedsWrapper from "./components/tally-embeds-wrapper";
import LogsTableWrapper from "./components/logs-table-wrapper";
import ChartsShowcaseWrapper from "./components/charts-showcase-wrapper";
import ShadcnChartsWrapper from "./components/shadcn-charts-wrapper";
import ChatKitCalendarWrapper from "@/app/components/chatkit-calendar-wrapper";
import VerticalVideoWrapper from "@/app/components/vertical-video-wrapper";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";
import Link from "next/link";

export const metadata = {
  title: "Embeds, Forms, Data & Charts",
  description: "Capture forms, Tally embeds, live tables and analytics charts.",
};

export default function FormsSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Embeds, Forms, Data &amp; Charts
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Everything that captures or displays data — forms feeding the
          Lead/Purchase pipeline, third-party embeds, live tables and charts.
        </p>
      </div>

      <SectionLabel>Email Capture — both layouts</SectionLabel>
      <EmailCaptureShowcaseWrapper />

      <SectionLabel>Tally Forms — Lead &amp; Payment</SectionLabel>
      <p className="mb-6 -mt-2 text-sm text-muted-foreground">
        form-handler.js turns these submissions into Lead / Purchase goals via
        dataLayer. Swap in your Tally form IDs to test.
      </p>
      <TallyEmbedsWrapper />

      <SectionLabel>Booking Embeds</SectionLabel>
      <p className="mb-6 -mt-2 text-sm text-muted-foreground">
        Calendly inline embed lives on{" "}
        <Link href="/book-call" className="underline">
          /book-call
        </Link>{" "}
        (calendar-handler.js turns bookings into Lead goals). Below: the
        ChatKit + Google Calendar pair.
      </p>
      <ChatKitCalendarWrapper />

      <SectionLabel>Media Embed — Vertical Video</SectionLabel>
      <VerticalVideoWrapper />

      <SectionLabel>Data — Logs Table</SectionLabel>
      <LogsTableWrapper />

      <SectionLabel>Charts — Pre-built Displays</SectionLabel>
      <ChartsShowcaseWrapper />

      <SectionLabel>Charts — shadcn Composition (ChartContainer)</SectionLabel>
      <p className="mb-6 -mt-2 text-sm text-muted-foreground">
        The pattern for new charts: Recharts primitives inside ChartContainer,
        colors from the chart config via the --chart-N tokens.
      </p>
      <ShadcnChartsWrapper />
    </main>
  );
}
