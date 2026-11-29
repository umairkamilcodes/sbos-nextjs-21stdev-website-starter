"use client";

import { BorderTrail } from "@/components/ui/border-trail";

export default function BorderTrailDemoWrapper() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10 py-6">
      <div className="relative h-[200px] w-[300px] rounded-xl border bg-card p-6">
        <BorderTrail
          className="bg-gradient-to-l from-blue-200 via-blue-500 to-blue-200 dark:from-blue-400 dark:via-blue-500 dark:to-blue-700"
          size={120}
        />
        <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
          <span className="font-semibold">Border Trail</span>
          <span className="text-sm text-muted-foreground">
            An animated gradient tracing the card edge.
          </span>
        </div>
      </div>
      <div className="relative h-[200px] w-[300px] rounded-xl border bg-card p-6">
        <BorderTrail
          className="bg-gradient-to-l from-emerald-200 via-emerald-500 to-emerald-200 dark:from-emerald-400 dark:via-emerald-500 dark:to-emerald-700"
          size={60}
          transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
        />
        <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
          <span className="font-semibold">Faster, smaller trail</span>
          <span className="text-sm text-muted-foreground">
            Size and speed are props.
          </span>
        </div>
      </div>
    </div>
  );
}
