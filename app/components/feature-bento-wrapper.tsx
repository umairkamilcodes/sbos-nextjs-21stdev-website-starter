"use client";

import ImagineBento, { BookingLifecycleCard } from "@/components/blocks/imagine-bento";

export default function FeatureBentoWrapper({
  showBooking = true,
  wide = false,
}: {
  showBooking?: boolean;
  wide?: boolean;
} = {}) {
  return (
    <div className={wide ? "mx-auto max-w-7xl" : "mx-auto max-w-5xl"}>
      <ImagineBento showBooking={showBooking} />
    </div>
  );
}

// The booking-lifecycle tile alone — used by the appointments section.
export function BookingCardWrapper() {
  return (
    <div className="mx-auto max-w-5xl">
      <BookingLifecycleCard />
    </div>
  );
}
