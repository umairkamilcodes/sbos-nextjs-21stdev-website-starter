'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { ChatKit, useChatKit } from '@openai/chatkit-react';
import { useTheme } from 'next-themes';
import { Employee, fallbackEmployeeData } from '@/data/employee-data';
import { EmailCaptureForm } from '@/components/ui/email-capture-form';
import { CHATKIT_DOMAIN_KEY } from '@/lib/chatkit-domain';
import { chatkitThreadOptions, chatkitVisitorHeaders } from '@/lib/chatkit-visitor';

interface ChatKitPanelWithToolsProps {
  employees?: Employee[];
  onHighlightMember?: (index: number) => void;
  onClearHighlight?: () => void;
  onNavigateCarousel?: (direction: 'next' | 'previous') => void;
  seamlessMode?: boolean;
  userEmail?: string;
  onEmailSubmit?: (email: string) => void;
}


// Inner component that only mounts when userEmail is available
function ChatKitInner({
  employees,
  onHighlightMember,
  onNavigateCarousel,
}: {
  employees: Employee[];
  onHighlightMember?: (index: number) => void;
  onNavigateCarousel?: (direction: 'next' | 'previous') => void;
}) {
  const { resolvedTheme } = useTheme();

  // Default to light during SSR, resolvedTheme handles client-side
  const colorScheme = resolvedTheme === 'dark' ? 'dark' : 'light';

  // ChatKit needs a hex accent; resolve the theme's --primary token via a
  // probe element and track accent-picker changes (data-theme-color on <html>).
  const [accent, setAccent] = useState('#2563eb');
  useEffect(() => {
    const resolveAccent = () => {
      const probe = document.createElement('span');
      probe.style.color = 'var(--primary)';
      probe.style.display = 'none';
      document.body.appendChild(probe);
      const rgb = getComputedStyle(probe).color;
      document.body.removeChild(probe);
      const m = rgb.match(/\d+(\.\d+)?/g);
      if (m && m.length >= 3) {
        setAccent(
          '#' +
            m
              .slice(0, 3)
              .map((v) => Math.round(Number(v)).toString(16).padStart(2, '0'))
              .join('')
        );
      }
    };
    resolveAccent();
    const observer = new MutationObserver(resolveAccent);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme-color', 'class'],
    });
    return () => observer.disconnect();
  }, []);

  // Use local API proxy route (credentials are server-side)
  const proxyUrl = '/api/chatkit';

  // Handler for client tool calls from the agent
  const handleClientTool = useCallback(
    async (toolCall: unknown) => {
      console.log('Client tool call received:', toolCall);

      const call = toolCall as { name: string; params: Record<string, unknown> };
      const toolName = call.name;
      const params = call.params || {};

      console.log('Tool name:', toolName);
      console.log('Tool params:', params);

      switch (toolName) {
        case 'highlight_employee': {
          const displayOrder = params.display_order as number | undefined;
          console.log('Highlighting employee with display_order:', displayOrder);

          if (displayOrder !== undefined) {
            const employee = employees.find(emp => emp.display_order === displayOrder);

            if (employee) {
              onHighlightMember?.(employee.display_order);
              return {
                success: true,
                message: `Successfully highlighted ${employee.name} (${employee.job_title})`,
              };
            }
          }

          return {
            success: false,
            message: 'Invalid display_order provided',
          };
        }

        case 'navigate_carousel': {
          const direction = params.direction as 'next' | 'previous' | undefined;
          if (direction === 'next' || direction === 'previous') {
            onNavigateCarousel?.(direction);
            return {
              success: true,
              message: `Navigated carousel to ${direction} member`,
            };
          }
          return {
            success: false,
            message: 'Invalid direction. Use "next" or "previous".',
          };
        }

        default:
          console.warn('Unknown client tool:', toolName);
          return { error: `Unknown tool: ${toolName}` };
      }
    },
    [employees, onHighlightMember, onNavigateCarousel]
  );

  const [threadOptions] = useState(() => chatkitThreadOptions("panel-with-tools"));
  const { control } = useChatKit({
    api: {
      // URL required by SDK, but we use custom fetch
      url: proxyUrl,
      domainKey: CHATKIT_DOMAIN_KEY,
      // Two-phase upload: server returns signed URL, client uploads directly to GCS
      uploadStrategy: { type: 'two_phase' },
      // Route ChatKit protocol requests through proxy, but let GCS uploads go directly
      async fetch(url, init) {
        const urlString = url instanceof Request ? url.url : url.toString();
        // GCS signed URLs go directly (they contain storage.googleapis.com)
        if (urlString.includes('storage.googleapis.com')) {
          return fetch(url, init);
        }
        const headers = new Headers(init?.headers);
        for (const [k, v] of Object.entries(chatkitVisitorHeaders())) headers.set(k, v);
        // All other requests (ChatKit protocol) go through the proxy
        return fetch(proxyUrl, { ...init, headers });
      },
    },
    // No history panel; the visitor's own chat reopens for 30 days after their last message.
    history: { enabled: false },
    ...threadOptions,
    theme: {
      colorScheme: colorScheme,
      radius: 'round',
      density: 'spacious',
      color: {
        accent: {
          primary: accent,
          level: 2,
        },
        grayscale: colorScheme === 'dark'
          ? { hue: 257, tint: 2, shade: 3 }
          : { hue: 222, tint: 4, shade: 3 },
      },
      typography: {
        baseSize: 18,
        fontFamily: 'Inter, sans-serif',
        fontSources: [
          {
            family: 'Inter',
            src: 'https://rsms.me/inter/font-files/Inter-Regular.woff2',
            weight: 400,
            style: 'normal',
          },
          {
            family: 'Inter',
            src: 'https://rsms.me/inter/font-files/Inter-Medium.woff2',
            weight: 500,
            style: 'normal',
          },
          {
            family: 'Inter',
            src: 'https://rsms.me/inter/font-files/Inter-SemiBold.woff2',
            weight: 600,
            style: 'normal',
          },
          {
            family: 'Inter',
            src: 'https://rsms.me/inter/font-files/Inter-Bold.woff2',
            weight: 700,
            style: 'normal',
          },
        ],
      },
    },
    composer: {
      placeholder: 'Ask about our AI employees, pricing, or how to get started...',
      attachments: {
        enabled: false,
      },
    },
    onClientTool: handleClientTool,
  });

  return <ChatKit control={control} className="h-full w-full" />;
}

