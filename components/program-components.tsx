"use client"

import type React from "react"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Users, ExternalLink, ArrowRight } from "lucide-react"

// Enhanced Service Card Component
interface ServiceCardProps {
  service: {
    title: string
    description: string
    icon: React.ReactNode
    image: string
    stats: string
    category?: string
  }
  index: number
  color: string
}

export function EnhancedServiceCard({ service, index, color }: ServiceCardProps) {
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
            src={service.image || "/placeholder.svg"}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-500"
          />

          {/* Stats Badge */}
          <motion.div
            variants={{
              rest: { y: -10, opacity: 0.9 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute top-4 right-4"
          >
            <Badge className="text-white shadow-lg" style={{ backgroundColor: color }}>
              {service.stats}
            </Badge>
          </motion.div>

          {/* Category Badge */}
          {service.category && (
            <motion.div
              variants={{
                rest: { y: -10, opacity: 0.9 },
                hover: { y: 0, opacity: 1 },
              }}
              className="absolute top-4 left-4"
            >
              <Badge variant="outline" className="bg-white/90 text-gray-700 border-white shadow-lg">
                {service.category}
              </Badge>
            </motion.div>
          )}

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
            <h3 className="text-lg font-bold mb-1">{service.title}</h3>
            <p className="text-sm text-white/90">{service.stats}</p>
          </motion.div>
        </motion.div>

        <CardContent className="p-6">
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                variants={{
                  rest: { scale: 1, rotate: 0 },
                  hover: { scale: 1.1, rotate: 5 },
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center shadow-md"
                style={{ backgroundColor: `${color}20` }}
              >
                <div style={{ color }}>{service.icon}</div>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
            </div>

            <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>

            <motion.div
              variants={{
                rest: { opacity: 0.7 },
                hover: { opacity: 1 },
              }}
            >
              <Button
                variant="outline"
                size="sm"
                className="border-2 hover:scale-105 transition-transform"
                style={{
                  borderColor: color,
                  color: color,
                }}
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Program Card Component
interface ProgramCardProps {
  program: {
    title: string
    location: string
    beneficiaries?: string
    participants?: string
    status: string
    date: string
    image?: string
    description: string
  }
  index: number
  color: string
}

export function EnhancedProgramCard({ program, index, color }: ProgramCardProps) {
  const beneficiaryCount = program.beneficiaries || program.participants || "N/A"

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.01, y: -5 }}
      viewport={{ once: true }}
      className="group"
    >
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
        <div className="grid md:grid-cols-3 gap-0">
          {program.image && (
            <div className="h-64 md:h-auto relative">
              <Image
                src={program.image || "/placeholder.svg"}
                alt={program.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
            </div>
          )}

          <div className={`${program.image ? "md:col-span-2" : "md:col-span-3"} p-8`}>
            <div className="flex flex-col md:flex-row md:items-start justify-between mb-6">
              <div className="flex-1">
                <motion.h3
                  className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-opacity-80 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  {program.title}
                </motion.h3>

                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" style={{ color }} />
                    <span>{program.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" style={{ color }} />
                    <span>{beneficiaryCount}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" style={{ color }} />
                    <span>{program.date}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 md:mt-0 md:ml-4">
                <Badge
                  className={`text-white shadow-lg ${
                    program.status === "Completed" ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  {program.status}
                </Badge>
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg">{program.description}</p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-2 hover:scale-105 transition-transform"
                style={{
                  borderColor: color,
                  color: color,
                }}
              >
                View Details
                <ExternalLink className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

// Enhanced Impact Counter Component
interface ImpactCounterProps {
  impact: {
    number: string
    label: string
    icon: React.ReactNode
  }
  index: number
  color: string
}

export function EnhancedImpactCounter({ impact, index, color }: ImpactCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref)

  // Extract numeric value for animation
  const numericValue = Number.parseInt(impact.number.replace(/[^0-9]/g, ""))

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
    <motion.div ref={ref} initial="rest" whileHover="hover" animate="rest" className="group text-center">
      <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden relative">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.02 },
          }}
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${color}10, transparent)` }}
        />

        <CardContent className="p-8 relative z-10">
          <motion.div
            variants={{
              rest: { scale: 1, rotate: 0 },
              hover: { scale: 1.1, rotate: 5 },
            }}
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
          >
            <div className="text-white">{impact.icon}</div>
          </motion.div>

          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
            className="mb-4"
          >
            <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color }}>
              {count > 0 ? `${count}${impact.number.includes("+") ? "+" : ""}` : impact.number}
            </div>
            <h3 className="text-lg font-bold text-gray-800">{impact.label}</h3>
          </motion.div>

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

// Enhanced Hero Section Component
interface ProgramHeroProps {
  title: string
  subtitle: string
  description: string[]
  image: string
  icon: React.ReactNode
  color: string
  buttonText: string
  decorativeIcon: React.ReactNode
  decorativeText: string[]
}

export function EnhancedProgramHero({
  title,
  subtitle,
  description,
  image,
  icon,
  color,
  buttonText,
  decorativeIcon,
  decorativeText,
}: ProgramHeroProps) {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div
        className="absolute top-20 right-10 w-32 h-32 rounded-full blur-3xl opacity-20"
        style={{ backgroundColor: color }}
      />
      <div
        className="absolute bottom-20 left-10 w-40 h-40 rounded-full blur-3xl opacity-10"
        style={{ backgroundColor: color }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
              >
                <div className="text-white text-2xl">{icon}</div>
              </motion.div>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800">{title}</h2>
                <p className="text-xl font-medium mt-2" style={{ color }}>
                  {subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-6 text-lg text-gray-600 leading-relaxed mb-8">
              {description.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <Button
                className="text-white px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-shadow"
                style={{ backgroundColor: color }}
              >
                {buttonText}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={title}
                  width={600}
                  height={500}
                  className="w-full h-auto"
                />
              </motion.div>

              {/* Floating Decorative Element */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring" }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 text-white p-6 rounded-2xl shadow-lg"
                style={{ backgroundColor: color }}
              >
                <div className="text-2xl mb-2">{decorativeIcon}</div>
                <p className="font-bold text-lg">{decorativeText[0]}</p>
                <p className="opacity-80">{decorativeText[1]}</p>
              </motion.div>
            </div>

            {/* Additional Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              className="absolute -top-6 -left-6 w-16 h-16 rounded-full shadow-lg flex items-center justify-center"
              style={{ backgroundColor: `${color}20` }}
            >
              <div style={{ color }}>{icon}</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Enhanced Testimonial Component
interface TestimonialProps {
  quote: string
  author: string
  role: string
  icon: React.ReactNode
  color: string
}

export function EnhancedTestimonial({ quote, author, role, icon, color }: TestimonialProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <Card className="border-0 shadow-2xl overflow-hidden relative">
            <div
              className="absolute inset-0 opacity-5"
              style={{
                background: `linear-gradient(135deg, ${color}, transparent)`,
              }}
            />

            <CardContent className="p-12 relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg"
                style={{ backgroundColor: `${color}20` }}
              >
                <div style={{ color }} className="text-2xl">
                  {icon}
                </div>
              </motion.div>

              <blockquote className="text-2xl italic text-gray-700 mb-8 leading-relaxed">"{quote}"</blockquote>

              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <p className="font-bold text-gray-800 text-lg">{author}</p>
                  <p className="text-gray-600">{role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
