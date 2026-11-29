"use client";

import { useParams } from "next/navigation";
import EmployeeProfile from "@/app/components/employee-profile";

export default function EmployeePage() {
  const params = useParams();
  return <EmployeeProfile employeeId={params.id as string} />;
}
