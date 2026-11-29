import EmployeeProfile from "@/app/components/employee-profile";

export const metadata = {
  title: "About — Second Brain OS",
  description: "The person behind this business.",
};

// Same view as /employee/[id], pinned to one pre-configured record.
// ABOUT_EMPLOYEE_ID is read at build/render time server-side and passed down;
// unset falls back to the first bundled demo employee.
export default function AboutPage() {
  const aboutId = process.env.ABOUT_EMPLOYEE_ID || "emp001";
  return <EmployeeProfile employeeId={aboutId} />;
}
