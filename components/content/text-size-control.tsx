"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { scale: 0.9, label: "Small" },
  { scale: 1, label: "Default" },
  { scale: 1.15, label: "Large" },
  { scale: 1.3, label: "Extra large" },
];
const KEY = "sbos_article_text_size";

/** Text size for the article: four sizes, remembered on this device. */
export function TextSizeControl({ targetId }: { targetId: string }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const saved = Number(localStorage.getItem(KEY));
    // Read after hydration so the server and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved >= 0 && saved < STEPS.length) setStep(saved);
  }, []);

  useEffect(() => {
    document.getElementById(targetId)?.style.setProperty("--article-scale", String(STEPS[step].scale));
    localStorage.setItem(KEY, String(step));
  }, [step, targetId]);

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-zinc-300 bg-background px-1.5 py-1 shadow-sm dark:border-zinc-700"
      role="group"
      aria-label="Text size"
    >
      <span className="px-2 text-xs font-medium text-muted-foreground">Text size</span>
      {STEPS.map((s, i) => (
        <button
          key={s.label}
          type="button"
          onClick={() => setStep(i)}
          aria-label={s.label}
          aria-pressed={i === step}
          title={s.label}
          className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold transition-colors ${
            i === step ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-primary/10 hover:text-primary"
          }`}
          style={{ fontSize: `${0.75 + i * 0.15}rem` }}
        >
          A
        </button>
      ))}
    </div>
  );
}
