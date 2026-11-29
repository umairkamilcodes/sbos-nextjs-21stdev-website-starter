"use client";

import { useCallback } from "react";
import { BGPattern } from "@/components/ui/bg-pattern";
import { useScriptWidget } from "@/hooks/use-script-widget";
import {
  buildCalendlyUrl,
  isCalendlyUrl,
  CALENDLY_SCRIPT_URL,
  type CalendlySDK,
} from "@/lib/calendly";

// Your booking page. A calendly.com URL is embedded with Calendly's SDK;
// anything else is embedded as a plain iframe.
const CALENDLY_BASE_URL = "https://agents.umairkamil.com/book-a-call";

const TRACKING_PARAMS = {
  product_id: "001",
  product_name: "SBOS-BOOK-CALL",
  product_category: "demo",
  keyword: "ai employees for business",
};

export default function BookCallPage() {
  const fullUrl = buildCalendlyUrl(CALENDLY_BASE_URL);
  const useCalendlySdk = isCalendlyUrl(CALENDLY_BASE_URL);

  const handleInit = useCallback(
    (node: HTMLElement, globalObj: unknown) => {
      if (!useCalendlySdk) return;

      // Set required attributes BEFORE Calendly initializes
      // calendar-handler.js looks for .calendly-inline-widget[data-url]
      node.classList.add("calendly-inline-widget");
      node.setAttribute("data-url", fullUrl);

      const paramsString = new URLSearchParams(
        TRACKING_PARAMS as Record<string, string>
      ).toString();
      node.setAttribute("data-tally-default-params", paramsString);

      // Initialize Calendly widget
      const Calendly = globalObj as CalendlySDK;
      Calendly.initInlineWidget({
        url: fullUrl,
        parentElement: node,
      });
    },
    [fullUrl, useCalendlySdk]
  );

  const { containerRef } = useScriptWidget({
    scriptUrl: CALENDLY_SCRIPT_URL,
    globalName: "Calendly",
    onInit: handleInit,
  });

  return (
    <div className="relative min-h-screen overflow-hidden">
      <BGPattern
        variant="grid"
        mask="fade-edges"
        fill="currentColor"
        size={40}
        className="fixed inset-0 z-0 opacity-15 text-foreground"
      />

      <div className="relative z-10 max-w-4xl mx-auto p-8 lg:p-12">
        <h1 className="text-3xl font-semibold text-foreground mb-2 text-center">
          Book a Call
        </h1>
        <p className="text-muted-foreground text-center mb-8">
          Schedule a time that works for you.
        </p>

        {useCalendlySdk ? (
          <div
            ref={containerRef}
            className="w-full rounded-lg overflow-hidden"
            style={{ height: "700px" }}
          />
        ) : (
          <iframe
            src={fullUrl}
            title="Book a call"
            className="w-full rounded-lg border-0"
            style={{ height: "700px" }}
          />
        )}
      </div>
    </div>
  );
}
