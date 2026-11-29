"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    // Globals defined by the live-chat SDK itself — the names come from the
    // vendor script and cannot be renamed without breaking it.
    chatwootSettings?: Record<string, unknown>;
    chatwootSDK?: { run: (config: { websiteToken: string; baseUrl: string }) => void };
  }
}

const BASE_URL = "https://crm.secondbrainos.com";

/**
 * Loads the SBOS CRM live-chat widget once the visitor scrolls past the
 * hero (one viewport height). Renders nothing itself. No-op when
 * NEXT_PUBLIC_SBOS_CRM_CHATWIDGET_TOKEN is unset.
 */
export default function LiveChatWidget() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 0.9) {
        setPastHero(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const websiteToken = process.env.NEXT_PUBLIC_SBOS_CRM_CHATWIDGET_TOKEN;
    if (!pastHero || !websiteToken || window.chatwootSDK) return;

    window.chatwootSettings = {
      position: "right",
      type: "standard",
      launcherTitle: "",
    };
    const script = document.createElement("script");
    script.src = `${BASE_URL}/packs/js/sdk.js`;
    script.async = true;
    script.onload = () => {
      window.chatwootSDK?.run({ websiteToken, baseUrl: BASE_URL });
    };
    document.body.appendChild(script);
  }, [pastHero]);

  return null;
}
