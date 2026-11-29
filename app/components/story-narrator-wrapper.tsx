"use client";

import StoryNarrator, { StoryNarratorAlt } from "@/components/blocks/story-narrator";

const defaultStories = [
  {
    id: 1,
    content: "The attention to detail and creative vision transformed our brand identity completely.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800",
  },
  {
    id: 2,
    content: "Working with them felt like a true creative partnership from day one.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800",
  },
  {
    id: 3,
    content: "They understand that great design is invisible yet unforgettable.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800",
  },
];

// Story set: Claude Code as the operator agent that trains your receptionist.
const operationsStories = [
  {
    id: 1,
    content: "You never write a system prompt by hand. Claude Code connects to your Second Brain OS account as an operator agent and does the configuring for you.",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800",
  },
  {
    id: 2,
    content: "It messages your live receptionist, reads the actual replies, and rewrites the prompt, tools, knowledge and skills until a real customer would be satisfied.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
  },
  {
    id: 3,
    content: "You supply the business judgement — what counts as a real lead, what to promise, what to never say. It handles the implementation and tests it end to end.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800",
  },
];

const storySets = {
  default: defaultStories,
  operations: operationsStories,
} as const;

export default function StoryNarratorWrapper({
  variant = "default",
  stories = "default",
}: {
  variant?: "default" | "alt";
  stories?: keyof typeof storySets;
}) {
  const set = [...storySets[stories]];
  return (
    <div className="py-12">
      {variant === "alt" ? (
        <StoryNarratorAlt stories={set} />
      ) : (
        <StoryNarrator stories={set} />
      )}
    </div>
  );
}
