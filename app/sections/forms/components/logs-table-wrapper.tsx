"use client";

import { useState } from "react";
import { LogsTable, type SbosLog } from "@/components/blocks/logs-table";

// Demo SBOS service logs. In production these come from the billing/logging
// API with cursor pagination — loadMore here just reveals the next page of
// the local set to exercise the same props.
const ALL_LOGS: SbosLog[] = [
  { id: "log-01", service_id: "svc-1", service_name: "processUserDomainEvent", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T09:41:12Z" },
  { id: "log-02", service_id: "svc-2", service_name: "returnGTMConfig", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T09:38:03Z" },
  { id: "log-03", service_id: "svc-3", service_name: "listUserProducts", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T09:31:44Z" },
  { id: "log-04", service_id: "svc-4", service_name: "sendEmailWithBird", status_code: 402, success: false, billing_type: "Standard", credits_cost: 0, error: "Insufficient credits", created_at: "2026-08-23T08:57:20Z" },
  { id: "log-05", service_id: "svc-1", service_name: "processUserDomainEvent", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T08:44:09Z" },
  { id: "log-06", service_id: "svc-5", service_name: "searchMyKnowledge", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T08:21:37Z" },
  { id: "log-07", service_id: "svc-6", service_name: "createcalendlycontactmeeting", status_code: 500, success: false, billing_type: "Standard", credits_cost: 0, error: "Upstream Calendly timeout after 15s", created_at: "2026-08-23T07:59:58Z" },
  { id: "log-08", service_id: "svc-3", service_name: "listUserProducts", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T07:45:16Z" },
  { id: "log-09", service_id: "svc-7", service_name: "addUserProducts", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T07:12:41Z" },
  { id: "log-10", service_id: "svc-2", service_name: "returnGTMConfig", status_code: 200, success: true, billing_type: "Standard", credits_cost: 1, error: null, created_at: "2026-08-23T06:58:29Z" },
  { id: "log-11", service_id: "svc-8", service_name: "sendWhatsAppTemplateMessage", status_code: 200, success: true, billing_type: "Standard", credits_cost: 2, error: null, created_at: "2026-08-23T06:30:05Z" },
  { id: "log-12", service_id: "svc-1", service_name: "processUserDomainEvent", status_code: 403, success: false, billing_type: "Standard", credits_cost: 0, error: "Domain not authorized", created_at: "2026-08-23T06:02:53Z" },
];

const PAGE_SIZE = 6;

export default function LogsTableWrapper() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);

  const loadMore = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((count) => count + PAGE_SIZE);
      setLoadingMore(false);
    }, 400);
  };

  return (
    <LogsTable
      logs={ALL_LOGS.slice(0, visibleCount)}
      hasMore={visibleCount < ALL_LOGS.length}
      loadMore={loadMore}
      loadingMore={loadingMore}
    />
  );
}
