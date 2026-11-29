"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Check, Palette } from "lucide-react";

// The shadcn accent palette. "orange" is the stylesheet default; the rest
// apply via data-theme-color overrides in globals.css.
const COLORS = [
  { key: "orange", label: "Orange", swatch: "oklch(0.646 0.222 41.116)" },
  { key: "blue", label: "Blue", swatch: "oklch(0.623 0.214 259.815)" },
  { key: "red", label: "Red", swatch: "oklch(0.577 0.245 27.325)" },
  { key: "rose", label: "Rose", swatch: "oklch(0.586 0.253 17.585)" },
  { key: "green", label: "Green", swatch: "oklch(0.627 0.194 149.214)" },
  { key: "yellow", label: "Yellow", swatch: "oklch(0.852 0.199 91.936)" },
  { key: "violet", label: "Violet", swatch: "oklch(0.541 0.281 293.009)" },
  { key: "zinc", label: "Zinc", swatch: "oklch(0.37 0.013 285.805)" },
] as const;

const STORAGE_KEY = "theme-color";

export default function ThemeColorPicker() {
  const [color, setColor] = useState<string>("orange");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && COLORS.some((c) => c.key === saved)) {
      setColor(saved);
      document.documentElement.dataset.themeColor = saved;
    }
  }, []);

  const apply = (key: string) => {
    setColor(key);
    localStorage.setItem(STORAGE_KEY, key);
    if (key === "orange") {
      delete document.documentElement.dataset.themeColor;
    } else {
      document.documentElement.dataset.themeColor = key;
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="outline" aria-label="Choose accent colour">
          <Palette className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {COLORS.map((c) => (
          <DropdownMenuItem key={c.key} onClick={() => apply(c.key)}>
            <span
              className="mr-2 inline-block size-3.5 rounded-full border border-border"
              style={{ backgroundColor: c.swatch }}
            />
            {c.label}
            {color === c.key && <Check className="ml-auto size-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
