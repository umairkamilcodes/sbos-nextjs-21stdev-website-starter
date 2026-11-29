"use client";

import { Matrix, wave, snake, loader, pulse, digits } from "@/components/ui/matrix";

const demos = [
  { label: "Wave", frames: wave, rows: 7, cols: 7 },
  { label: "Snake", frames: snake, rows: 7, cols: 7 },
  { label: "Loader", frames: loader, rows: 7, cols: 7 },
  { label: "Pulse", frames: pulse, rows: 7, cols: 7 },
  { label: "Digits", frames: digits, rows: 7, cols: 5 },
];

export default function MatrixDemoWrapper() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-10 py-6">
      {demos.map((demo) => (
        <div key={demo.label} className="flex flex-col items-center gap-3">
          <Matrix
            rows={demo.rows}
            cols={demo.cols}
            frames={demo.frames}
            fps={demo.label === "Digits" ? 2 : 12}
            autoplay
            loop
            size={10}
            gap={3}
            ariaLabel={`${demo.label} matrix animation`}
          />
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {demo.label}
          </span>
        </div>
      ))}
    </div>
  );
}
