"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Users, Heart, MapPin, Award, Phone, ArrowUpRight } from "lucide-react"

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

export function FloatingActionButton() {
  return (
    <motion.a
      href="tel:+18001234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-4 md:right-8 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg p-4 flex items-center justify-center transition-colors duration-300"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <Phone className="w-6 h-6" />
    </motion.a>
  )
}

export function InnovativeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden relative"
    >
      <div className="px-6 py-8">
        <h3 className="text-2xl font-semibold text-gray-900 mb-3">Innovative Solutions</h3>
        <p className="text-gray-700 leading-relaxed">
          We provide cutting-edge solutions tailored to meet the unique challenges of your community. Our innovative
          approach ensures sustainable and impactful results.
        </p>
        <a
          href="#"
          className="inline-flex items-center mt-6 text-green-500 hover:text-green-700 font-medium transition-colors duration-300"
        >
          Learn More
          <ArrowUpRight className="ml-2 w-5 h-5" />
        </a>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-green-500 rounded-bl-full"></div>
    </motion.div>
  )
}
