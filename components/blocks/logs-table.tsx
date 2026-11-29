"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Filter, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
export interface SbosLog {
  id: string;
  service_id: string | null;
  service_name: string | null;
  status_code: number | null;
  success: boolean;
  billing_type: string | null;
  credits_cost: number;
  error: string | null;
  created_at: string | null; // ISO timestamp
}

// Service-call logs table — derived from components/ui/interactive-logs-table-shadcnui
// (expandable rows + slide-out filter panel), rewired from sample data to the
// listUserLogs op. Data/pagination state lives in LogsSection (shared with the charts);
// search + level/service filters apply client-side over the loaded pages.

type LogLevel = "success" | "error";

const levelStyles: Record<LogLevel, string> = {
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  error: "bg-red-500/10 text-red-600 dark:text-red-400",
};

export function serviceOf(log: SbosLog): string {
  return log.service_name ?? "Unknown service";
}

function statusStyle(code: number | null, success: boolean): string {
  if (success) return "text-emerald-600 dark:text-emerald-400";
  if (code === 429) return "text-yellow-600 dark:text-yellow-400";
  return "text-red-600 dark:text-red-400";
}

function levelOf(log: SbosLog): LogLevel {
  return log.success ? "success" : "error";
}

function messageOf(log: SbosLog): string {
  return log.error ?? "Call completed successfully";
}

