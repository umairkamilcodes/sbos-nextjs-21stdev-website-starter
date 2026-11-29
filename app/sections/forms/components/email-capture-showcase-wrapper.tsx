"use client";

import { useState } from "react";
import { EmailCaptureForm } from "@/components/ui/email-capture-form";

/**
 * Both layouts of the email capture form. Submissions here only surface in
 * the confirmation line — on a real page the onSubmit callback gates the
 * chat (see the home hero) or posts wherever you need.
 */
export default function EmailCaptureShowcaseWrapper() {
  const [lastSubmit, setLastSubmit] = useState<string | null>(null);

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h3 className="mb-4 font-semibold">Inline layout</h3>
        <EmailCaptureForm
          source="forms-showcase-inline"
          buttonText="Get updates"
          layout="inline"
          onSubmit={({ email }) => setLastSubmit(email)}
        />
      </div>
      <div>
        <h3 className="mb-4 font-semibold">Stacked layout</h3>
        <EmailCaptureForm
          source="forms-showcase-stacked"
          buttonText="Request access"
          layout="stacked"
          onSubmit={({ email }) => setLastSubmit(email)}
        />
      </div>
      {lastSubmit && (
        <p className="md:col-span-2 text-sm text-muted-foreground">
          Captured: <span className="text-foreground">{lastSubmit}</span>
        </p>
      )}
    </div>
  );
}
