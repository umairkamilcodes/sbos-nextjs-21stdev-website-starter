export interface Product {
  id: string;
  name: string;
  price: number | string;
  type?: string;
  funnel_id?: string;
  funnel_name?: string;
  description?: string;
}

// Demo catalogue shown when /api/products has nothing to talk to (no SBOS
// account / missing endpoint). Mirrors the shape and funnel names the live
// listUserProducts service returns, so every display component renders.
export const fallbackProductsData: Product[] = [
  {
    id: "ai-receptionist",
    name: "AI Receptionist Quick Start",
    price: 36,
    type: "product",
    funnel_name: "AI Receptionist Funnel",
    description:
      "Your AI receptionist live on WhatsApp, Instagram, web and Telegram in under 30 minutes. One-time, no monthly fee.",
  },
  {
    id: "availability-booking",
    name: "Appointment Booking Agent",
    price: 98,
    type: "product",
    funnel_name: "AI Receptionist Funnel",
    description:
      "Real availability checked mid-chat, bookings landing in your Google Calendar with reminders.",
  },
  {
    id: "appointment-management",
    name: "Search, Reschedule & Cancel",
    price: 198,
    type: "product",
    funnel_name: "AI Receptionist Funnel",
    description:
      "The full appointment lifecycle: customers manage their own bookings, in chat.",
  },
  {
    id: "website-operator",
    name: "SBOS Website Operator",
    price: 397,
    type: "product",
    funnel_name: "AI Receptionist Funnel",
    description:
      "The agent that makes this website live: forms, CRM event sync, analytics, products, content and knowledge.",
  },
  {
    id: "demo-whatsapp-audit",
    name: "WhatsApp Lead Flow Audit",
    price: 148,
    type: "service",
    funnel_name: "WhatsApp Sales Funnel",
    description:
      "A working review of where WhatsApp leads stall and the exact automation to close the gap.",
  },
  {
    id: "demo-whatsapp-install",
    name: "WhatsApp Sales Agent Install",
    price: 298,
    type: "service",
    funnel_name: "WhatsApp Sales Funnel",
    description:
      "Your catalogue, your tone, your calendar — installed on your WhatsApp number end to end.",
  },
  {
    id: "onboarding-call",
    name: "1:1 Strategy Call",
    price: 63,
    type: "service",
    funnel_name: "Coaching Funnel",
    description:
      "Thirty minutes on your setup: what to automate first and what to leave alone.",
  },
  {
    id: "demo-coaching-cohort",
    name: "Operator Coaching Cohort",
    price: 897,
    type: "service",
    funnel_name: "Coaching Funnel",
    description:
      "Weekly group coaching for operators running AI receptionists for their own clients.",
  },
];
