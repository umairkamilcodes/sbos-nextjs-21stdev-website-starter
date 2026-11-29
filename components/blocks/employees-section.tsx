"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";
import { EmployeeModal } from "@/components/ui/employee-modal";
import { Employee, fallbackEmployeeData } from "@/data/employee-data";
import { Pyramid, Castle, Mountain, TowerControl, Building } from "lucide-react";

const icons = [
  <Pyramid key="pyramid" className="h-6 w-6" />,
  <Castle key="castle" className="h-6 w-6" />,
  <Mountain key="mountain" className="h-6 w-6" />,
  <TowerControl key="tower" className="h-6 w-6" />,
  <Building key="building" className="h-6 w-6" />,
];

function employeeToCardItem(employee: Employee, index: number): CardItem {
  return {
    id: employee.document_id,
    title: employee.name,
    description: `${employee.job_title}. ${employee.bio.slice(0, 80)}...`,
    imgSrc: employee.image_url,
    icon: icons[index % icons.length],
  };
}

interface EmployeesSectionProps {
  /** Optional pre-fetched employees. If provided, skips internal fetch. */
  employees?: Employee[];
  /** Optional loading state from parent. */
  loading?: boolean;
  className?: string;
}

export function EmployeesSection({
  employees: externalEmployees,
  loading: externalLoading,
  className,
}: EmployeesSectionProps) {
  const [internalEmployees, setInternalEmployees] = useState<Employee[]>(fallbackEmployeeData);
  const [internalLoading, setInternalLoading] = useState(true);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use external data if provided, otherwise use internal state
  const employees = externalEmployees ?? internalEmployees;
  const loading = externalLoading ?? internalLoading;

  // Only fetch if no external employees provided
  useEffect(() => {
    if (externalEmployees) {
      setInternalLoading(false);
      return;
    }
    fetchEmployees();
  }, [externalEmployees]);

  const fetchEmployees = async () => {
    try {
      const response = await fetch("/api/employees");
      const data = await response.json();

      if (response.ok && data.success && data.data && data.data.length > 0) {
        setInternalEmployees(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch employees, using fallback data:", error);
    } finally {
      setInternalLoading(false);
    }
  };

  const handleCardClick = (id: string | number) => {
    setSelectedEmployeeId(String(id));
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedEmployeeId(null);
  };

  const selectedEmployee = selectedEmployeeId
    ? employees.find((emp) => emp.document_id === selectedEmployeeId) || null
    : null;

  const cardItems = employees.map((emp, index) => employeeToCardItem(emp, index));

  if (loading) {
    return (
      <div className={className}>
        <div className="flex items-center justify-center h-[500px]">
          <div className="animate-pulse flex flex-col items-center gap-4">
            <div className="h-8 w-48 bg-muted rounded" />
            <div className="h-4 w-32 bg-muted rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        <ExpandingCards
          items={cardItems}
          defaultActiveIndex={0}
          onCardClick={handleCardClick}
          className="md:!h-full"
        />
      </motion.div>

      <EmployeeModal
        employeeId={selectedEmployeeId}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        fallbackEmployee={selectedEmployee}
      />
    </>
  );
}
