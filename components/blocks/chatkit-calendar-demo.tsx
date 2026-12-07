"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import type { OpenAIChatKit } from "@openai/chatkit";
import { CHATKIT_DOMAIN_KEY } from "@/lib/chatkit-domain";
import { chatkitVisitorHeaders, getSavedChatkitThread, persistChatkitThread } from "@/lib/chatkit-visitor";

// Chat goes through the repo's /api/chatkit proxy — credentials stay
// server-side (SECONDBRAINOS_API_KEY in env), same as the main chat panel.
// The proxy handles backend auth only; OpenAI still verifies the browser's
// origin against NEXT_PUBLIC_CHATKIT_DOMAIN_KEY, so a custom fetch does not
// make the domain key unnecessary. Point CALENDAR_SRC at your own public
// Google Calendar embed URL.
const CHATKIT_API_URL = "/api/chatkit";
const CALENDAR_SRC =
  "https://calendar.google.com/calendar/embed?height=1200&wkst=2&mode=MONTH&showPrint=0&title&src=REPLACE_WITH_YOUR_CALENDAR_ID";

type ChatKitElement = OpenAIChatKit;

export default function ChatKitCalendarDemo({
  crmDisplay,
}: {
  crmDisplay: string;
}) {
  const elRef = useRef<ChatKitElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    const greeting = `Ask me anything about deploying an AI Receptionist for ${crmDisplay}.`;
    // Route everything to the proxy, which injects the server-side API key.
    const chatkitFetch: typeof fetch = (input, init = {}) => {
      const headers = new Headers(init.headers);
      for (const [k, v] of Object.entries(chatkitVisitorHeaders())) headers.set(k, v);
      return fetch(CHATKIT_API_URL, { ...init, headers });
    };

    const tryInit = () => {
      if (cancelled) return;
      const el = elRef.current;
      if (!el || typeof el.setOptions !== "function") {
        setTimeout(tryInit, 80);
        return;
      }
      el.setOptions({
        initialThread: getSavedChatkitThread("calendar-demo"),
        api: {
          url: CHATKIT_API_URL,
          domainKey: CHATKIT_DOMAIN_KEY,
          fetch: chatkitFetch,
        },
        theme: {
          colorScheme: "dark",
          color: { accent: { primary: "#8b6dff", level: 2 } },
          radius: "round",
          density: "spacious",
          typography: {
            fontFamily:
              "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          },
        },
        startScreen: {
          greeting,
          prompts: [
            {
              label: "Book a haircut on Tuesday at 3pm",
              prompt: "Can you book a haircut on Tuesday at 3pm?",
            },
            {
              label: "Reschedule my appointment",
              prompt: "I need to reschedule my appointment.",
            },
            {
              label: "What appointments do I have this week?",
              prompt: "What appointments do I have this week?",
            },
          ],
        },
        composer: { placeholder: 'Try: "Book a haircut on Tuesday at 3pm"' },
        header: { enabled: false },
        history: { enabled: false },
      });
      cleanupThread = persistChatkitThread(el, "calendar-demo");
    };
    let cleanupThread: (() => void) | undefined;
    tryInit();
    return () => {
      cancelled = true;
      cleanupThread?.();
    };
  }, [crmDisplay]);

  return (
    <>
      <Script
        src="https://cdn.platform.openai.com/deployments/chatkit/chatkit.js"
        strategy="afterInteractive"
      />
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 items-stretch">
        <div className="rounded-2xl overflow-hidden border border-[#242424] bg-[#0a0a0a] min-h-[560px] shadow-[0_20px_60px_rgba(139,109,255,0.12)]">
          <openai-chatkit
            ref={elRef}
            style={{ display: "block", width: "100%", height: "100%", minHeight: "560px" }}
          />
        </div>
        <div className="rounded-2xl overflow-hidden border border-[#242424] bg-[#0a0a0a] min-h-[560px] shadow-[0_20px_60px_rgba(139,109,255,0.12)]">
          <iframe
            src={CALENDAR_SRC}
            loading="lazy"
            title="Live booking calendar"
            className="w-full h-full block border-0 min-h-[560px]"
            style={{ filter: "invert(0.92) hue-rotate(180deg)" }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4 mt-3.5 text-neutral-500 font-mono text-[0.72rem] tracking-[0.1em] uppercase">
        <div>
          Live AI chat → connected to <span className="text-neutral-300">{crmDisplay}</span>
        </div>
        <div>Bookings land here in real time</div>
      </div>
    </>
  );
}
