"use client";

import {
  IntegrationConnectionsBlock,
  type IntegrationNode,
  type IntegrationConnection,
} from "@/components/blocks/integration-connections-block";
import {
  Database,
  Bot,
  Settings2,
  CheckCircle,
  CalendarPlus,
  Filter,
  BookOpen,
  Package,
  Users,
  LineChart,
} from "lucide-react";

// Columns: configure hub → the skills/knowledge you add → the receptionist
// matching visitors → CRM + analytics → outcomes.
const nodes: IntegrationNode[] = [
  {
    id: "configure",
    icon: <Settings2 className="size-6" />,
    title: "Configure Your AI Agents",
    description: "Everything is set up once, from one place",
    position: { x: 20, y: 220 },
  },
  {
    id: "booking-tools",
    icon: <CalendarPlus className="size-6" />,
    title: "Appointment booking tools",
    description: "Check availability, book, reschedule, cancel",
    position: { x: 270, y: 0 },
  },
  {
    id: "lead-qualification",
    icon: <Filter className="size-6" />,
    title: "Lead qualification skills",
    description: "Qualify every visitor before they leave",
    position: { x: 270, y: 110 },
  },
  {
    id: "knowledge",
    icon: <BookOpen className="size-6" />,
    title: "Company knowledge",
    description: "Your docs, policies and answers",
    position: { x: 270, y: 220 },
  },
  {
    id: "products",
    icon: <Package className="size-6" />,
    title: "Products & services",
    description: "Your full catalogue, with pricing",
    position: { x: 270, y: 330 },
  },
  {
    id: "employees",
    icon: <Users className="size-6" />,
    title: "Employees & services",
    description: "Who does what, and when they're free",
    position: { x: 270, y: 440 },
  },
  {
    id: "receptionist",
    icon: <Bot className="size-6" />,
    title: "AI Receptionist",
    description: "Matches visitors to products or services",
    position: { x: 520, y: 220 },
  },
  {
    id: "crm",
    icon: <Database className="size-6" />,
    title: "Your CRM",
    description: "Every lead and conversation, logged",
    position: { x: 770, y: 110 },
  },
  {
    id: "analytics",
    icon: <LineChart className="size-6" />,
    title: "Your Website analytics",
    description: "Visitors, sources and conversions tracked",
    position: { x: 770, y: 330 },
  },
  {
    id: "outcomes",
    icon: <CheckCircle className="size-6" />,
    title: "Outcomes",
    list: ["Bookings on calendar", "Payments collected", "Follow-ups sent"],
    position: { x: 1020, y: 220 },
  },
];

const connections: IntegrationConnection[] = [
  { from: "configure", to: "booking-tools" },
  { from: "configure", to: "lead-qualification" },
  { from: "configure", to: "knowledge" },
  { from: "configure", to: "products" },
  { from: "configure", to: "employees" },
  { from: "booking-tools", to: "receptionist" },
  { from: "lead-qualification", to: "receptionist" },
  { from: "knowledge", to: "receptionist" },
  { from: "products", to: "receptionist" },
  { from: "employees", to: "receptionist" },
  { from: "receptionist", to: "crm" },
  { from: "receptionist", to: "analytics" },
  { from: "crm", to: "outcomes" },
  { from: "analytics", to: "outcomes" },
];

export default function IntegrationConnectionsWrapper() {
  return (
    <div className="mx-auto max-w-7xl">
      <IntegrationConnectionsBlock
        nodes={nodes}
        connections={connections}
        title="How your AI Receptionist & Website work together to convert leads into customers"
        description="Configure your AI agents once — booking tools, lead qualification, company knowledge, products and your team. The receptionist matches every visitor to the right product or service, your CRM and analytics capture it all, and the outcomes land on your calendar."
      />
    </div>
  );
}
