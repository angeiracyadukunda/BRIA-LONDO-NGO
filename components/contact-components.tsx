"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Send, CheckCircle } from "lucide-react"

// Enhanced Contact Card Component
interface ContactCardProps {
  icon: React.ReactNode
  title: string
  subtitle: string
  description: string
  index: number
  color: string
}

export function EnhancedContactCard({ icon, title, subtitle, description, index, color }: ContactCardProps) {
  return (
    <motion.div initial="rest" whileHover="hover" animate="rest" className="group h-full">
      <Card className="h-full border-0 shadow-xl overflow-hidden relative">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.02 },
          }}
          className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
        />

        <CardContent className="p-8 relative z-10 text-center">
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

          <motion.h3
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
            className="text-xl font-bold mb-2 text-gray-800"
          >
            {title}
          </motion.h3>

          <motion.p
            variants={{
              rest: { opacity: 0.8 },
              hover: { opacity: 1 },
            }}
            className="text-lg font-medium mb-4"
            style={{ color }}
          >
            {subtitle}
          </motion.p>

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
            className="absolute top-4 right-4 w-8 h-8 rounded-full"
            style={{ backgroundColor: `${color}20` }}
          />
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Contact Form Component
export function EnhancedContactForm() {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    inquiry: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative"
    >
      <Card className="border-0 shadow-2xl overflow-hidden">
        <CardContent className="p-8 lg:p-12">
          <div className="mb-8">
            <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white px-4 py-2 text-sm mb-4">💬 Get In Touch</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
              Ready to Make a{" "}
              <span className="bg-gradient-to-r from-[#00A94F] to-[#009944] bg-clip-text text-transparent">
                Difference?
              </span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Whether you're interested in partnerships, volunteering, or learning more about our humanitarian work,
              we'd love to hear from you. Together, we can build stronger communities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                  placeholder="Enter your full name"
                  required
                />
              </motion.div>

              <motion.div whileFocus={{ scale: 1.02 }}>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                  placeholder="Enter your email address"
                  required
                />
              </motion.div>
            </div>

            <motion.div whileFocus={{ scale: 1.02 }}>
              <label htmlFor="inquiry" className="block text-sm font-medium text-gray-700 mb-2">
                Inquiry Type
              </label>
              <select
                id="inquiry"
                name="inquiry"
                value={formData.inquiry}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                required
              >
                <option value="">Select inquiry type</option>
                <option value="general">General Inquiry</option>
                <option value="partnership">Partnership Opportunity</option>
                <option value="donation">Donation Information</option>
                <option value="volunteer">Volunteer Application</option>
                <option value="media">Media & Press</option>
              </select>
            </motion.div>

            <motion.div whileFocus={{ scale: 1.02 }}>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all resize-none"
                placeholder="Tell us about your inquiry or how you'd like to get involved..."
                required
              ></textarea>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full bg-[#00A94F] hover:bg-[#009944] text-white py-4 text-lg rounded-xl shadow-lg flex items-center justify-center gap-2"
                disabled={isSubmitted}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </Button>
            </motion.div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Office Info Card Component
interface OfficeInfoCardProps {
  icon: React.ReactNode
  title: string
  content: string[]
  color: string
  index: number
}

export function OfficeInfoCard({ icon, title, content, color, index }: OfficeInfoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group"
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative">
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
        />

        <CardContent className="p-6 relative z-10">
          <div className="flex items-start gap-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
              style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
            >
              {icon}
            </motion.div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-3 text-gray-800">{title}</h3>
              <div className="space-y-1">
                {content.map((line, idx) => (
                  <p key={idx} className="text-gray-600">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Interactive Map Component
export function InteractiveMap() {
  const mapRef = useRef(null)
  const isInView = useInView(mapRef)

  return (
    <motion.div
      ref={mapRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.8 }}
      className="relative rounded-2xl overflow-hidden shadow-2xl"
    >
      <div className="h-96 bg-gradient-to-br from-[#00A94F]/20 to-[#009944]/20 flex items-center justify-center relative">
        {/* Map placeholder with enhanced styling */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00A94F]/10 to-transparent" />
        <div className="text-center z-10">
          <MapPin className="w-16 h-16 text-[#00A94F] mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Interactive Map</h3>
          <p className="text-gray-600">Fadama District, Birao, Central African Republic</p>
          <Badge className="mt-4 bg-[#00A94F] hover:bg-[#009944] text-white">View on Google Maps</Badge>
        </div>

        {/* Decorative elements */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#00A94F] rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 border-2 border-[#00A94F] rounded-full"
        />
      </div>
    </motion.div>
  )
}
