"use client";

import { useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useScriptWidget } from "@/hooks/use-script-widget";

interface Calendly {
  initInlineWidget: (opts: { url: string; parentElement: Element }) => void;
}

interface TrackingParams {
  product_id?: string;
  product_name?: string;
  product_category?: string;
  keyword?: string;
}

interface CalendarModalProps {
  vendorName: string;
  calendlyUrl: string;
  isOpen: boolean;
  onClose: () => void;
  trackingParams?: TrackingParams;
}

export function CalendarModal({
  vendorName,
  calendlyUrl,
  isOpen,
  onClose,
  trackingParams,
}: CalendarModalProps) {
  const handleInit = useCallback(
    (node: HTMLElement, globalObj: unknown) => {
      // Set required attributes BEFORE Calendly initializes
      // calendar-handler.js looks for .calendly-inline-widget[data-url]
      node.classList.add("calendly-inline-widget");
      node.setAttribute("data-url", calendlyUrl);

      if (trackingParams) {
        const paramsString = new URLSearchParams(
          trackingParams as Record<string, string>
        ).toString();
        node.setAttribute("data-tally-default-params", paramsString);
      }

      // Now initialize Calendly
      const Calendly = globalObj as Calendly;
      Calendly.initInlineWidget({
        url: calendlyUrl,
        parentElement: node,
      });
    },
    [calendlyUrl, trackingParams]
  );

  const { containerRef } = useScriptWidget({
    scriptUrl: "https://assets.calendly.com/assets/external/widget.js",
    globalName: "Calendly",
    onInit: handleInit,
  });

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent
        className="max-w-3xl w-[95vw] max-h-[90vh] overflow-y-auto p-0"
        showCloseButton={true}
      >
        {/* Header */}
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold">
            Book Appointment with {vendorName}
          </DialogTitle>
        </DialogHeader>

        {/* Calendly Widget Container */}
        <div className="p-6 pt-4">
          <div
            ref={containerRef}
            className="w-full h-[600px] rounded-lg overflow-hidden"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
