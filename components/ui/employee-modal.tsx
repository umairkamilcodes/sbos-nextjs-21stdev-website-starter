"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
} from "@/components/ui/dialog";
import { ModalHeader } from "@/components/ui/modal-header";
import { Skeleton } from "@/components/ui/skeleton";
import { Employee } from "@/data/employee-data";
import { useScriptWidget } from "@/hooks/use-script-widget";
import {
  buildCalendlyUrl,
  isCalendlyUrl,
  CALENDLY_SCRIPT_URL,
  type CalendlySDK,
} from "@/lib/calendly";

interface CalendlyWidgetProps {
  calendlyUrl: string;
  employeeName: string;
  height?: string;
}

/**
 * Renders a booking link. Calendly URLs go through Calendly's SDK for the
 * styled inline widget; anything else (a self-hosted booking page, another
 * scheduler) is embedded as a plain iframe, since the SDK only understands
 * calendly.com and would render nothing.
 */
function CalendlyWidget({ calendlyUrl, employeeName, height = "600px" }: CalendlyWidgetProps) {
  if (!calendlyUrl) return null;

  return isCalendlyUrl(calendlyUrl) ? (
    <CalendlySdkWidget
      calendlyUrl={calendlyUrl}
      employeeName={employeeName}
      height={height}
    />
  ) : (
    <iframe
      src={buildCalendlyUrl(calendlyUrl)}
      title={`Book a meeting with ${employeeName}`}
      className="w-full rounded-lg border-0"
      style={{ height }}
    />
  );
}

function CalendlySdkWidget({ calendlyUrl, employeeName, height = "600px" }: CalendlyWidgetProps) {
  const fullUrl = buildCalendlyUrl(calendlyUrl);

  const handleInit = useCallback(
    (node: HTMLElement, globalObj: unknown) => {
      const trackingParams = {
        product_id: "001",
        product_name: `SBOS-${employeeName}`,
        product_category: "demo",
        keyword: "ai employees for business",  // TODO: Replace with actual SEO keyword
      };

      // Set required attributes BEFORE Calendly initializes
      // calendar-handler.js looks for .calendly-inline-widget[data-url]
      node.classList.add("calendly-inline-widget");
      node.setAttribute("data-url", fullUrl);

      const paramsString = new URLSearchParams(
        trackingParams as Record<string, string>
      ).toString();
      node.setAttribute("data-tally-default-params", paramsString);

      // Initialize Calendly widget
      const Calendly = globalObj as CalendlySDK;
      Calendly.initInlineWidget({
        url: fullUrl,
        parentElement: node,
      });
    },
    [fullUrl, employeeName]
  );

  const { containerRef } = useScriptWidget({
    scriptUrl: CALENDLY_SCRIPT_URL,
    globalName: "Calendly",
    onInit: handleInit,
  });

  return (
    <div
      ref={containerRef}
      className="w-full rounded-lg overflow-hidden"
      style={{ height }}
    />
  );
}

interface EmployeeModalProps {
  employeeId?: string | null;
  isOpen: boolean;
  onClose: () => void;
  fallbackEmployee?: Employee | null;
  /** When true, shows a simplified header with only the calendar iframe */
  calendarOnly?: boolean;
  /** Direct employee data - when provided, skips API fetch */
  employee?: Employee | null;
}

export function EmployeeModal({
  employeeId,
  isOpen,
  onClose,
  fallbackEmployee,
  calendarOnly = false,
  employee: directEmployee,
}: EmployeeModalProps) {
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If direct employee data is provided, use it directly
    if (directEmployee) {
      setEmployee(directEmployee);
      return;
    }

    if (isOpen && employeeId) {
      fetchEmployeeDetails();
    } else {
      setEmployee(null);
    }
  }, [isOpen, employeeId, directEmployee]);

  const fetchEmployeeDetails = async () => {
    if (!employeeId) return;

    setLoading(true);

    try {
      const response = await fetch(`/api/employees/${employeeId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch employee details");
      }

      if (data.success && data.data) {
        setEmployee(data.data);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      console.error("Failed to fetch employee, using fallback:", err);
      if (fallbackEmployee) {
        setEmployee(fallbackEmployee);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent
        className={`${calendarOnly ? "!max-w-4xl" : "!max-w-6xl"} w-[95vw] max-h-[90vh] overflow-y-auto p-0`}
        showCloseButton={true}
      >
        {loading ? (
          <EmployeeModalSkeleton calendarOnly={calendarOnly} />
        ) : employee ? (
          <>
            {calendarOnly ? (
              <>
                {/* Simplified header for calendar-only mode */}
                <DialogHeader className="p-6 pb-4">
                  <div>
                    <h2 className="text-xl font-bold">
                      Book a meeting with {employee.name}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {employee.job_title}
                    </p>
                  </div>
                </DialogHeader>

                {/* Calendar */}
                <div className="px-6 pb-6">
                  <CalendlyWidget
                    calendlyUrl={employee.calendar_link}
                    employeeName={employee.name}
                    height="550px"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Full header with ModalHeader component */}
                <DialogHeader className="p-6 pb-0">
                  <ModalHeader
                    name={employee.name}
                    imageUrl={employee.image_url}
                    jobTitle={employee.job_title}
                    location={employee.location}
                    timezone={employee.timezone}
                    languages={employee.languages}
                    description={employee.bio}
                    tags={employee.expertise}
                  />
                </DialogHeader>

                {/* Calendar - Full Width */}
                <div className="px-6 pt-0 pb-6">
                  <CalendlyWidget
                    calendlyUrl={employee.calendar_link}
                    employeeName={employee.name}
                    height="600px"
                  />
                </div>
              </>
            )}
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function EmployeeModalSkeleton({ calendarOnly = false }: { calendarOnly?: boolean }) {
  return (
    <div>
      {calendarOnly ? (
        <>
          {/* Simplified header skeleton */}
          <div className="p-6 pb-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-64" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>

          {/* Calendar skeleton */}
          <div className="px-6 pb-6">
            <Skeleton className="h-[500px] lg:h-[550px] w-full rounded-lg" />
          </div>
        </>
      ) : (
        <>
          {/* Full header skeleton */}
          <div className="p-6 pb-0">
            <div className="flex gap-4">
              <Skeleton className="w-20 h-20 rounded-full shrink-0" />
              <div className="flex flex-col gap-2 flex-1">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
                <div className="flex gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <Skeleton className="h-4 w-full max-w-lg" />
                <div className="flex gap-2 mt-1">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-20" />
                  <Skeleton className="h-5 w-14" />
                </div>
              </div>
            </div>
          </div>

          {/* Calendar skeleton */}
          <div className="px-6 pt-0 pb-6">
            <Skeleton className="h-[500px] lg:h-[600px] w-full" />
          </div>
        </>
      )}
    </div>
  );
}
