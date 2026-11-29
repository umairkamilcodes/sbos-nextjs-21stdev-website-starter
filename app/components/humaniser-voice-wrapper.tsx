"use client";

import { AIAudioPlayer } from "@/components/visual_elements/visual-element-18-audio-player";
import { Heading } from "@/components/ui/heading";

const voiceTracks = [
  { title: "English", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/english.mp3" },
  { title: "Spanish", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/spanish.mp3" },
  { title: "Arabic", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/arabic.mp3" },
  { title: "Hindi", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/hindi.mp3" },
  { title: "Chinese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/chinese.mp3" },
  { title: "French", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/french.mp3" },
  { title: "Portuguese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/portuguese.mp3" },
  { title: "Japanese", audioUrl: "https://umairkamil.com/wp-content/uploads/2025/06/japanese.mp3" },
];

const craftPoints = [
  {
    title: "A voice that breathes",
    body: "Expressive conversational voices with warmth, confidence and natural pauses — not the flat robot your customers hang up on.",
  },
  {
    title: "An opener that isn't \"how can I help you\"",
    body: "Every AI opens the same way. Yours doesn't — it greets like a person who works at your business, because it does.",
  },
  {
    title: "The Humaniser prompt",
    body: "The single highest-leverage change you can make: natural pacing, plain speech and the manners of a good employee, on voice and in chat alike.",
  },
];

// Funnel stage 3: the humanising masterclass — hear the voice, then the craft.
export default function HumaniserVoiceWrapper() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          {craftPoints.map((point) => (
            <div key={point.title}>
              <Heading level="h4" className="mb-2">
                {point.title}
              </Heading>
              <p className="text-muted-foreground">{point.body}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center">
          <AIAudioPlayer
            tracks={voiceTracks}
            artist="Your AI receptionist"
            demoMode={false}
            className="w-full max-w-md"
          />
        </div>
      </div>
    </div>
  );
}