function LogRow({
  log,
  expanded,
  onToggle,
}: {
  log: SbosLog;
  expanded: boolean;
  onToggle: () => void;
}) {
  const when = log.created_at ? new Date(log.created_at) : null;
  const formattedTime = when
    ? when.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "—";
  const formattedDate = when
    ? when.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";

  return (
    <>
      <button
        onClick={onToggle}
        className="w-full p-4 text-left transition-colors hover:bg-muted/50 active:bg-muted/70"
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0"
          >
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </motion.div>

          <Badge
            variant="secondary"
            className={`flex-shrink-0 capitalize ${levelStyles[levelOf(log)]}`}
          >
            {levelOf(log)}
          </Badge>

          <time className="w-24 flex-shrink-0 font-mono text-xs text-muted-foreground">
            {formattedDate} {formattedTime}
          </time>

          <span className="flex-shrink-0 min-w-max text-sm font-medium text-foreground">
            {serviceOf(log)}
          </span>

          <p className="hidden flex-1 truncate text-sm text-muted-foreground sm:block">
            {messageOf(log)}
          </p>

          <span
            className={`flex-shrink-0 font-mono text-sm font-semibold ${statusStyle(log.status_code, log.success)}`}
          >
            {log.status_code ?? "—"}
          </span>

          <span className="w-20 flex-shrink-0 text-right font-mono text-xs text-muted-foreground">
            {log.credits_cost > 0 ? `−${log.credits_cost} cr` : "free"}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border bg-muted/50"
          >
            <div className="space-y-4 p-4">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {log.success ? "Result" : "Error"}
                </p>
                <p className="rounded bg-background p-3 font-mono text-sm text-foreground">
                  {messageOf(log)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Timestamp
                  </p>
                  <p className="font-mono text-xs text-foreground">{log.created_at ?? "—"}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Status code
                  </p>
                  <p className="font-mono text-foreground">{log.status_code ?? "—"}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Billing
                  </p>
                  <p className="capitalize text-foreground">{log.billing_type ?? "—"}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Credits
                  </p>
                  <p className="font-mono text-foreground">
                    {log.credits_cost > 0 ? `−${log.credits_cost}` : "0"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

type Filters = { level: LogLevel[]; service: string[] };

function FilterGroup({
  title,
  values,
  selected,
  onToggle,
  capitalize,
}: {
  title: string;
  values: string[];
  selected: string[];
  onToggle: (value: string) => void;
  capitalize?: boolean;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </p>
      <div className="space-y-2">
        {values.map((value) => {
          const isSelected = selected.includes(value);
          return (
            <motion.button
              key={value}
              type="button"
              whileHover={{ x: 2 }}
              onClick={() => onToggle(value)}
              aria-pressed={isSelected}
              className={`flex w-full items-center justify-between gap-2 border rounded-md px-3 py-2 text-sm transition-colors ${
                isSelected
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted/40"
              }`}
            >
              <span className={capitalize ? "capitalize" : undefined}>{value}</span>
              {isSelected && <Check className="h-3.5 w-3.5" />}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function LogsTable({
  logs,
  hasMore,
  loadMore,
  loadingMore,
}: {
  logs: SbosLog[];
  hasMore: boolean;
  loadMore: () => void;
  loadingMore: boolean;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>({ level: [], service: [] });

  const services = useMemo(
    () => Array.from(new Set(logs.map(serviceOf))).sort(),
    [logs]
  );

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return logs.filter((log) => {
      const matchSearch =
        !q ||
        messageOf(log).toLowerCase().includes(q) ||
        serviceOf(log).toLowerCase().includes(q);
      const matchLevel =
        filters.level.length === 0 || filters.level.includes(levelOf(log));
      const matchService =
        filters.service.length === 0 || filters.service.includes(serviceOf(log));
      return matchSearch && matchLevel && matchService;
    });
  }, [logs, searchQuery, filters]);

  const activeFilters = filters.level.length + filters.service.length;
  const hasActiveFilters = activeFilters > 0;

  return (
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="border-b border-border p-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search logs by message or action..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-9 pl-9 text-sm"
              />
            </div>
            <Button
              variant={showFilters ? "default" : "outline"}
              size="sm"
              onClick={() => setShowFilters((current) => !current)}
              className="relative"
            >
              <Filter className="h-4 w-4" />
              {activeFilters > 0 && (
                <Badge className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center p-0 text-xs bg-destructive">
                  {activeFilters}
                </Badge>
              )}
            </Button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Showing {filteredLogs.length} of {logs.length} loaded logs
          </p>
        </div>

        <div className="flex">
          <AnimatePresence initial={false}>
            {showFilters && (
              <motion.div
                key="filters"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 240, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-r border-border"
              >
                <div className="flex h-full max-h-[32rem] flex-col space-y-6 overflow-y-auto p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">Filters</h3>
                    {hasActiveFilters && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFilters({ level: [], service: [] })}
                        className="h-6 text-xs"
                      >
                        Clear
                      </Button>
                    )}
                  </div>
                  <FilterGroup
                    title="Result"
                    values={["success", "error"]}
                    selected={filters.level}
                    capitalize
                    onToggle={(value) =>
                      setFilters((f) => ({
                        ...f,
                        level: f.level.includes(value as LogLevel)
                          ? f.level.filter((v) => v !== value)
                          : [...f.level, value as LogLevel],
                      }))
                    }
                  />
                  <FilterGroup
                    title="Action"
                    values={services}
                    selected={filters.service}
                    onToggle={(value) =>
                      setFilters((f) => ({
                        ...f,
                        service: f.service.includes(value)
                          ? f.service.filter((v) => v !== value)
                          : [...f.service, value],
                      }))
                    }
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="max-h-[32rem] flex-1 overflow-y-auto">
            <div className="divide-y divide-border">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <LogRow
                    key={log.id}
                    log={log}
                    expanded={expandedId === log.id}
                    onToggle={() =>
                      setExpandedId((current) => (current === log.id ? null : log.id))
                    }
                  />
                ))
              ) : (
                <div className="p-12 text-center">
                  <p className="text-muted-foreground">No logs match your filters.</p>
                </div>
              )}
            </div>

            {hasMore ? (
              <div className="border-t border-border p-3 text-center">
                <Button variant="outline" size="sm" onClick={loadMore} disabled={loadingMore}>
                  {loadingMore ? <Spinner className="size-3" /> : null}
                  {loadingMore ? "Loading…" : "Load more"}
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </div>
  );
}
