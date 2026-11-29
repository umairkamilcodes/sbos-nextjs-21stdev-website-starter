'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShineBorder } from '@/components/border-effects/shine-border';
import { GithubIcon } from 'lucide-react';

// Star count comes from /api/github-stars (cached server-side). Until it
// resolves — or if the repo is not configured — the count is hidden rather
// than showing a placeholder number.
function formatStars(count: number) {
  if (count >= 1000) {
    const k = count / 1000;
    return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k`;
  }
  return `${count}`;
}

export default function StarOnGithub({
  href = 'https://github.com/umairkamilcodes/secondbrainos-nextjs-21stdev-website-starter',
  label = 'Star on GitHub',
}: {
  href?: string;
  label?: string;
}) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/github-stars')
      .then((r) => r.json())
      .then((data) => {
        if (data?.success && typeof data.stars === 'number') setStars(data.stars);
      })
      .catch(() => {
        // leave the count hidden
      });
  }, []);

  return (
    <div className="relative inline-flex rounded-md">
      <Button
        asChild
        type="button"
        variant="outline"
        className="relative h-10 border-transparent bg-background px-4 py-2 text-sm font-medium whitespace-nowrap transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
          <span className="flex items-center">
            <GithubIcon className="h-4 w-4" />
            <span className="ml-1 p-1 lg:inline">{label}</span>
          </span>
          {stars !== null && (
            <span className="ml-2 flex items-center gap-1 text-sm">
              <svg
                className="size-4 text-muted-foreground transition-colors duration-200 group-hover:text-yellow-300"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  clipRule="evenodd"
                  d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
                  fillRule="evenodd"
                ></path>
              </svg>
              <span className="font-display inline-block font-medium tracking-wider tabular-nums">
                {formatStars(stars)}
              </span>
            </span>
          )}
        </a>
      </Button>
      {/* Shine tracks the accent chosen in ThemeColorPicker: both stops read
          --primary, which data-theme-color re-tints on <html>. */}
      <ShineBorder
        borderWidth={2}
        duration={10}
        shineColor={['var(--primary)', 'var(--ring)']}
        className="rounded-md"
      />
    </div>
  );
}
