"use client"

import { useState, useEffect, useMemo } from "react"
import { MapPin, Clock, Languages, Sun, Moon } from "lucide-react"
import Image from "next/image"

interface FeaturedSpotlightProps {
  name: string
  imageUrl?: string
  jobTitle?: string
  location?: string
  timezone?: string
  languages?: string[]
  description?: string
  tags?: string[]
}

function useCurrentTime(timezone?: string) {
  const [currentTime, setCurrentTime] = useState<Date | null>(null)

  useEffect(() => {
    // Set initial time on client
    setCurrentTime(new Date())

    // Update every 60 seconds instead of every second for better performance
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  if (!currentTime || !timezone) return null

  try {
    const timeString = currentTime.toLocaleTimeString("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })

    const hour = parseInt(
      currentTime.toLocaleTimeString("en-US", {
        timeZone: timezone,
        hour: "numeric",
        hour12: false,
      })
    )

    // Day is roughly 6am to 6pm
    const isDaytime = hour >= 6 && hour < 18

    return { timeString, isDaytime }
  } catch {
    return null
  }
}

export function FeaturedSpotlight({
  name,
  imageUrl,
  jobTitle,
  location,
  timezone,
  languages = [],
  description,
  tags = [],
}: FeaturedSpotlightProps) {
  const [isHovered, setIsHovered] = useState(false)
  const timeInfo = useCurrentTime(timezone)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  // Split name into first and last for the title display
  const nameParts = name.split(" ")
  const firstName = nameParts[0] || ""
  const lastName = nameParts.slice(1).join(" ") || ""

  // Shared timing function
  const cubicBezierTiming = "cubic-bezier(0.16, 1, 0.3, 1)"

  // Memoize style objects to prevent recreation on every render
  const nameStyle = useMemo(() => ({
    transform: isHovered ? "translateY(-2px)" : "translateY(0)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  const imageContainerStyle = useMemo(() => ({
    transform: isHovered ? "translateX(4px) translateY(-4px)" : "translateX(0) translateY(0)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  const frameOutlineStyle = useMemo(() => ({
    borderColor: isHovered ? "hsl(var(--foreground) / 0.15)" : "transparent",
    transform: isHovered ? "scale(1.01)" : "scale(1)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  const shadowStyle = useMemo(() => ({
    boxShadow: isHovered ? "0 24px 64px hsl(var(--foreground) / 0.1)" : "0 0 0 transparent",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  const imageScaleStyle = useMemo(() => ({
    transform: isHovered ? "scale(1.03)" : "scale(1)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  const overlayStyle = useMemo(() => ({
    opacity: isHovered ? 1 : 0,
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered])

  // Corner accent styles with staggered delays
  const cornerAccentStyles = useMemo(() => ({
    topLeft: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "top" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "50ms",
    },
    topLeftH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "left" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "100ms",
    },
    bottomRight: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "bottom" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "150ms",
    },
    bottomRightH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "right" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "200ms",
    },
  }), [isHovered])

  return (
    <div
      className="group relative flex cursor-default flex-col items-center gap-8 md:flex-row md:items-start md:gap-12 lg:gap-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left: Text Block */}
      <div className="relative z-10 flex w-full max-w-150 shrink-0 flex-col items-center text-center md:w-125 md:items-start md:text-left lg:w-150 lg:pt-4">
        {/* Label with vertical accent bar - right aligned */}
        {jobTitle && (
          <div className="mb-6 flex items-center gap-3 self-end md:mb-8 md:gap-4">
            <div className="bg-primary h-8 w-1 md:h-10 md:w-1.5"></div>
            <span className="text-sm md:text-base font-mono tracking-tight uppercase text-primary">
              {jobTitle}
            </span>
          </div>
        )}

        {/* Name - modernist typography - center aligned */}
        <h2 className="relative self-center text-center">
          <span
            className="block text-4xl font-bold tracking-tighter text-foreground transition-all duration-700 sm:text-5xl md:text-5xl lg:text-6xl"
            style={nameStyle}
          >
            {firstName}
            {lastName && <span className="text-primary/20">_</span>}
            {lastName}
          </span>
        </h2>

        {/* Location, Timezone, Languages - single line */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground md:gap-4">
          {languages.length > 0 && (
            <div className="flex items-center gap-1.5">
              <Languages className="h-4 w-4" />
              <span>{languages.join(", ")}</span>
            </div>
          )}
          {location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
          )}
          {timezone && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              <span>{timezone}</span>
            </div>
          )}
          {timeInfo && (
            <div className="flex items-center gap-1.5">
              {timeInfo.isDaytime ? (
                <Sun className="h-4 w-4 text-green-500" />
              ) : (
                <Moon className="h-4 w-4 text-red-500" />
              )}
              <span className="font-mono">{timeInfo.timeString}</span>
            </div>
          )}
        </div>

        {/* Description - muted box with border accent - left aligned */}
        {description && (
          <div className="mt-6 bg-muted/30 p-4 border-l-2 border-primary self-start text-left md:mt-8 lg:mt-10">
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          </div>
        )}

        {/* Numbered Expertise Sections */}
        {tags.length > 0 && (
          <div className="mt-6 w-full md:mt-8 lg:mt-10">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-5">
              {tags.slice(0, 5).map((tag, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="font-mono text-xl font-bold text-primary shrink-0 md:text-2xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-0.5 min-w-0">
                    <h3 className="text-xs uppercase tracking-wider font-medium wrap-break-word md:text-sm">
                      {tag}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Right: Image Block */}
      <div
        className="relative transition-all duration-700"
        style={imageContainerStyle}
      >
        {/* Frame outline */}
        <div
          className="absolute -inset-3 border transition-all duration-700 md:-inset-4"
          style={frameOutlineStyle}
        />

        {/* Image container - responsive sizing */}
        <div className="relative h-70 w-65 overflow-hidden sm:h-80 sm:w-75 md:h-90 md:w-80 lg:h-105 lg:w-95">
          <div
            className="absolute -inset-1 transition-all duration-700"
            style={shadowStyle}
          />

          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={`${name} profile`}
              fill
              sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, (max-width: 1024px) 320px, 380px"
              className="object-cover transition-all duration-1000"
              style={imageScaleStyle}
              priority
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center bg-primary/10 transition-all duration-1000"
              style={imageScaleStyle}
            >
              <span className="text-6xl font-medium text-primary sm:text-7xl md:text-8xl">
                {getInitials(name)}
              </span>
            </div>
          )}

          <div
            className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent transition-opacity duration-700"
            style={overlayStyle}
          />

          {/* Corner accents */}
          <div
            className="absolute left-2 top-2 h-5 w-px bg-white/80 transition-all duration-500 md:left-3 md:top-3 md:h-6"
            style={cornerAccentStyles.topLeft}
          />
          <div
            className="absolute left-2 top-2 h-px w-5 bg-white/80 transition-all duration-500 md:left-3 md:top-3 md:w-6"
            style={cornerAccentStyles.topLeftH}
          />
          <div
            className="absolute bottom-2 right-2 h-5 w-px bg-white/80 transition-all duration-500 md:bottom-3 md:right-3 md:h-6"
            style={cornerAccentStyles.bottomRight}
          />
          <div
            className="absolute bottom-2 right-2 h-px w-5 bg-white/80 transition-all duration-500 md:bottom-3 md:right-3 md:w-6"
            style={cornerAccentStyles.bottomRightH}
          />
        </div>
      </div>
    </div>
  )
}
