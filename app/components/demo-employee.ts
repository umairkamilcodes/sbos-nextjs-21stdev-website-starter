import type { Employee } from "@/data/employee-data";

/**
 * Builds a full Employee record from partial demo data so any showcase
 * wrapper can open the shared EmployeeModal (which expects the Employee
 * shape) without an API round-trip.
 */
export function makeDemoEmployee(overrides: Partial<Employee> & { name: string }): Employee {
  return {
    document_id: `demo-${overrides.name.toLowerCase().replace(/\s+/g, "-")}`,
    email: "demo@example.com",
    phone: "+14165550100",
    bio: "",
    job_title: "",
    image_url: "",
    expertise: [],
    languages: ["English"],
    calendar_link: "https://calendly.com/newsletter-umairkamil/30-minute-meeting-clone",
    timezone: "America/Toronto",
    location: "Toronto, ON",
    crm_user_id: "CRM-DEMO",
    crm: "HubSpot",
    status: "active",
    display_order: 99,
    role: "",
    created_by: "demo",
    created_at: new Date("2024-01-01").toISOString(),
    last_updated: new Date("2024-01-01").toISOString(),
    user_id: "demo",
    ...overrides,
  };
}
