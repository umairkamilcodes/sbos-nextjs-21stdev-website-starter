"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface Pill {
  text: string
  color: string
  x?: string
  y?: string
  rotation?: number
}

interface StaticPillsProps {
  pills?: Pill[]
  className?: string
}

const DEFAULT_PILLS: Pill[] = [
  { text: "Innovation", color: "bg-blue-500", x: "12%", y: "75%", rotation: -15 },
  { text: "Technology", color: "bg-purple-500", x: "28%", y: "85%", rotation: 12 },
  { text: "Creative", color: "bg-pink-500", x: "45%", y: "70%", rotation: -8 },
  { text: "Design", color: "bg-green-500", x: "65%", y: "80%", rotation: 5 },
  { text: "Development", color: "bg-orange-500", x: "20%", y: "65%", rotation: -10 },
  { text: "Solutions", color: "bg-red-500", x: "78%", y: "75%", rotation: 15 },
  { text: "Digital", color: "bg-indigo-500", x: "35%", y: "78%", rotation: -5 },
  { text: "Future", color: "bg-yellow-500", x: "55%", y: "88%", rotation: 8 },
]

// Function to generate a scattered position for pills across the entire space
function generateScatteredPosition(index: number, total: number): { x: string; y: string; rotation: number } {
  // Create zones: top (15-35%), middle (40-60%), bottom (65-85%)
  const zones = [
    { min: 15, max: 35 },  // Top zone
    { min: 40, max: 60 },  // Middle zone
    { min: 65, max: 85 }   // Bottom zone
  ]
  
  // Distribute pills across zones
  const zoneIndex = index % zones.length
  const zone = zones[zoneIndex]
  
  // Create horizontal distribution within each zone
  const pillsPerZone = Math.ceil(total / zones.length)
  const positionInZone = Math.floor(index / zones.length)
  
  // Calculate X position with good spacing
  const columns = Math.ceil(Math.sqrt(pillsPerZone))
  const col = positionInZone % columns
  const baseX = (col + 0.5) * (100 / columns)
  
  // Add randomness for natural scattering
  const randomX = baseX + (Math.random() * 15 - 7.5)
  const randomY = zone.min + Math.random() * (zone.max - zone.min)
  
  // Random rotation for natural look
  const rotation = Math.random() * 45 - 22.5
  
  return {
    x: `${Math.max(10, Math.min(90, randomX))}%`,
    y: `${randomY}%`,
    rotation
  }
}

export default function StaticPills({
  pills = DEFAULT_PILLS,
  className
}: StaticPillsProps) {
  // Always generate new scattered positions for all pills
  const scatteredPills = pills.map((pill, index) => {
    const position = generateScatteredPosition(index, pills.length)
    return {
      ...pill,
      x: position.x,
      y: position.y,
      rotation: position.rotation
    }
  })

  return (
    <div className={cn(
      "relative w-full h-full min-h-[300px] bg-gradient-to-b from-gray-50/50 to-gray-100/50 dark:from-gray-900/50 dark:to-gray-800/50 overflow-hidden",
      className
    )}>
      {scatteredPills.map((pill, index) => (
        <div
          key={index}
          className="absolute transition-all duration-300 hover:scale-110 hover:z-10"
          style={{
            left: pill.x,
            top: pill.y,
            transform: `translate(-50%, -50%) rotate(${pill.rotation}deg)`,
          }}
        >
          <div 
            className={cn(
              pill.color,
              "text-white rounded-full px-4 py-2 text-xs md:text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow select-none cursor-default"
            )}
          >
            {pill.text}
          </div>
        </div>
      ))}
    </div>
  )
}

// Export a demo version for preview purposes
export function StaticPillsDemo() {
  const demoPills: Pill[] = [
    { text: "React", color: "bg-cyan-500" },
    { text: "TypeScript", color: "bg-blue-600" },
    { text: "Next.js", color: "bg-black dark:bg-white" },
    { text: "Tailwind", color: "bg-teal-500" },
    { text: "Node.js", color: "bg-green-600" },
    { text: "GraphQL", color: "bg-pink-600" },
  ]

  return <StaticPills pills={demoPills} />
}
