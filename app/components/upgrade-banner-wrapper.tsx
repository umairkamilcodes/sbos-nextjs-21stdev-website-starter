"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { UpgradeBanner } from "@/components/ui/upgrade-banner";
import { Button } from "@/components/ui/button";

export default function UpgradeBannerWrapper({
  variant = "banner",
}: {
  variant?: "banner" | "popup";
} = {}) {
  const router = useRouter();
  const [dismissed, setDismissed] = useState(false);
  const [popped, setPopped] = useState(false);

  // Popup variant: the banner hides behind a button — press for the news.
  if (variant === "popup") {
    return (
      <div className="flex flex-col items-center gap-4 py-6">
        {popped ? (
          <UpgradeBanner
            buttonText="We just raised our Series A — $100M"
            description="to keep your AI employees working nights, weekends and public holidays"
            onClick={() => router.push("/sections")}
            onClose={() => setPopped(false)}
          />
        ) : (
          <Button variant="outline" onClick={() => setPopped(true)}>
            🎉 We have news
          </Button>
        )}
      </div>
    );
  }

  if (dismissed) return null;

  return (
    <div className="py-6">
      <UpgradeBanner
        buttonText="Browse the component catalog"
        description="every section on this page is a reusable component"
        onClick={() => router.push("/sections")}
        onClose={() => setDismissed(true)}
      />
    </div>
  );
}
