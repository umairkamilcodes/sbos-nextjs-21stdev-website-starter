"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Heading } from "@/components/ui/heading"
import { useCarouselTransition } from "@/hooks/guarahooks/use-carousel-transition"

interface Story {
  id: number
  content: string
  image: string
}

const defaultStories: Story[] = [
  {
    id: 1,
    content: "A customer messages you at midnight. Your AI employee answers in seconds, in their language — about your products, your prices, your availability. No missed enquiry, ever again.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 2,
    content: "The conversation becomes a lead in your CRM, a booking on your calendar, a payment in your account. WhatsApp, Instagram and your website all flow into one dashboard.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2940&auto=format&fit=crop",
  },
  {
    id: 3,
    content: "And you own all of it. Start at $36 one-time, run on credits that never expire, bring your own AI key. No subscription meter running while you sleep.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2940&auto=format&fit=crop",
  },
]

interface StoryNarratorProps {
  stories?: Story[]
}

export default function StoryNarrator({ stories = defaultStories }: StoryNarratorProps) {
  const { active, isTransitioning, goTo, next, prev } = useCarouselTransition({
    itemCount: stories.length,
  })

  const current = stories[active]

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Image */}
        <img
          className={`rounded-lg grayscale transition-all duration-300 w-full ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
          src={current.image}
          alt="story image"
          loading="lazy"
        />

        {/* Content */}
        <div className="flex flex-col justify-between">
          {/* Index number and story content */}
          <div className="relative">
            {/* Index number - positioned top left */}
            <span
              className="block text-[60px] md:text-[80px] font-light leading-none text-foreground/10 select-none transition-all duration-500 mb-6 md:mb-8"
              style={{ fontFeatureSettings: '"tnum"' }}
            >
              {String(active + 1).padStart(2, "0")}
            </span>

            <Heading
              level="h3"
              weight="light"
              className={`leading-relaxed transition-all duration-300 ${
                isTransitioning ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"
              }`}
            >
              {current.content}
            </Heading>
          </div>

          {/* Navigation - vertical line selector */}
          <div className="mt-8 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                {stories.map((_, index: number) => (
                  <button key={index} onClick={() => goTo(index)} className="group relative py-4">
                    <span
                      className={`block h-px transition-all duration-500 ease-out ${
                        index === active
                          ? "w-12 bg-foreground"
                          : "w-6 bg-foreground/20 group-hover:w-8 group-hover:bg-foreground/40"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-xs text-muted-foreground tracking-widest uppercase">
                {String(active + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={prev}
                className="p-2 rounded-full text-foreground/40 hover:text-foreground hover:bg-foreground/5 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="p-2 rounded-full text-foreground/40 hover:text-foreground hover:bg-foreground/5 transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function StoryNarratorAlt({ stories = defaultStories }: StoryNarratorProps) {
  const { active, isTransitioning, goTo, next, prev } = useCarouselTransition({
    itemCount: stories.length,
  })

  const current = stories[active]

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-12">
      {/* Top row: Index on left, Image on right */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12">
        {/* Left: Index number */}
        <div className="hidden md:flex items-center justify-start">
          <span
            className="text-[180px] font-light leading-none text-foreground/10 select-none transition-all duration-500"
            style={{ fontFeatureSettings: '"tnum"' }}
          >
            {String(active + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Right: Image */}
        <img
          className={`rounded-lg grayscale transition-all duration-300 w-full ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
          src={current.image}
          alt="story image"
          loading="lazy"
        />
      </div>

      {/* Bottom: Story content */}
      <div className="mt-8 md:mt-12">
        <Heading
          level="h3"
          weight="light"
          className={`leading-relaxed max-w-3xl transition-all duration-300 ${
            isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
        >
          {current.content}
        </Heading>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              {stories.map((_, index: number) => (
                <button key={index} onClick={() => goTo(index)} className="group relative py-4">
                  <span
                    className={`block h-px transition-all duration-500 ease-out ${
                      index === active
                        ? "w-12 bg-foreground"
                        : "w-6 bg-foreground/20 group-hover:w-8 group-hover:bg-foreground/40"
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              {String(active + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={prev}
              className="p-2 rounded-full text-foreground/40 hover:text-foreground hover:bg-foreground/5 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-full text-foreground/40 hover:text-foreground hover:bg-foreground/5 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
