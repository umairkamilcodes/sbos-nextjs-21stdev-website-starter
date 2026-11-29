"use client";

import { ArticleCard } from "@/components/ui/blog-post-card";

export default function ArticleCardsWrapper() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      <ArticleCard
        headline="Why Your WhatsApp Is Your Highest-Converting Sales Channel"
        cover="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
        publishedAt={new Date("2024-12-15")}
        authorName="Sarah Chen"
        authorAvatar="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100"
      />
      <ArticleCard
        headline="Hiring an AI Receptionist: What Changes in Week One"
        cover="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
        publishedAt={new Date("2024-12-10")}
        authorName="Marcus Johnson"
      />
      <ArticleCard
        headline="Credits vs Subscriptions: The Real Cost of Automation Tools"
        cover="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800"
        publishedAt={new Date("2024-12-05")}
        authorName="Elena Rodriguez"
        authorAvatar="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100"
      />
    </div>
  );
}
