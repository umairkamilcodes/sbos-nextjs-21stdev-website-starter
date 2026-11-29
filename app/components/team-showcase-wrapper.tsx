"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { EmployeesSection } from "@/components/blocks/employees-section";
import { TeamCarousel } from "@/components/blocks/team-carousel";
import { Employee, fallbackEmployeeData } from "@/data/employee-data";

export type SortDirection = "asc" | "desc";

interface TeamShowcaseWrapperProps {
  /**
   * Order employees by display_order. "asc" puts the lowest number first.
   * Applies to both the avatar row and the carousel — they previously
   * disagreed, showing the same people in opposite orders.
   */
  sortDirection?: SortDirection;
  /**
   * Passed to the carousel: true shows only a booking header and calendar in
   * the card modal, false shows the full profile above it.
   */
  calendarOnlyModal?: boolean;
}

/**
 * Standalone team display: avatar hero row + selectable carousel.
 * Pulls live data from /api/employees, falling back to the bundled demo
 * data. Unlike the home wired demo, no ChatKit is attached — selection
 * state is purely local.
 */
export default function TeamShowcaseWrapper({
  sortDirection = "asc",
  calendarOnlyModal = false,
}: TeamShowcaseWrapperProps = {}) {
  const [employees, setEmployees] = useState<Employee[]>(fallbackEmployeeData);
  const [loading, setLoading] = useState(true);
  const [selectedDisplayOrder, setSelectedDisplayOrder] = useState<number | null>(null);
  const currentDisplayOrderRef = useRef<number | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("/api/employees");
        const data = await response.json();
        if (response.ok && data.success && data.data && data.data.length > 0) {
          setEmployees(data.data);
        }
      } catch {
        // fall back silently to bundled data
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  const byDisplayOrder = (a: Employee, b: Employee) =>
    sortDirection === "asc"
      ? a.display_order - b.display_order
      : b.display_order - a.display_order;

  const heroEmployees = employees
    .filter((emp) => emp.display_order >= 1 && emp.display_order <= 5)
    .sort(byDisplayOrder);

  const sortedEmployees = [...employees].sort(byDisplayOrder);

  const handleSelectMember = useCallback((displayOrder: number) => {
    setSelectedDisplayOrder(prev => prev === displayOrder ? null : displayOrder);
    currentDisplayOrderRef.current = displayOrder;
  }, []);

  const handleNavigate = useCallback((direction: 'next' | 'previous') => {
    const currentIdx = sortedEmployees.findIndex(e => e.display_order === currentDisplayOrderRef.current);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const newIdx = direction === 'next'
      ? (baseIdx + 1) % sortedEmployees.length
      : (baseIdx - 1 + sortedEmployees.length) % sortedEmployees.length;
    const newDisplayOrder = sortedEmployees[newIdx].display_order;
    currentDisplayOrderRef.current = newDisplayOrder;
    setSelectedDisplayOrder(newDisplayOrder);
  }, [sortedEmployees]);

  return (
    <div className="flex flex-col gap-12">
      <EmployeesSection
        employees={heroEmployees}
        loading={loading}
        className="flex items-center justify-center min-h-0"
      />
      <TeamCarousel
        employees={sortedEmployees}
        selectedDisplayOrder={selectedDisplayOrder}
        onSelectMember={handleSelectMember}
        onNavigate={handleNavigate}
        calendarOnlyModal={calendarOnlyModal}
      />
    </div>
  );
}
