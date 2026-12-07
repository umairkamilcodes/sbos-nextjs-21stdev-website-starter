"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChatKit, useChatKit } from "@openai/chatkit-react";
import { useTheme } from "next-themes";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CHATKIT_DOMAIN_KEY } from "@/lib/chatkit-domain";
import { chatkitThreadOptions, chatkitVisitorHeaders } from "@/lib/chatkit-visitor";

// Floating chat bubble with your website agent (ChatKit through /api/chatkit). Appears
// once the visitor scrolls. Hidden on /chat and the sales pages (no distraction from the
// offer). Paths in ON_DEMAND stay hidden until something dispatches the
// "sbos:open-chat" window event (e.g. a "Chat" button). Not rendered without
// NEXT_PUBLIC_CHATKIT_DOMAIN_KEY. Home ("/") uses the CRM live chat instead when
// NEXT_PUBLIC_SBOS_CRM_CHATWIDGET_TOKEN is set (app/components/live-chat-widget.tsx).
const HIDDEN = [
  "/chat",
  "/ai-receptionist",
  "/claude-code",
  ...(process.env.NEXT_PUBLIC_SBOS_CRM_CHATWIDGET_TOKEN ? ["/"] : []),
];
const ON_DEMAND: string[] = [];
export const OPEN_CHAT_EVENT = "sbos:open-chat";
// The bubble can be pushed into the right edge (leaving a small pull tab) and pulled back
// out. Articles (#article-body) start tucked; the reader's own choice is remembered.
const TUCK_KEY = "sbos_chat_tucked";

function ChatWindow() {
  const { resolvedTheme } = useTheme();
  const proxyUrl = "/api/chatkit";
  const [threadOptions] = useState(() => chatkitThreadOptions("widget"));
  const { control } = useChatKit({
    api: {
      url: proxyUrl,
      domainKey: CHATKIT_DOMAIN_KEY,
      uploadStrategy: { type: "two_phase" },
      async fetch(url, init) {
        const u = url instanceof Request ? url.url : url.toString();
        if (u.includes("storage.googleapis.com")) return fetch(url, init);
        const headers = new Headers(init?.headers);
        for (const [k, v] of Object.entries(chatkitVisitorHeaders())) headers.set(k, v);
        return fetch(proxyUrl, { ...init, headers });
      },
    },
    theme: {
      colorScheme: resolvedTheme === "light" ? "light" : "dark",
      color: { accent: { primary: "#f97316", level: 1 }, grayscale: { hue: 0, tint: 0, shade: -1 } },
      radius: "round",
      density: "compact",
    },
    // No history panel; the visitor's own chat reopens for 30 days after their last message.
    history: { enabled: false },
    ...threadOptions,
    startScreen: {
      greeting: "Ask me anything",
      prompts: [
        { label: "About us", prompt: "Tell me about you", icon: "profile" },
        { label: "Services", prompt: "What services do you offer?", icon: "sparkle" },
        { label: "Get in touch", prompt: "How can I contact you?", icon: "mail" },
      ],
    },
    composer: { placeholder: "I need help with...", attachments: { enabled: false } },
  });
  return <ChatKit control={control} className="h-full w-full" />;
}

