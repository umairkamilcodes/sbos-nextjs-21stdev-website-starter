"use client";

import { useState } from "react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";
import { EmployeeModal } from "@/components/ui/employee-modal";
import { makeDemoEmployee } from "@/app/components/demo-employee";
import { Rocket, Database, Sparkles, BarChart3 } from "lucide-react";

const teamMembers: CardItem[] = [
  {
    id: 1,
    title: "Sarah Chen",
    description: "CEO & Co-founder with 15+ years in AI and machine learning",
    imgSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800",
    icon: <Rocket className="size-6" />,
  },
  {
    id: 2,
    title: "Marcus Johnson",
    description: "CTO leading our engineering team and technical strategy",
    imgSrc: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800",
    icon: <Database className="size-6" />,
  },
  {
    id: 3,
    title: "Elena Rodriguez",
    description: "Head of Product driving innovation and user experience",
    imgSrc: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800",
    icon: <Sparkles className="size-6" />,
  },
  {
    id: 4,
    title: "James Wilson",
    description: "VP of Sales with a track record of scaling startups",
    imgSrc: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    icon: <BarChart3 className="size-6" />,
  },
];

export default function ExpandingCardsWrapper() {
  const [selectedId, setSelectedId] = useState<string | number | null>(null);
  const selected = teamMembers.find((m) => m.id === selectedId);

  return (
    <div className="flex justify-center">
      <ExpandingCards
        items={teamMembers}
        defaultActiveIndex={0}
        onCardClick={(id) => setSelectedId(id)}
      />
      {/* Same modal as the team carousel — the one canonical modal. */}
      <EmployeeModal
        isOpen={selectedId !== null}
        onClose={() => setSelectedId(null)}
        employee={
          selected
            ? makeDemoEmployee({
                name: selected.title,
                bio: selected.description,
                job_title: selected.description.split(" ").slice(0, 3).join(" "),
                image_url: selected.imgSrc,
              })
            : null
        }
      />
    </div>
  );
}
