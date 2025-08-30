"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Quote, MapPin, Calendar, Trophy, Star, ExternalLink } from "lucide-react"

// Enhanced Impact Counter Component
interface ImpactCounterProps {
  icon: React.ReactNode
  number: string
  label: string
  description: string
  color: string
  index: number
}

export function EnhancedImpactCounter({ icon, number, label, description, color, index }: ImpactCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref)

  // Extract numeric value for animation
  const numericValue = Number.parseInt(number.replace(/[^0-9]/g, ""))

  useEffect(() => {
    if (isInView && numericValue) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / 2000, 1)
        setCount(Math.floor(progress * numericValue))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, numericValue])

  return (
    <motion.div ref={ref} initial="rest" whileHover="hover" animate="rest" className="group h-full">
      <Card className="h-full border-0 shadow-xl overflow-hidden relative">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.02 },
          }}
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
        />

        <CardContent className="p-8 text-center relative z-10">
          <motion.div
            variants={{
              rest: { scale: 1, rotate: 0 },
              hover: { scale: 1.1, rotate: 5 },
            }}
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
          >
            {icon}
          </motion.div>

          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
            className="mb-4"
          >
            <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color }}>
              {count > 0 ? `${count}${number.includes("+") ? "+" : ""}` : number}
            </div>
            <h3 className="text-xl font-bold text-gray-800">{label}</h3>
          </motion.div>

          <motion.p
            variants={{
              rest: { opacity: 0.7 },
              hover: { opacity: 1 },
            }}
            className="text-gray-600 text-sm leading-relaxed"
          >
            {description}
          </motion.p>

          {/* Decorative element */}
          <motion.div
            variants={{
              rest: { scale: 0, opacity: 0 },
              hover: { scale: 1, opacity: 1 },
            }}
            className="absolute top-4 right-4 w-8 h-8 rounded-full"
            style={{ backgroundColor: `${color}20` }}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Timeline Component
interface TimelineItemProps {
  year: number
  event: string
  description: string
  details?: string
  image?: string
  index: number
}

export function EnhancedTimelineItem({ year, event, description, details, image, index }: TimelineItemProps) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      viewport={{ once: true }}
      className={`relative mb-16 ${isEven ? "text-right" : "text-left"}`}
    >
      <div className={`flex items-center ${isEven ? "justify-end" : "justify-start"}`}>
        <div className={`w-1/2 ${isEven ? "pr-12" : "pl-12"}`}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 relative"
          >
            {/* Year Badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#00A94F] to-[#009944] text-white py-2 px-6 rounded-full shadow-lg"
            >
              <span className="font-bold">{year}</span>
            </motion.div>

            <div className="mt-4">
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{event}</h3>
              <p className="text-gray-600 mb-4">{description}</p>
              {details && <p className="text-sm text-gray-500">{details}</p>}
            </div>

            {image && (
              <div className="mt-4 rounded-lg overflow-hidden">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={event}
                  width={300}
                  height={200}
                  className="w-full h-32 object-cover"
                />
              </div>
            )}
          </motion.div>
        </div>

        {/* Timeline Dot */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-[#00A94F] to-[#009944] border-4 border-white shadow-lg z-10"
        />
      </div>
    </motion.div>
  )
}

// Enhanced Success Story Component
interface SuccessStoryProps {
  story: {
    title: string
    location: string
    image: string
    quote: string
    author: string
    impact?: string
    category?: string
  }
  index: number
}

export function EnhancedSuccessStory({ story, index }: SuccessStoryProps) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="group h-full">
      <Card className="h-full border-0 shadow-xl overflow-hidden">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05 },
          }}
          className="relative h-64 overflow-hidden"
        >
          <Image
            src={story.image || "/placeholder.svg"}
            alt={story.title}
            fill
            className="object-cover transition-transform duration-500"
          />

          {/* Category Badge */}
          {story.category && (
            <motion.div
              variants={{
                rest: { y: -10, opacity: 0.9 },
                hover: { y: 0, opacity: 1 },
              }}
              className="absolute top-4 left-4"
            >
              <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white shadow-lg">{story.category}</Badge>
            </motion.div>
          )}

          {/* Location Badge */}
          <motion.div
            variants={{
              rest: { y: -10, opacity: 0.9 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute top-4 right-4"
          >
            <Badge variant="outline" className="bg-white/90 text-gray-700 border-white shadow-lg">
              <MapPin className="w-3 h-3 mr-1" />
              {story.location}
            </Badge>
          </motion.div>

          {/* Overlay */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          />

          {/* Hover Content */}
          <motion.div
            variants={{
              rest: { y: 20, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute bottom-4 left-4 right-4 text-white"
          >
            <h3 className="text-xl font-bold mb-1">{story.title}</h3>
            {story.impact && <p className="text-sm text-white/90">{story.impact}</p>}
          </motion.div>
        </motion.div>

        <CardContent className="p-6">
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Quote className="w-5 h-5 text-[#00A94F] flex-shrink-0" />
              <h3 className="text-xl font-bold text-gray-800">{story.title}</h3>
            </div>

            <blockquote className="italic text-gray-600 mb-4 border-l-4 border-[#00A94F] pl-4 leading-relaxed">
              "{story.quote}"
            </blockquote>

            <motion.div
              variants={{
                rest: { opacity: 0.7 },
                hover: { opacity: 1 },
              }}
              className="text-right"
            >
              <p className="text-sm font-medium text-gray-800">— {story.author}</p>
              <p className="text-xs text-gray-500">{story.location}</p>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Partner Card Component
interface PartnerCardProps {
  partner: {
    name: string
    logo: string
    description?: string
    partnership_year?: number
    website?: string
  }
  index: number
}

export function EnhancedPartnerCard({ partner, index }: PartnerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <CardContent className="p-6 text-center">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="h-24 flex items-center justify-center mb-4 bg-gray-50 rounded-lg"
          >
            <Image
              src={partner.logo || "/placeholder.svg"}
              alt={partner.name}
              width={200}
              height={100}
              className="max-h-16 w-auto filter grayscale group-hover:grayscale-0 transition-all duration-300"
            />
          </motion.div>

          <h3 className="text-lg font-bold text-gray-800 mb-2">{partner.name}</h3>

          {partner.description && <p className="text-sm text-gray-600 mb-3">{partner.description}</p>}

          {partner.partnership_year && (
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mb-3">
              <Calendar className="w-3 h-3" />
              <span>Partner since {partner.partnership_year}</span>
            </div>
          )}

          {partner.website && (
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                variant="outline"
                size="sm"
                className="text-[#00A94F] border-[#00A94F] hover:bg-[#00A94F] hover:text-white"
              >
                <ExternalLink className="w-3 h-3 mr-1" />
                Visit Website
              </Button>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Award Component
interface AwardCardProps {
  award: {
    title: string
    year: number
    organization: string
    description: string
    category?: string
  }
  index: number
}

export function EnhancedAwardCard({ award, index }: AwardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative">
        <motion.div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <CardContent className="p-6 relative z-10">
          <div className="flex items-start gap-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg"
            >
              <Trophy className="w-8 h-8 text-white" />
            </motion.div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
                  {award.title}
                </h3>
                {award.category && (
                  <Badge variant="outline" className="text-xs">
                    {award.category}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{award.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  <span>{award.organization}</span>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed">{award.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