export function ChatKitPanelWithTools({
  employees = fallbackEmployeeData,
  onHighlightMember,
  onNavigateCarousel,
  seamlessMode = false,
  userEmail,
  onEmailSubmit,
}: ChatKitPanelWithToolsProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleLocalEmailSubmit = useCallback(({ email }: { name: string; email: string }) => {
    onEmailSubmit?.(email);
  }, [onEmailSubmit]);

  // Shared timing function
  const cubicBezierTiming = "cubic-bezier(0.16, 1, 0.3, 1)";

  // Memoized styles for hover animations
  const containerStyle = useMemo(() => ({
    transform: isHovered ? "translateY(-2px)" : "translateY(0)",
    boxShadow: isHovered
      ? "0 24px 64px hsl(var(--foreground) / 0.1)"
      : "0 4px 24px hsl(var(--foreground) / 0.05)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const frameOutlineStyle = useMemo(() => ({
    borderColor: isHovered ? "hsl(var(--foreground) / 0.15)" : "transparent",
    transform: isHovered ? "scale(1.005)" : "scale(1)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const cornerAccentStyles = useMemo(() => ({
    topLeft: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "top" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "50ms",
    },
    topLeftH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "left" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "100ms",
    },
    bottomRight: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "bottom" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "150ms",
    },
    bottomRightH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "right" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "200ms",
    },
  }), [isHovered]);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header with animated line - hidden in seamless mode */}
      {!seamlessMode && (
        <div className="mb-3 flex items-center justify-end md:mb-4">
          <div className="flex items-center gap-3 md:gap-4">
            <span
              className="text-sm font-medium uppercase tracking-[0.15em] text-foreground transition-all duration-700 md:text-base"
              style={{
                letterSpacing: isHovered ? "0.2em" : "0.15em",
                transitionTimingFunction: cubicBezierTiming,
              }}
            >
              AI Assistant
            </span>
            <div
              className="h-px bg-foreground transition-all duration-700"
              style={{
                width: isHovered ? 48 : 32,
                transitionTimingFunction: cubicBezierTiming,
              }}
            />
          </div>
        </div>
      )}

      {/* Frame outline - hidden in seamless mode */}
      {!seamlessMode && (
        <div
          className="absolute -inset-3 border transition-all duration-700 md:-inset-4 pointer-events-none"
          style={frameOutlineStyle}
        />
      )}

      {/* Main chat container */}
      <div
        className={`relative h-125 w-full overflow-hidden bg-background/60 backdrop-blur-sm transition-all duration-700 ${seamlessMode ? '' : 'rounded-lg'}`}
        style={seamlessMode ? undefined : containerStyle}
      >
        {/* Corner accents - hidden in seamless mode */}
        {!seamlessMode && (
          <>
            <div
              className="absolute left-3 top-3 h-6 w-px bg-primary/80 transition-all duration-500 pointer-events-none z-10"
              style={cornerAccentStyles.topLeft}
            />
            <div
              className="absolute left-3 top-3 h-px w-6 bg-primary/80 transition-all duration-500 pointer-events-none z-10"
              style={cornerAccentStyles.topLeftH}
            />
            <div
              className="absolute bottom-3 right-3 h-6 w-px bg-primary/80 transition-all duration-500 pointer-events-none z-10"
              style={cornerAccentStyles.bottomRight}
            />
            <div
              className="absolute bottom-3 right-3 h-px w-6 bg-primary/80 transition-all duration-500 pointer-events-none z-10"
              style={cornerAccentStyles.bottomRightH}
            />
          </>
        )}

        {userEmail ? (
          <ChatKitInner
            employees={employees}
            onHighlightMember={onHighlightMember}
            onNavigateCarousel={onNavigateCarousel}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-semibold">Start a Conversation</h3>
              <p className="text-sm text-muted-foreground">
                Enter your details to chat with our AI assistant
              </p>
            </div>
            <EmailCaptureForm
              source="chatkit"
              buttonText="Chat With Us"
              layout="stacked"
              onSubmit={handleLocalEmailSubmit}
              className="w-full max-w-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
}
