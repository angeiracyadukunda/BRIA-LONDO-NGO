"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Enhanced Value Card Component
interface ValueCardProps {
  icon: React.ReactNode
  title: string
  description: string
  index: number
}

export function EnhancedValueCard({ icon, title, description, index }: ValueCardProps) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="group h-full">
      <Card className="h-full relative overflow-hidden border-0 shadow-lg">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.02 },
          }}
          className="absolute inset-0 bg-gradient-to-br from-[#00A94F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <CardContent className="p-8 relative z-10">
          <motion.div
            variants={{
              rest: { scale: 1, rotate: 0 },
              hover: { scale: 1.1, rotate: 5 },
            }}
            className="w-16 h-16 bg-gradient-to-br from-[#00A94F] to-[#009944] rounded-2xl flex items-center justify-center mb-6 shadow-lg"
          >
            {icon}
          </motion.div>

          <motion.h3
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
            className="text-xl font-bold mb-4 text-gray-800"
          >
            {title}
          </motion.h3>

          <motion.p
            variants={{
              rest: { opacity: 0.7 },
              hover: { opacity: 1 },
            }}
            className="text-gray-600 leading-relaxed"
          >
            {description}
          </motion.p>

          {/* Decorative element */}
          <motion.div
            variants={{
              rest: { scale: 0, opacity: 0 },
              hover: { scale: 1, opacity: 1 },
            }}
            className="absolute top-4 right-4 w-8 h-8 bg-[#00A94F]/10 rounded-full"
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Team Member Card
interface TeamMemberProps {
  name: string
  position: string
  description: string
  image: string
  index: number
}

export function EnhancedTeamMember({ name, position, description, image, index }: TeamMemberProps) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="group">
      <Card className="overflow-hidden border-0 shadow-xl">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05 },
          }}
          className="relative h-80 overflow-hidden"
        >
          <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />

          {/* Overlay */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
          />

          {/* Hover Content */}
          <motion.div
            variants={{
              rest: { y: 50, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute bottom-6 left-6 right-6 text-white"
          >
            <Badge className="bg-[#00A94F] hover:bg-[#009944] mb-2">{position}</Badge>
            <h3 className="text-xl font-bold mb-2">{name}</h3>
            <p className="text-sm text-white/90">{description}</p>
          </motion.div>
        </motion.div>

        <CardContent className="p-6">
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -10 },
            }}
          >
            <h3 className="text-xl font-bold mb-2 text-gray-800">{name}</h3>
            <p className="text-[#00A94F] font-medium mb-3">{position}</p>
            <p className="text-gray-600 text-sm">{description}</p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Animated Counter for Statistics
interface AnimatedCounterProps {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
}

export function AnimatedCounter({ end, duration = 2, suffix = "", prefix = "" }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref)

  useEffect(() => {
    if (isInView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  )
}

// Interactive Timeline Component
interface TimelineItem {
  year: string
  title: string
  description: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export function InteractiveTimeline({ items }: TimelineProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00A94F] to-[#009944]" />

      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative flex items-start"
            onHoverStart={() => setActiveIndex(index)}
          >
            {/* Timeline Dot */}
            <motion.div
              animate={{
                scale: activeIndex === index ? 1.5 : 1,
                backgroundColor: activeIndex === index ? "#00A94F" : "#009944",
              }}
              className="w-4 h-4 rounded-full bg-[#00A94F] border-4 border-white shadow-lg z-10 flex-shrink-0 mt-2"
            />

            {/* Content */}
            <motion.div
              animate={{
                x: activeIndex === index ? 10 : 0,
              }}
              className="ml-8 bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex-1"
            >
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="outline" className="border-[#00A94F] text-[#00A94F]">
                  {item.year}
                </Badge>
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
              </div>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
