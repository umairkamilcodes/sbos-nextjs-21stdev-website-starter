"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { BlogPostsCarousel } from "@/components/blocks/blog-posts-carousel";
import { FeaturedSpotlight } from "@/components/ui/feature-spotlight";
import { Skeleton } from "@/components/ui/skeleton";
import { Employee, fallbackEmployeeData } from "@/data/employee-data";
import { BGPattern } from "@/components/ui/bg-pattern";
import { useScriptWidget } from "@/hooks/use-script-widget";
import {
  buildCalendlyUrl,
  isCalendlyUrl,
  CALENDLY_SCRIPT_URL,
  type CalendlySDK,
} from "@/lib/calendly";

// Shared profile view: renders one employee record with booking embed.
// Used by /employee/[id] (route param) and /about (env-configured record id).
export default function EmployeeProfile({ employeeId }: { employeeId: string }) {
  const router = useRouter();

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (employeeId) {
      fetchEmployeeDetails();
    }
  }, [employeeId]);

  const fetchEmployeeDetails = async () => {
    setLoading(true);
    setError(null);

    try {
      // A 404 is a real answer — this employee does not exist, so redirect.
      // Anything else (network blip, 5xx, cold start) is worth one retry
      // before bouncing someone off a page that may well be valid.
      let response = await fetch(`/api/employees/${employeeId}`).catch(() => null);

      if (!response || (response.status >= 500 && response.status !== 404)) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        response = await fetch(`/api/employees/${employeeId}`).catch(() => null);
      }

      if (!response) {
        throw new Error("Failed to reach the employee service");
      }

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
      // Only the bundled demo ids fall back to demo data. Any other id is a
      // real lookup that failed, and must surface rather than silently
      // render someone else's profile.
      console.error("Failed to fetch employee, checking fallback:", err);
      const fallback = fallbackEmployeeData.find(
        (emp) => emp.document_id === employeeId
      );
      if (fallback) {
        setEmployee(fallback);
      } else {
        setError(err instanceof Error ? err.message : "Failed to load employee");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!loading && (error || !employee)) {
      router.replace("/book-call");
    }
  }, [loading, error, employee, router]);

  const calendarLink = employee?.calendar_link || "";
  const fullCalendlyUrl = buildCalendlyUrl(calendarLink);
  // Calendly's SDK only understands calendly.com. A link to anything else —
  // a self-hosted booking page, another scheduler — is embedded as a plain
  // iframe instead, so the widget area is never silently blank.
  const useCalendlySdk = isCalendlyUrl(calendarLink);

  const handleCalendlyInit = useCallback(
    (node: HTMLElement, globalObj: unknown) => {
      if (!useCalendlySdk) return;

      const trackingParams = {
        product_id: "001",
        product_name: `SBOS-${employee?.name || "UNKNOWN"}`,
        product_category: "demo",
        keyword: "ai employees for business",
      };

      // Set required attributes BEFORE Calendly initializes
      // calendar-handler.js looks for .calendly-inline-widget[data-url]
      node.classList.add("calendly-inline-widget");
      node.setAttribute("data-url", fullCalendlyUrl);

      const paramsString = new URLSearchParams(
        trackingParams as Record<string, string>
      ).toString();
      node.setAttribute("data-tally-default-params", paramsString);

      // Initialize Calendly widget
      const Calendly = globalObj as CalendlySDK;
      Calendly.initInlineWidget({
        url: fullCalendlyUrl,
        parentElement: node,
      });
    },
    [fullCalendlyUrl, employee?.name, useCalendlySdk]
  );

  const { containerRef: calendlyContainerRef } = useScriptWidget({
    scriptUrl: CALENDLY_SCRIPT_URL,
    globalName: "Calendly",
    onInit: handleCalendlyInit,
  });

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-6xl mx-auto p-6">
          <EmployeePageSkeleton />
        </div>
      </div>
    );
  }

  if (error || !employee) {
    return null;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Checkerboard Background */}
      <BGPattern
        variant="grid"
        mask="fade-edges"
        fill="currentColor"
        size={40}
        className="fixed inset-0 z-0 opacity-15 text-foreground"
      />

      {/* Gradient Orbs - Using theme primary color (reduced blur for GPU performance) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute right-[-20%] top-[-20%] w-[40%] h-[40%] rounded-full bg-primary/40 dark:bg-primary/20 blur-3xl" />
        <div className="absolute right-[10%] top-[-10%] w-[20%] h-[20%] rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute left-[-10%] bottom-[-20%] w-[40%] h-[40%] rounded-full bg-primary/40 dark:bg-primary/20 blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto p-8 lg:p-12 space-y-12">
        {/* Feature Spotlight */}
        <FeaturedSpotlight
          name={employee.name}
          imageUrl={employee.image_url}
          jobTitle={employee.job_title}
          location={employee.location}
          timezone={employee.timezone}
          languages={employee.languages}
          description={employee.bio}
          tags={employee.expertise}
        />

        {/* Gallery */}
        <BlogPostsCarousel
          employeeName={employee.name}
          employeeAvatar={employee.image_url}
        />

        {/* Booking: Calendly widget, or a plain iframe for other hosts.
            Keyed off the built URL: a malformed calendar_link builds to ""
            and hides the section instead of rendering an empty embed. */}
        {fullCalendlyUrl && (
          <div className="w-[calc(100%+4rem)] -mx-8 lg:w-[calc(100%+6rem)] lg:-mx-12">
            {useCalendlySdk ? (
              <div
                ref={calendlyContainerRef}
                className="w-full rounded-lg overflow-hidden"
                style={{ height: "700px" }}
              />
            ) : (
              <iframe
                src={fullCalendlyUrl}
                title={`Book a meeting with ${employee.name}`}
                className="w-full rounded-lg border-0"
                style={{ height: "700px" }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function EmployeePageSkeleton() {
  return (
    <div className="space-y-12">
      {/* Featured Spotlight Skeleton */}
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-12 lg:gap-16">
        {/* Left: Text Block */}
        <div className="flex w-full max-w-150 shrink-0 flex-col items-center text-center md:w-125 md:items-start md:text-left lg:w-150 lg:pt-4">
          {/* Job title label - right aligned */}
          <div className="mb-6 flex items-center gap-3 self-end md:mb-8 md:gap-4">
            <Skeleton className="h-8 w-1 md:h-10 md:w-1.5" />
            <Skeleton className="h-4 w-32 md:w-40" />
          </div>

          {/* Name */}
          <div className="self-center">
            <Skeleton className="h-10 w-64 sm:h-12 sm:w-80 md:h-12 lg:h-14 lg:w-96" />
          </div>

          {/* Location, Timezone, Languages row */}
          <div className="mt-4 flex flex-wrap items-center gap-3 md:gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-16" />
          </div>

          {/* Description box */}
          <div className="mt-6 self-start text-left md:mt-8 lg:mt-10 w-full">
            <div className="bg-muted/30 p-4 border-l-2 border-muted">
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>

          {/* Numbered Expertise Tags */}
          <div className="mt-6 w-full md:mt-8 lg:mt-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-5">
              {[1, 2, 3, 4, 5].map((index) => (
                <div key={index} className="flex items-start gap-3">
                  <Skeleton className="h-6 w-8 shrink-0 md:h-7" />
                  <Skeleton className="h-4 w-24 mt-1" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Image Block */}
        <div className="relative">
          <div className="absolute -inset-3 border border-muted md:-inset-4" />
          <Skeleton className="h-70 w-65 sm:h-80 sm:w-75 md:h-90 md:w-80 lg:h-105 lg:w-95" />
        </div>
      </div>

      {/* BlogPostsCarousel Skeleton */}
      <section className="pt-4 pb-8 -mx-8 lg:-mx-12">
        <div className="w-full">
          {/* Header */}
          <div className="mb-2 flex items-center justify-end px-8 md:mb-3 lg:px-12">
            <div className="flex items-center gap-3 md:gap-4">
              <Skeleton className="h-4 w-48 md:w-64" />
              <Skeleton className="h-px w-8" />
            </div>
          </div>

          {/* Carousel area */}
          <div className="relative h-[32rem] w-full flex items-center justify-center">
            <Skeleton className="h-96 w-72 rounded-lg" />
          </div>

          {/* Pagination dots */}
          <div className="mt-4 flex justify-center gap-2">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-1.5 w-1.5 rounded-full" />
            ))}
          </div>
        </div>
      </section>

      {/* Calendly Skeleton */}
      <div className="w-[calc(100%+4rem)] -mx-8 lg:w-[calc(100%+6rem)] lg:-mx-12">
        <Skeleton className="w-full h-[700px] rounded-lg" />
      </div>
    </div>
  );
}

