"use client";

import { useState } from "react";

/** "Find what you're looking for": reveals a search box and the category chips. */
export function FindPanel({
  basePath,
  q,
  category,
  children,
}: {
  basePath: string;
  q?: string;
  category?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(Boolean(q || category));
  return (
    <div className="mb-10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Find what you&apos;re looking for
      </button>
      {open && (
        <div className="mt-4 space-y-4 rounded-xl border border-zinc-300 p-4 dark:border-zinc-700">
          <form action={`${basePath}/search`} method="get" className="flex gap-2">
            {category && <input type="hidden" name="category" value={category} />}
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search titles and descriptions"
              aria-label="Search"
              autoFocus
              className="h-10 flex-1 rounded-md border border-zinc-300 bg-background px-3 text-sm outline-none focus:border-primary dark:border-zinc-700"
            />
            <button type="submit" className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
              Search
            </button>
          </form>
          {children}
        </div>
      )}
    </div>
  );
}
