"use client"

import { motion, useInView, AnimatePresence } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Users, Heart, MapPin, Award, MessageCircle, X, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import type { LucideIcon } from "lucide-react"

// Counter Component for FloatingStats
interface CounterProps {
  end: number
  duration?: number
  suffix?: string
}

function Counter({ end, duration = 2, suffix = "" }: CounterProps) {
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
      {count}
      {suffix}
    </span>
  )
}

// FloatingStats Component
export function FloatingStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative -mt-20 z-20 mx-4 md:mx-8"
    >
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <motion.div whileHover={{ scale: 1.05 }} className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-br from-[#00A94F] to-[#009944] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
              <Users className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              <Counter end={2500} suffix="+" />
            </div>
            <div className="text-sm text-gray-600">People Served</div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-br from-[#F2C94C] to-[#F2994A] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              <Counter end={15} />
            </div>
            <div className="text-sm text-gray-600">Active Projects</div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-br from-[#5E3D1B] to-[#8B4513] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              <Counter end={5} />
            </div>
            <div className="text-sm text-gray-600">Communities</div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="text-center group">
            <div className="w-16 h-16 bg-gradient-to-br from-[#9B59B6] to-[#8E44AD] rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-lg transition-shadow">
              <Award className="w-8 h-8 text-white" />
            </div>
            <div className="text-3xl font-bold text-gray-900">
              <Counter end={3} />
            </div>
            <div className="text-sm text-gray-600">Awards Won</div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// FloatingActionButton Component
export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <div className="relative">
            {/* Action buttons */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-16 right-0 space-y-3"
                >
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button
                      size="sm"
                      className="bg-white text-[#00A94F] hover:bg-gray-50 shadow-lg rounded-full w-12 h-12 p-0"
                    >
                      <Phone className="w-5 h-5" />
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <Button
                      size="sm"
                      className="bg-white text-[#00A94F] hover:bg-gray-50 shadow-lg rounded-full w-12 h-12 p-0"
                    >
                      <Mail className="w-5 h-5" />
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main button */}
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} animate={{ rotate: isOpen ? 45 : 0 }}>
              <Button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-[#00A94F] hover:bg-[#009944] text-white shadow-lg rounded-full w-14 h-14 p-0"
              >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// InnovativeCard Component
interface InnovativeCardProps {
  title: string
  description: string
  icon: LucideIcon
  image: string
  color: string
  buttonText: string
}

export function InnovativeCard({ title, description, icon: Icon, image, color, buttonText }: InnovativeCardProps) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="group">
      <Card className="overflow-hidden h-full relative">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05 },
          }}
          transition={{ duration: 0.3 }}
          className="relative h-48 overflow-hidden"
        >
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            width={400}
            height={200}
            className="w-full h-full object-cover"
          />
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          />
          <motion.div
            variants={{
              rest: { y: 20, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute bottom-4 left-4 right-4 text-white"
          >
            <h3 className="text-lg font-semibold mb-1">{title}</h3>
            <p className="text-sm text-white/90">{description}</p>
          </motion.div>
        </motion.div>

        <CardContent className="p-6">
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -10 },
            }}
            className="flex items-center space-x-3 mb-4"
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${color}20` }}
            >
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
            </div>
          </motion.div>

          <motion.p
            variants={{
              rest: { opacity: 0.7 },
              hover: { opacity: 1 },
            }}
            className="text-gray-600 mb-4"
          >
            {description}
          </motion.p>

          <motion.div
            variants={{
              rest: { y: 10, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
          >
            <Button
              variant="outline"
              className="border-2 hover:scale-105 transition-transform"
              style={{
                borderColor: color,
                color: color,
              }}
            >
              {buttonText}
            </Button>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
