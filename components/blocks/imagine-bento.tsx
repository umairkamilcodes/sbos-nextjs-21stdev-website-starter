"use client";

import React from "react";
import { KamilCard } from "@/components/ui/kamil-card";
import InteractiveGlobe from "@/components/visual_elements/visual-element-14-interactive-globe";
import { AIAudioPlayer } from "@/components/visual_elements/visual-element-18-audio-player";
import AnimatedItemList, { ListItem } from "@/components/visual_elements/visual-element-9-animated-item-list";

const bookingInquiries: ListItem[] = [
  { id: "1", name: "Maria Rodriguez", description: "Hola, ¿tienen cita disponible mañana por la tarde?", icon: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop", color: "#E8F3FF", time: "Calling at 9:42 PM" },
  { id: "2", name: "John Chen", description: "Can I reschedule my Thursday 3pm haircut to Friday?", icon: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop", color: "#FFF4E8", time: "Web chat at 11:15 PM" },
  { id: "3", name: "Fatima Al-Hassan", description: "هل يمكنني الحجز للسبت في الصباح؟", icon: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop", color: "#F3E8FF", time: "Calling at 7:30 AM" },
  { id: "4", name: "David Smith", description: "Need to cancel my appointment for next Monday.", icon: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop", color: "#E8FFF4", time: "Web chat at 6:08 AM" },
  { id: "5", name: "Priya Patel", description: "क्या डॉ. शर्मा शुक्रवार को उपलब्ध हैं?", icon: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop", color: "#FFE8E8", time: "Calling at 10:50 PM" },
  { id: "6", name: "Li Wei", description: "周六上午有空吗？我想预约。", icon: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop", color: "#E8F3FF", time: "Web chat at 1:24 AM" },
  { id: "7", name: "Sarah Johnson", description: "Do you have anything earlier than my 4pm?", icon: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop", color: "#FFF4E8", time: "Calling at 8:12 AM" },
  { id: "8", name: "Carlos Silva", description: "Quero marcar uma consulta para a próxima semana.", icon: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop", color: "#F3E8FF", time: "Calling at 11:58 PM" },
  { id: "9", name: "Jennifer Brown", description: "Is your specialist available this Saturday?", icon: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop", color: "#E8FFF4", time: "Web chat at 5:47 AM" },
  { id: "10", name: "Ahmed Khan", description: "What's your earliest appointment tomorrow?", icon: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop", color: "#FFE8E8", time: "Calling at 10:33 PM" },
];

export default function ImagineBento({
  showBooking = true,
}: {
  showBooking?: boolean;
} = {}) {
  return (
    <div className="flex flex-col gap-4">
      {/* 3 stacked feature cards */}
      <div className="flex flex-col gap-4">
        {/* Always-On (Globe) */}
        <KamilCard
          className="col-span-3 h-[280px]"
          background={
            <div className="grid grid-cols-[1.2fr_1fr] h-full w-full">
              <div className="flex flex-col justify-center gap-2.5 p-7 bg-background">
                <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-primary">
                  Always on
                </span>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug">
                  Never says &quot;sorry, we&apos;re closed&quot;
                </h3>
                <p className="text-neutral-400 text-[0.9rem] leading-relaxed">
                  9pm, 11pm, 6am — customers don&apos;t disappear, they go to your competitor.
                  Your AI receptionist takes the booking instead. Holidays too.
                </p>
              </div>
              <div className="relative bg-gradient-to-br from-background via-background to-primary/10 flex items-center justify-center overflow-hidden">
                <InteractiveGlobe />
              </div>
            </div>
          }
        />

        {/* Multilingual */}
        <KamilCard
          className="col-span-3 h-[280px]"
          background={
            <div className="grid grid-cols-[1fr_1.2fr] h-full w-full">
              <div className="relative bg-gradient-to-br from-background via-background to-primary/10 flex items-center justify-center overflow-hidden">
                <AIAudioPlayer
                  tracks={[
                    { title: "English", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/english.mp3" },
                    { title: "Spanish", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/spanish.mp3" },
                    { title: "Chinese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/chinese.mp3" },
                    { title: "Arabic", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/arabic.mp3" },
                    { title: "Hindi", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/hindi.mp3" },
                    { title: "Vietnamese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/vietnamese.mp3" },
                    { title: "Korean", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/korean.mp3" },
                    { title: "Portuguese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/portuguese.mp3" },
                    { title: "French", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/french.mp3" },
                    { title: "Russian", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/russian.mp3" },
                    { title: "Japanese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/japanese.mp3" },
                    { title: "German", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/german.mp3" },
                    { title: "Italian", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/italian.mp3" },
                    { title: "Polish", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/polish.mp3" },
                    { title: "Tagalog", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/tagalog.mp3" },
                  ]}
                  artistImage="https://umairkamil.com/wp-content/uploads/2025/01/umair-kamil-profile-picture-400px-by-400px.png"
                  artist="Your AI Receptionist"
                  showProgress={false}
                  showVolume={false}
                  demoMode={false}
                  visualizerBars={28}
                />
              </div>
              <div className="flex flex-col justify-center gap-2.5 p-7 bg-background">
                <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-primary">
                  Multilingual voice
                </span>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug">
                  Speaks your customer&apos;s language
                </h3>
                <p className="text-neutral-400 text-[0.9rem] leading-relaxed">
                  30+ languages with natural pacing, filler words and warmth. Spanish at 10pm,
                  Arabic at sunrise — handled, without multilingual staff.
                </p>
              </div>
            </div>
          }
        />

        {showBooking && <BookingLifecycleCard />}
      </div>
    </div>
  );
}

// The booking-lifecycle tile, exported standalone so the appointments
// section can use it outside the bento.
export function BookingLifecycleCard() {
  return (
        <KamilCard
          className="col-span-3 h-[280px]"
          background={
            <div className="grid grid-cols-[1.2fr_1fr] h-full w-full">
              <div className="flex flex-col justify-center gap-2.5 p-7 bg-background">
                <span className="font-mono text-[0.66rem] tracking-[0.1em] uppercase text-primary">
                  Full booking lifecycle
                </span>
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.01em] leading-snug">
                  Books, reschedules &amp; cancels — under a minute
                </h3>
                <p className="text-neutral-400 text-[0.9rem] leading-relaxed">
                  Plugged into your calendar and CRM. Appointments land on the right contact,
                  notes on the right record. Nothing floats in limbo.
                </p>
              </div>
              <div className="relative bg-background overflow-hidden">
                <AnimatedItemList
                  lists={bookingInquiries}
                  title=""
                  showGradient={false}
                  maxItems={3}
                  animationDelay={3000}
                  repeatCount={5}
                />
              </div>
            </div>
          }
        />
  );
}
