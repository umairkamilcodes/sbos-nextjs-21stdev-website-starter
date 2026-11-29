import Link from "next/link";
import type { ReactNode } from "react";

// Motion for the newsletter / blog pages, following the LottieFiles motion-design skill
// ("Premium" personality for editorial): one signature easing cubic-bezier(0.4,0,0.2,1),
// entrances = 16px rise + fade (12px / 0.8x duration on mobile), 80ms stagger in reading
// order, hover <100ms, press <150ms, no filter/blur, opacity-only for reduced motion.
// Pure CSS (classes in app/globals.css): it starts with the first paint, no hydration jump.

/** Entrance on page arrival. `index` staggers siblings in reading order (80ms each). */
export function Reveal({ children, index = 0, className }: { children: ReactNode; index?: number; delay?: number; className?: string }) {
  return <div className={`m-enter ${className ?? ""}`} style={{ ["--i" as string]: index }}>{children}</div>;
}

/** Entrance as it scrolls into view (scroll-driven; shows plainly where unsupported). */
export function FadeIn({ children, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`m-view ${className ?? ""}`}>{children}</div>;
}

/** Hover lift and press feedback for cards and rows. */
export function Press({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`m-press ${className ?? ""}`}>{children}</div>;
}

export function ViewTabs({ tabs }: { tabs: { label: string; href: string; active: boolean }[] }) {
  return (
    <nav className="mb-10 flex gap-8 border-b border-border" aria-label="Views">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          aria-current={t.active ? "page" : undefined}
          className={`relative pb-3 text-base transition-colors duration-150 ${t.active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        >
          {t.label}
          {t.active && <span className="m-underline absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
        </Link>
      ))}
    </nav>
  );
}
