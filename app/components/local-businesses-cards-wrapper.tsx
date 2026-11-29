"use client";

import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";
import {
  Stethoscope,
  Scissors,
  UtensilsCrossed,
  Dumbbell,
  Wrench,
  Scale,
  DraftingCompass,
  Building2,
  Calculator,
} from "lucide-react";

// Local service businesses the receptionist fits out of the box — expands on
// hover/tap, no modal.
const businesses: CardItem[] = [
  {
    id: 1,
    title: "Clinics & dentists",
    description: "Patients book, reschedule and ask about treatments on WhatsApp — even after hours.",
    imgSrc: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800",
    icon: <Stethoscope className="size-6" />,
  },
  {
    id: 2,
    title: "Salons & spas",
    description: "Instagram DMs turn into appointments, with the right stylist and the right slot.",
    imgSrc: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800",
    icon: <Scissors className="size-6" />,
  },
  {
    id: 3,
    title: "Restaurants & cafés",
    description: "Reservations taken in any language, every guest captured for the next promotion.",
    imgSrc: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    icon: <UtensilsCrossed className="size-6" />,
  },
  {
    id: 4,
    title: "Gyms & coaches",
    description: "Trial sessions booked and leads qualified while you're on the floor training.",
    imgSrc: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    icon: <Dumbbell className="size-6" />,
  },
  {
    id: 5,
    title: "Home services & repairs",
    description: "Quotes requested, jobs scheduled and follow-ups sent — without missing a call.",
    imgSrc: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    icon: <Wrench className="size-6" />,
  },
  {
    id: 6,
    title: "Law firms",
    description: "Enquiries screened and consultations booked — a $5,000 client never waits until Monday.",
    imgSrc: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800",
    icon: <Scale className="size-6" />,
  },
  {
    id: 7,
    title: "Architects & studios",
    description: "Project briefs captured up front, discovery calls landing straight on your calendar.",
    imgSrc: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800",
    icon: <DraftingCompass className="size-6" />,
  },
  {
    id: 8,
    title: "Real estate agencies",
    description: "Viewings scheduled and buyers qualified by budget — before an agent lifts a finger.",
    imgSrc: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
    icon: <Building2 className="size-6" />,
  },
  {
    id: 9,
    title: "Accountants & consultants",
    description: "New-client intake handled end to end, from first question to booked appointment.",
    imgSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800",
    icon: <Calculator className="size-6" />,
  },
];

export default function LocalBusinessesCardsWrapper() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-8 mt-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.5fr] lg:gap-10">
        <div className="flex flex-col justify-center gap-2.5">
          <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-primary">
            Built for service businesses
          </span>
          <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug">
            Works the way your business works
          </h3>
          <p className="text-muted-foreground text-[0.9rem] leading-relaxed">
            From the clinic taking WhatsApp bookings at midnight to the law firm
            screening a $5,000 client on a Sunday — the same receptionist,
            trained on your services, your prices and your calendar.
          </p>
        </div>
        <ExpandingCards items={businesses} defaultActiveIndex={0} className="max-w-none" />
      </div>
    </div>
  );
}