export function ChatWidget() {
  const pathname = usePathname() || "/";
  const path = pathname.replace(/\/$/, "") || "/";
  const onDemand = ON_DEMAND.includes(path);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(TUCK_KEY);
    // Needs the DOM (saved choice, or whether this page is an article), so after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTucked(saved !== null ? saved === "1" : !!document.getElementById("article-body"));
  }, [path]);

  const setTuck = (t: boolean) => {
    setTucked(t);
    setNudge(false);
    localStorage.setItem(TUCK_KEY, t ? "1" : "0");
  };

  useEffect(() => {
    if (onDemand) return;
    const onScroll = () => setVisible((v) => v || window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onDemand]);

  useEffect(() => {
    const openIt = () => {
      setMounted(true);
      setVisible(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, openIt);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, openIt);
  }, []);

  // "Ask me anything!" nudge: 6s after the button appears, then every 90s, 6s each.
  useEffect(() => {
    if (!visible || open || nudgeDismissed || tucked) return;
    let hide: ReturnType<typeof setTimeout>;
    const show = () => {
      setNudge(true);
      hide = setTimeout(() => setNudge(false), 6000);
    };
    const first = setTimeout(show, 6000);
    const every = setInterval(show, 90000);
    return () => {
      clearTimeout(first);
      clearInterval(every);
      clearTimeout(hide);
    };
  }, [visible, open, nudgeDismissed, tucked]);

  if (HIDDEN.includes(path) || !CHATKIT_DOMAIN_KEY || !visible) return null;

  const openChat = () => {
    setNudge(false);
    setTucked(false);
    setMounted(true);
    setOpen(true);
  };

  return (
    <>
      {mounted && (
        <div
          className={`fixed inset-x-4 bottom-4 z-[60] h-[min(78vh,calc(100vh-120px))] overflow-hidden rounded-2xl bg-[#1D1D1D] shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:inset-x-auto sm:top-1/2 sm:right-[104px] sm:bottom-auto sm:h-[min(680px,calc(100vh-64px))] sm:w-[440px] sm:max-w-[calc(100vw-128px)] sm:-translate-y-1/2 ${open ? "" : "hidden"}`}
        >
          <ChatWindow />
        </div>
      )}

      {nudge && !open && (
        <div
          role="button"
          aria-label="Open chat"
          onClick={openChat}
          className="fixed top-1/2 right-[104px] z-[60] -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-xl border border-primary/50 bg-[#1D1D1D] px-3.5 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(0,0,0,0.35)] animate-in fade-in slide-in-from-right-2 after:absolute after:top-1/2 after:-right-[7px] after:size-3 after:-translate-y-1/2 after:rotate-45 after:border-t after:border-r after:border-primary/50 after:bg-[#1D1D1D]"
        >
          Ask me anything!
          <button
            type="button"
            aria-label="Dismiss"
            className="ml-2 text-xs opacity-60 hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              setNudge(false);
              setNudgeDismissed(true);
            }}
          >
            ×
          </button>
        </div>
      )}

      <div
        className="fixed top-1/2 right-0 z-[61] flex -translate-y-1/2 items-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] animate-in fade-in"
        style={{ transform: `translateY(-50%) translateX(${tucked && !open ? "88px" : "0"})` }}
      >
        {!open && (
          <button
            type="button"
            aria-label={tucked ? "Show chat" : "Hide chat"}
            onClick={() => setTuck(!tucked)}
            className={`flex h-12 w-6 items-center justify-center rounded-l-lg border border-r-0 border-primary/40 bg-[#1D1D1D] text-white/80 shadow-[0_4px_14px_rgba(0,0,0,0.3)] transition-opacity hover:text-white ${tucked ? "opacity-100" : "mr-2 rounded-r-lg border-r opacity-50 hover:opacity-100"}`}
          >
            {tucked ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        )}
        <button
          type="button"
          aria-label={open ? "Close chat" : "Open chat"}
          tabIndex={tucked && !open ? -1 : 0}
          onClick={() => (open ? setOpen(false) : openChat())}
          className={`sbos-chat-ring mr-6 flex size-[64px] items-center justify-center rounded-full p-[2px] transition-[transform,opacity] duration-300 hover:scale-105 ${tucked && !open ? "pointer-events-none opacity-0" : ""}`}
        >
          {open ? (
            <span className="flex size-full items-center justify-center rounded-full bg-[#1D1D1D] text-white">
              <X className="size-6" />
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/android-chrome-192x192.png" alt="" width={60} height={60} className="size-full rounded-full bg-[#1D1D1D] object-cover" />
          )}
        </button>
      </div>
    </>
  );
}
