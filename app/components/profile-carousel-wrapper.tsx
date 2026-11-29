"use client";

import { useState } from "react";
import { Heading } from "@/components/ui/heading";
import { KamilCard } from "@/components/ui/kamil-card";
import { CarouselLayout } from "@/components/layouts/16-carousel-layout";
import ProfileCard, {
  Channel,
  MetaData,
} from "@/components/visual_elements/visual-element-12-profile-card";
import { EmployeeModal } from "@/components/ui/employee-modal";
import { makeDemoEmployee } from "@/app/components/demo-employee";
import { FaProjectDiagram, FaWhatsapp, FaInstagram, FaTelegram } from "react-icons/fa";

interface ShowcaseProfile {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string[];
  channels: Channel[];
  metaData: MetaData[];
}

const demoChannels: Channel[] = [
  { name: "whatsapp", icon: FaWhatsapp, url: "#" },
  { name: "instagram", icon: FaInstagram, url: "#" },
  { name: "telegram", icon: FaTelegram, url: "#" },
];

const demoProfiles: ShowcaseProfile[] = [
  {
    id: "p1",
    name: "AI Receptionist",
    description: "Books, reschedules & cancels appointments across every channel.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop",
    tags: ["Voice", "WhatsApp", "Bookings"],
    channels: demoChannels,
    metaData: [{ entity: "Workflows", number: 4, icon: FaProjectDiagram }],
  },
  {
    id: "p2",
    name: "Sales Follow-up Agent",
    description: "Chases every lead so none are left to die in the CRM.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
    tags: ["CRM", "Follow-ups", "Email"],
    channels: demoChannels.slice(0, 2),
    metaData: [{ entity: "Workflows", number: 3, icon: FaProjectDiagram }],
  },
  {
    id: "p3",
    name: "Content Repurposer",
    description: "Turns one recording into posts, clips and newsletters.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop",
    tags: ["Content", "Social", "Newsletter"],
    channels: demoChannels.slice(1),
    metaData: [{ entity: "Workflows", number: 5, icon: FaProjectDiagram }],
  },
  {
    id: "p4",
    name: "Support Triage Agent",
    description: "Answers the easy 80% and routes the rest to a human.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop",
    tags: ["Support", "Knowledge Base"],
    channels: demoChannels,
    metaData: [{ entity: "Workflows", number: 2, icon: FaProjectDiagram }],
  },
];

// The SBOS agent catalogue — what tenants actually buy over their lifetime.
const agentProfiles: ShowcaseProfile[] = [
  {
    id: "a1",
    name: "Basic AI Agent",
    description: "Your first AI receptionist — answers on WhatsApp, Instagram, Telegram, web and voice.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=600&fit=crop",
    tags: ["Receptionist", "All channels"],
    channels: demoChannels,
    metaData: [{ entity: "Workflows", number: 3, icon: FaProjectDiagram }],
  },
  {
    id: "a2",
    name: "Customer Support Trainer",
    description: "The Claude Code operator agent that writes, tunes and tests your receptionist for you.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
    tags: ["Claude Code", "Operations"],
    channels: demoChannels.slice(0, 2),
    metaData: [{ entity: "Workflows", number: 5, icon: FaProjectDiagram }],
  },
  {
    id: "a3",
    name: "Website AI Agent",
    description: "The full-width ChatKit experience — your agent as the hero of your own website.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop",
    tags: ["ChatKit", "Website"],
    channels: demoChannels.slice(1),
    metaData: [{ entity: "Workflows", number: 4, icon: FaProjectDiagram }],
  },
  {
    id: "a4",
    name: "Appointments Agent",
    description: "Checks live availability, books, reschedules and cancels — the full Calendly lifecycle.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop",
    tags: ["Calendly", "Bookings"],
    channels: demoChannels,
    metaData: [{ entity: "Workflows", number: 5, icon: FaProjectDiagram }],
  },
  {
    id: "a5",
    name: "Analytics Agent",
    description: "Website analytics, lead scoring and cost-per-lead — every conversation measured.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop",
    tags: ["Analytics", "Lead scoring"],
    channels: demoChannels.slice(0, 2),
    metaData: [{ entity: "Workflows", number: 2, icon: FaProjectDiagram }],
  },
];

const profileSets = {
  demo: demoProfiles,
  agents: agentProfiles,
} as const;

export default function ProfileCarouselWrapper({
  showHeading = true,
  profiles = "demo",
}: {
  showHeading?: boolean;
  profiles?: keyof typeof profileSets;
} = {}) {
  const [selected, setSelected] = useState<ShowcaseProfile | null>(null);
  const [open, setOpen] = useState(false);

  const cards = profileSets[profiles].map((profile) => (
    <div
      key={profile.id}
      className="cursor-pointer"
      onClick={() => {
        setSelected(profile);
        setOpen(true);
      }}
    >
      <KamilCard
        name={profile.name}
        description={profile.description}
        background={
          <ProfileCard
            image={profile.image}
            tags={profile.tags}
            channels={profile.channels}
            metaData={profile.metaData}
            alt={`${profile.name} profile image`}
            imageShape="square"
            imageSize="lg"
            className="w-full h-full"
          />
        }
        className="w-85 md:w-90 h-[500px]"
      />
    </div>
  ));

  return (
    <section className="mb-20">
      {showHeading && (
        <>
          <Heading level="h2" className="mb-2">
            Profile Carousel + Modal
          </Heading>
          <p className="mb-8 text-muted-foreground">
            Draggable, tilted card carousel (KamilCard + ProfileCard). Clicking a
            card opens a shadcn Dialog — swap the demo data for agents, products,
            or team members.
          </p>
        </>
      )}
      <CarouselLayout cards={cards} gap={28} applyTilt tiltDegree={3} />

      {/* Same modal as the team carousel — the one canonical modal. */}
      <EmployeeModal
        isOpen={open}
        onClose={() => setOpen(false)}
        employee={
          selected
            ? makeDemoEmployee({
                name: selected.name,
                bio: selected.description,
                job_title: selected.tags.join(" · "),
                image_url: selected.image,
                expertise: selected.tags,
              })
            : null
        }
      />
    </section>
  );
}
