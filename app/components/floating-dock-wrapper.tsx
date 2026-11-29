"use client";

import { useEffect, useState } from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconHome,
  IconSpeakerphone,
  IconUsersGroup,
  IconRoute,
  IconHandClick,
  IconInfoCircle,
  IconShoppingBag,
  IconForms,
  IconBrandGoogle,
  IconUsers,
  IconMessageChatbot,
  IconCalendarEvent,
} from "@tabler/icons-react";

const iconClass = "h-full w-full text-neutral-500 dark:text-neutral-300";

const items = [
  { title: "Home", icon: <IconHome className={iconClass} />, href: "/" },
  { title: "Marketing", icon: <IconSpeakerphone className={iconClass} />, href: "/sections/marketing" },
  { title: "People", icon: <IconUsersGroup className={iconClass} />, href: "/sections/people" },
  { title: "Logos", icon: <IconBrandGoogle className={iconClass} />, href: "/sections/logos" },
  { title: "Process", icon: <IconRoute className={iconClass} />, href: "/sections/process" },
  { title: "Interactive", icon: <IconHandClick className={iconClass} />, href: "/sections/interactive" },
  { title: "Info", icon: <IconInfoCircle className={iconClass} />, href: "/sections/info" },
  { title: "Products", icon: <IconShoppingBag className={iconClass} />, href: "/sections/products" },
  { title: "Forms & Data", icon: <IconForms className={iconClass} />, href: "/sections/forms" },
  { title: "Profile", icon: <IconUsers className={iconClass} />, href: "/book-call" },
  { title: "Chat", icon: <IconMessageChatbot className={iconClass} />, href: "/chat" },
  { title: "Book a Call", icon: <IconCalendarEvent className={iconClass} />, href: "/book-call" },
];

const PROFILE_INDEX = items.findIndex((item) => item.title === "Profile");

export default function FloatingDockWrapper() {
  // Point Profile at a real employee. The document_id is assigned by
  // Firestore, so it can only come from the live list — a hardcoded id
  // 400s upstream and silently renders demo data via the detail page's
  // fallback. Until the list resolves, Profile falls back to /book-call.
  const [profileHref, setProfileHref] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/employees")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data?.success || !Array.isArray(data.data)) return;
        // Sort rather than trusting the API's order: it currently returns
        // display_order ascending, but that is not part of the contract.
        // Lowest display_order is the primary profile.
        const [first] = [...data.data].sort(
          (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)
        );
        if (first?.document_id) {
          setProfileHref(`/employee/${first.document_id}`);
        }
      })
      .catch(() => {
        // Leave Profile pointing at /book-call.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const resolvedItems = profileHref
    ? items.map((item, i) =>
        i === PROFILE_INDEX ? { ...item, href: profileHref } : item
      )
    : items;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <FloatingDock items={resolvedItems} />
    </div>
  );
}
