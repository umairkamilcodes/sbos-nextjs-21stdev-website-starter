"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heading } from "@/components/ui/heading";
import { ChatKitPanel } from "@/components/chatkit-panel";

interface WebhookRow {
  received_at: string;
  [key: string]: unknown;
}

const COLUMNS = ["name", "email", "received_at"] as const;

type Mode = "form" | "chat";

// Scoped to this section: gives the visitor a one-click way to make the agent
// call postToMyDataWebhook, so a row lands in the table beside it. The agent's
// own configuration is untouched — other embeds (/chat, the hero) are
// unaffected.
const STARTER_PROMPTS = [
  {
    label: "Send my details to the webhook",
    prompt:
      "Take my name and email, then post them to my data webhook (send name & email keys only, without a prefix) so I can watch the row arrive in the table on this page.",
  },
];

// Funnel stage 6: live webhook demo. Both modes trigger the same SBOS
// postToMyDataWebhook tool — the form posts through this site's server, the
// agent calls it when it captures a lead. SBOS forwards the payload to the
// secret receiver, and the table below picks it up by polling
// /api/webhook-demo.
export default function WebhookDemoWrapper() {
  const [mode, setMode] = useState<Mode>("chat");
  const [form, setForm] = useState({ name: "", email: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [rows, setRows] = useState<WebhookRow[]>([]);

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await fetch("/api/webhook-demo");
        const data = await res.json();
        if (!cancelled && data.ok) setRows(data.rows);
      } catch {
        // polling is best-effort
      }
    };
    poll();
    const id = setInterval(poll, 2500);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/webhook-demo/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus(
        data.ok
          ? "Sent to Second Brain OS — watch it land in the table."
          : `Failed: ${data.error}`,
      );
      if (data.ok) setForm({ name: "", email: "" });
    } catch {
      setStatus("Failed to send.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        {/* Two ways to trigger the same webhook: fill the form yourself, or
            let the agent capture the lead in conversation. */}
        <div className="self-start">
          <div className="mb-4 inline-flex rounded-lg border border-border p-1">
            {(
              [
                ["chat", "Send data during chat"],
                ["form", "Fill a Form"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setMode(value)}
                aria-pressed={mode === value}
                className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                  mode === value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "chat" ? (
            <ChatKitPanel
              className="h-[30rem]"
              greeting="Want to see your data land in the table?"
              starterPrompts={STARTER_PROMPTS}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-lg border border-border p-6"
            >
              <Heading level="h4">Play the lead</Heading>
              <p className="text-sm text-muted-foreground">
                Submit this form and the data travels the exact path a captured
                lead takes: to Second Brain OS, out to your webhook, into your
                table.
              </p>
              {(
                [
                  ["name", "Name", "Jane Smith"],
                  ["email", "Email", "jane@business.com"],
                ] as const
              ).map(([key, label, placeholder]) => (
                <div key={key} className="space-y-1.5">
                  <Label htmlFor={`wh-${key}`}>{label}</Label>
                  <Input
                    id={`wh-${key}`}
                    required
                    type={key === "email" ? "email" : "text"}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [key]: e.target.value }))
                    }
                  />
                </div>
              ))}
              <Button type="submit" disabled={sending} className="w-full">
                {sending ? "Sending…" : "Send to my webhook"}
              </Button>
              {status && (
                <p className="text-sm text-muted-foreground">{status}</p>
              )}
            </form>
          )}
        </div>

        {/* The table — what the webhook receiver has caught */}
        <div className="min-w-0">
          <Heading level="h4" className="mb-2">
            Your data, arriving
          </Heading>
          <p className="mb-4 text-sm text-muted-foreground">
            Live view of{" "}
            <code className="font-mono text-xs">/api/webhook-demo</code> — the
            endpoint Second Brain OS forwards captured leads to.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left">
                  {COLUMNS.map((col) => (
                    <th
                      key={col}
                      className="px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={COLUMNS.length}
                      className="px-3 py-8 text-center text-muted-foreground"
                    >
                      Waiting for the first lead…
                    </td>
                  </tr>
                ) : (
                  rows.map((row, i) => (
                    <tr
                      key={`${row.received_at}-${i}`}
                      className="border-b border-border/50 last:border-0"
                    >
                      {COLUMNS.map((col) => (
                        <td key={col} className="px-3 py-2 whitespace-nowrap">
                          {col === "received_at" && typeof row[col] === "string"
                            ? new Date(row[col] as string).toLocaleTimeString()
                            : String(row[col] ?? "—")}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
