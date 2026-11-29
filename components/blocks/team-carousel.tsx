"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";
import { Employee, fallbackEmployeeData } from "@/data/employee-data";
import { EmployeeModal } from "@/components/ui/employee-modal";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface TeamCarouselProps {
  employees?: Employee[];
  className?: string;
  loop?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
  selectedDisplayOrder?: number | null;
  onSelectMember?: (displayOrder: number) => void;
  onNavigate?: (direction: "next" | "previous") => void;
  /**
   * When true the card modal shows only a booking header and the calendar.
   * When false it shows the full profile — photo, bio, location, languages
   * and expertise — above the calendar, matching the avatar row.
   */
  calendarOnlyModal?: boolean;
}

const TeamCarousel = ({
  employees = fallbackEmployeeData,
  className,
  loop = true,
  showNavigation = true,
  showPagination = true,
  selectedDisplayOrder,
  onSelectMember,
  onNavigate,
  calendarOnlyModal = false,
}: TeamCarouselProps) => {
  return (
    <div className="flex h-full w-full items-center justify-center overflow-hidden bg-transparent">
      <Carousel_006
        employees={employees}
        className={className}
        loop={loop}
        showNavigation={showNavigation}
        showPagination={showPagination}
        selectedDisplayOrder={selectedDisplayOrder}
        onSelectMember={onSelectMember}
        onNavigate={onNavigate}
        calendarOnlyModal={calendarOnlyModal}
      />
    </div>
  );
};

interface Carousel_006Props {
  employees: Employee[];
  className?: string;
  loop?: boolean;
  showNavigation?: boolean;
  showPagination?: boolean;
  selectedDisplayOrder?: number | null;
  onSelectMember?: (displayOrder: number) => void;
  onNavigate?: (direction: "next" | "previous") => void;
  calendarOnlyModal?: boolean;
}

const Carousel_006 = ({
  employees,
  className,
  loop = true,
  showNavigation = true,
  showPagination = true,
  selectedDisplayOrder,
  onSelectMember,
  onNavigate,
  calendarOnlyModal = false,
}: Carousel_006Props) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [calendarModalEmployee, setCalendarModalEmployee] = useState<Employee | null>(null);

  const cubicBezierTiming = "cubic-bezier(0.16, 1, 0.3, 1)";

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  useEffect(() => {
    if (api && selectedDisplayOrder !== null && selectedDisplayOrder !== undefined) {
      const index = employees.findIndex(e => e.display_order === selectedDisplayOrder);
      if (index !== -1) {
        api.scrollTo(index);
      }
    }
  }, [api, selectedDisplayOrder, employees]);

  const renderEmployeeCard = (employee: Employee, index: number) => {
    const isHighlighted = selectedDisplayOrder === employee.display_order;
    const isActive = current === index;
    const nameParts = employee.name.split(" ");
    const firstName = nameParts[0] || "";
    const lastName = nameParts.slice(1).join(" ") || "";

    const cornerAccentClass = cn(
      "absolute bg-primary transition-opacity duration-200",
      isActive || isHighlighted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
    );

    return (
      <div
        className={cn(
          "h-full w-full overflow-hidden cursor-pointer transition-[clip-path,transform] duration-300 will-change-transform",
          isHighlighted && "ring-2 ring-primary shadow-2xl shadow-primary/20"
        )}
        style={{
          clipPath: isActive ? "inset(0 0 0 0)" : "inset(12% 0 12% 0)",
          transform: isHighlighted ? "scale(1.05)" : "scale(1)",
          transitionTimingFunction: cubicBezierTiming,
        }}
      >
        <div
          className={cn(
            "absolute -inset-1 border transition-[border-color] duration-300 z-10 pointer-events-none",
            isActive || isHighlighted ? "border-primary/40" : "border-transparent"
          )}
        />

        <div className="group relative h-full w-full overflow-hidden">
          <Image
            className={cn(
              "h-full w-full object-cover object-top transition-[filter,transform] duration-300 will-change-transform",
              isHighlighted ? "grayscale-0 scale-105" : "grayscale group-hover:grayscale-0 group-hover:scale-102"
            )}
            src={employee.image_url}
            alt={employee.name}
            width={826}
            height={1239}
          />

          {/* Corner accents */}
          <div className={cn(cornerAccentClass, "left-3 top-3 h-6 w-px")} />
          <div className={cn(cornerAccentClass, "left-3 top-3 h-px w-6")} />
          <div className={cn(cornerAccentClass, "bottom-16 right-3 h-6 w-px")} />
          <div className={cn(cornerAccentClass, "bottom-16 right-3 h-px w-6")} />

          {/* Bottom info panel */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#172554]/80 via-[#172554]/40 to-transparent px-4 pb-4 pt-16">
            <div className="flex justify-between items-start mb-2">
              <span className="font-mono text-xs tracking-wider text-white/50">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="text-base font-bold tracking-tight text-white">
              {firstName}
              {lastName && <span className="text-primary/60">_</span>}
              {lastName}
            </h3>

            <div className={cn(
              "mt-2 flex items-center gap-2 transition-[transform,opacity] duration-200",
              isActive || isHighlighted ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
            )}>
              <div className="h-3 w-0.5 bg-primary" />
              <span className="text-xs uppercase tracking-wider text-white/70">
                {employee.job_title}
              </span>
            </div>

            {employee.calendar_link && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCalendarModalEmployee(employee);
                }}
                className={cn(
                  "mt-3 inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono tracking-wide border border-white/30 text-white/90 transition-[transform,opacity,background-color,border-color] duration-200 hover:bg-white/10 hover:border-white/50 cursor-pointer",
                  isActive || isHighlighted ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                )}
              >
                See Calendar
                <span className="text-primary">→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Carousel
      setApi={setApi}
      className={cn("w-full", className)}
      opts={{
        loop,
        slidesToScroll: 1,
      }}
    >
      <CarouselContent className="flex h-125 w-full">
        {employees.map((employee, index) => (
          <CarouselItem
            key={employee.display_order}
            className="relative flex h-[81.5%] w-full basis-[73%] items-center justify-center sm:basis-[50%] md:basis-[30%] lg:basis-[25%] xl:basis-[21%]"
            onClick={() => onSelectMember?.(employee.display_order)}
          >
            {renderEmployeeCard(employee, index)}
          </CarouselItem>
        ))}
      </CarouselContent>

      <EmployeeModal
        employee={calendarModalEmployee}
        isOpen={calendarModalEmployee !== null}
        onClose={() => setCalendarModalEmployee(null)}
        calendarOnly={calendarOnlyModal}
      />
    </Carousel>
  );
};

export { TeamCarousel };

/**
 * Skiper 54 Carousel_006 — React + Framer Motion
 * Built with shadcn/ui And Embla Carousel - Read docs to learn more https://ui.shadcn.com/docs/components/carousel https://embla-carousel.com/
 *
 * Illustrations by AarzooAly - https://x.com/AarzooAly
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Feedback and contributions are welcome.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.in
 * Twitter: https://x.com/Gur__vi
 */
